import crypto from "crypto";
import { cookies } from "next/headers";
import { getCloudflareEnvSafe } from "@/lib/cloudflare";

export const VAULT_COOKIE_NAME = "wo_vault_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface SessionPayload {
  role: "owner";
  exp: number;
}

const failedAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 15 * 60 * 1000;

async function getPasscode(): Promise<string | null> {
  const fromProcess = process.env.VAULT_PASSCODE?.trim();
  if (fromProcess) return fromProcess;

  const cfEnv = await getCloudflareEnvSafe();
  const fromCf = cfEnv?.VAULT_PASSCODE?.trim();
  return fromCf && fromCf.length > 0 ? fromCf : null;
}

async function getSigningSecret(): Promise<Buffer | null> {
  const fromProcess = process.env.VAULT_SESSION_SECRET?.trim();
  const cfEnv = fromProcess ? null : await getCloudflareEnvSafe();
  const explicit = fromProcess || cfEnv?.VAULT_SESSION_SECRET?.trim();

  if (explicit && explicit.length >= 16) {
    return crypto.createHash("sha256").update(explicit).digest();
  }
  const passcode = await getPasscode();
  if (!passcode) return null;
  return crypto.scryptSync(passcode, "wo-portfolio-vault-hmac-v1", 32);
}

export async function isVaultConfigured(): Promise<boolean> {
  return (await getPasscode()) !== null;
}

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    return { allowed: true };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((entry.resetAt - now) / 1000),
    };
  }
  return { allowed: true };
}

export function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    failedAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  entry.count += 1;
}

export function clearFailedAttempts(ip: string): void {
  failedAttempts.delete(ip);
}

export async function verifyPasscode(candidate: string): Promise<boolean> {
  const expected = await getPasscode();
  if (!expected || !candidate) return false;

  const expectedDigest = crypto.createHash("sha256").update(expected).digest();
  const candidateDigest = crypto.createHash("sha256").update(candidate.trim()).digest();
  return crypto.timingSafeEqual(expectedDigest, candidateDigest);
}

export async function createSessionToken(): Promise<string | null> {
  const secret = await getSigningSecret();
  if (!secret) return null;

  const payload: SessionPayload = {
    role: "owner",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const secret = await getSigningSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return false;

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as SessionPayload;
    return (
      decoded.role === "owner" &&
      typeof decoded.exp === "number" &&
      decoded.exp > Math.floor(Date.now() / 1000)
    );
  } catch {
    return false;
  }
}

export async function isOwnerAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

import { NextRequest, NextResponse } from "next/server";
import {
  VAULT_COOKIE_NAME,
  checkRateLimit,
  clearFailedAttempts,
  createSessionToken,
  getSessionCookieOptions,
  isOwnerAuthenticated,
  isVaultConfigured,
  recordFailedAttempt,
  verifyPasscode,
} from "@/lib/auth";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

export async function GET() {
  const configured = await isVaultConfigured();
  const authenticated = configured ? await isOwnerAuthenticated() : false;
  return NextResponse.json(
    { configured, authenticated },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: NextRequest) {
  if (!(await isVaultConfigured())) {
    return NextResponse.json(
      {
        error:
          "Vault authentication is not configured. Set VAULT_PASSCODE in your environment variables.",
      },
      { status: 503 }
    );
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed attempts. Try again in ${limit.retryAfterSec} seconds.`,
      },
      { status: 429 }
    );
  }

  let body: { passcode?: unknown };
  try {
    body = (await req.json()) as { passcode?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const passcode = typeof body.passcode === "string" ? body.passcode : "";
  if (!(await verifyPasscode(passcode))) {
    recordFailedAttempt(ip);
    return NextResponse.json({ error: "Invalid owner passcode." }, { status: 401 });
  }

  clearFailedAttempts(ip);
  const token = await createSessionToken();
  if (!token) {
    return NextResponse.json({ error: "Unable to create session." }, { status: 500 });
  }

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(VAULT_COOKIE_NAME, token, getSessionCookieOptions());
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(VAULT_COOKIE_NAME, "", {
    ...getSessionCookieOptions(),
    maxAge: 0,
  });
  return response;
}

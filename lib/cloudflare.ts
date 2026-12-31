import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface R2ObjectBodyLike {
  size: number;
  arrayBuffer(): Promise<ArrayBuffer>;
}

export interface R2ObjectHeadLike {
  size: number;
}

export interface R2BucketLike {
  get(key: string): Promise<R2ObjectBodyLike | null>;
  head(key: string): Promise<R2ObjectHeadLike | null>;
  put(
    key: string,
    value: string | ArrayBuffer | ArrayBufferView,
    options?: { httpMetadata?: { contentType?: string } }
  ): Promise<unknown>;
}

export interface PortfolioCloudflareEnv {
  VAULT_BUCKET?: R2BucketLike;
  VAULT_PASSCODE?: string;
  VAULT_SESSION_SECRET?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

export async function getCloudflareEnvSafe(): Promise<PortfolioCloudflareEnv | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    return (ctx?.env as unknown as PortfolioCloudflareEnv) ?? null;
  } catch {
    return null;
  }
}

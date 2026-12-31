import { NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/auth";
import { listVaultDocumentsWithStats } from "@/lib/vault";

export async function GET() {
  const authenticated = await isOwnerAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const documents = await listVaultDocumentsWithStats();
  return NextResponse.json(
    { documents },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}

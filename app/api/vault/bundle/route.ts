import { NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/auth";
import { VAULT_DOCUMENTS, readVaultDocument } from "@/lib/vault";
import { buildZipArchive, ZipEntry } from "@/lib/zip";

export async function GET() {
  const authenticated = await isOwnerAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const entries: ZipEntry[] = [];
  for (const doc of VAULT_DOCUMENTS) {
    const file = await readVaultDocument(doc.id);
    if (file) {
      entries.push({
        name: `${doc.category}/${doc.downloadName}`,
        data: file.buffer,
      });
    }
  }

  if (entries.length === 0) {
    return NextResponse.json(
      { error: "No vault documents available to archive." },
      { status: 404 }
    );
  }

  const archive = buildZipArchive(entries);
  const dateTag = new Date().toISOString().slice(0, 10);

  return new NextResponse(new Uint8Array(archive), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Length": String(archive.byteLength),
      "Content-Disposition": `attachment; filename="Wilfred-Osozi-Vault-${dateTag}.zip"`,
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

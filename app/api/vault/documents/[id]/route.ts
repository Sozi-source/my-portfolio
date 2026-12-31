import { NextRequest, NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/auth";
import { readVaultDocument } from "@/lib/vault";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isOwnerAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Authentication required to access protected documents." },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const { id } = await context.params;
  const result = await readVaultDocument(id);
  if (!result) {
    return NextResponse.json(
      { error: "Document not found." },
      { status: 404, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const download = req.nextUrl.searchParams.get("download") === "1";
  const dispositionType = download ? "attachment" : "inline";

  return new NextResponse(new Uint8Array(result.buffer), {
    status: 200,
    headers: {
      "Content-Type": result.meta.mimeType,
      "Content-Length": String(result.buffer.byteLength),
      "Content-Disposition": `${dispositionType}; filename="${result.meta.downloadName}"`,
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

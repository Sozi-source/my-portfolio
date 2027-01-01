import { NextRequest, NextResponse } from "next/server";
import { CREDENTIALS } from "@/data/portfolio";
import { readVaultDocument } from "@/lib/vault";

const PUBLIC_PREVIEW_DOC_IDS = new Set(
  CREDENTIALS.map((c) => c.vaultDocId).filter(
    (id): id is string => typeof id === "string" && id.length > 0
  )
);

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  // Allowlist strictly limited to public credential previews (never private CV or inbox files)
  if (!PUBLIC_PREVIEW_DOC_IDS.has(id)) {
    return NextResponse.json({ error: "Credential not found." }, { status: 404 });
  }

  // Block direct top-level browser tab navigation / download attempts
  const fetchDest = req.headers.get("sec-fetch-dest");
  const hasViewerHeader = req.headers.get("x-portfolio-viewer") === "1";
  if (fetchDest === "document" || (!hasViewerHeader && fetchDest === "iframe")) {
    return NextResponse.json(
      {
        error:
          "Direct document downloads are disabled. Please view credentials inside the portfolio preview.",
      },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  const result = await readVaultDocument(id);
  if (!result || result.meta.category === "cv") {
    return NextResponse.json({ error: "Credential unavailable." }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(result.buffer), {
    status: 200,
    headers: {
      "Content-Type": result.meta.mimeType,
      "Content-Length": String(result.buffer.byteLength),
      "Content-Disposition": "inline",
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

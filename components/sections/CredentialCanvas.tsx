"use client";

import React, { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { CredentialItem } from "@/data/portfolio";

interface CredentialCanvasProps {
  credential: CredentialItem;
}

export function CredentialCanvas({ credential }: CredentialCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorText, setErrorText] = useState<string>("");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    const renderDocument = async () => {
      if (!credential.vaultDocId) {
        if (!cancelled) {
          setStatus("error");
          setErrorText("Document preview is unavailable.");
        }
        return;
      }

      setStatus("loading");
      setErrorText("");
      container.replaceChildren();

      try {
        const res = await fetch(
          `/api/credentials/preview/${credential.vaultDocId}`,
          {
            headers: { "X-Portfolio-Viewer": "1" },
            cache: "no-store",
          }
        );

        if (!res.ok) {
          throw new Error(`Unable to load certificate (${res.status}).`);
        }

        const contentType = res.headers.get("content-type") || "";
        const blob = await res.blob();
        if (cancelled) return;

        if (contentType.includes("pdf")) {
          const pdfjs = await import("pdfjs-dist");
          pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

          const data = new Uint8Array(await blob.arrayBuffer());
          const loadingTask = pdfjs.getDocument({ data });
          const pdf = await loadingTask.promise;

          if (cancelled) {
            await loadingTask.destroy();
            return;
          }

          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
            const page = await pdf.getPage(pageNum);
            if (cancelled) break;

            const baseViewport = page.getViewport({ scale: 1 });
            const availableWidth = wrapperRef.current?.clientWidth || 780;
            const targetCssWidth = Math.max(480, Math.min(920, availableWidth));
            const scale = (targetCssWidth / baseViewport.width) * dpr;
            const viewport = page.getViewport({ scale });

            const canvas = document.createElement("canvas");
            canvas.width = Math.floor(viewport.width);
            canvas.height = Math.floor(viewport.height);
            canvas.style.width = "100%";
            canvas.style.height = "auto";
            canvas.style.aspectRatio = `${canvas.width} / ${canvas.height}`;
            canvas.className =
              "pointer-events-none block w-full select-none rounded-lg bg-white shadow-xs";
            canvas.setAttribute(
              "aria-label",
              `${credential.name} page ${pageNum}`
            );

            await page.render({
              canvas,
              viewport,
              intent: "display",
            }).promise;

            if (!cancelled) {
              container.appendChild(canvas);
            }
          }

          await pdf.cleanup();
          await loadingTask.destroy();
        } else {
          const bitmap = await createImageBitmap(blob);
          if (cancelled) {
            bitmap.close();
            return;
          }

          const canvas = document.createElement("canvas");
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.style.aspectRatio = `${bitmap.width} / ${bitmap.height}`;
          canvas.className =
            "pointer-events-none block w-full select-none rounded-lg bg-white shadow-xs";
          canvas.setAttribute("aria-label", credential.name);

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            bitmap.close();
            throw new Error("Canvas rendering context unavailable.");
          }
          ctx.drawImage(bitmap, 0, 0);
          bitmap.close();

          if (!cancelled) {
            container.appendChild(canvas);
          }
        }

        if (!cancelled) {
          setStatus("ready");
        }
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setErrorText(
            err instanceof Error ? err.message : "Unable to load certificate."
          );
        }
      }
    };

    void renderDocument();

    return () => {
      cancelled = true;
      container.replaceChildren();
    };
  }, [credential.id, credential.name, credential.vaultDocId]);

  return (
    <div
      ref={wrapperRef}
      className="protected-preview relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-1 sm:p-2"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {status === "loading" ? (
        <div className="flex min-h-[260px] flex-col items-center justify-center gap-2 text-xs font-medium text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-teal-600" aria-hidden="true" />
          <span>Loading certificate...</span>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-center text-xs text-rose-700">
          {errorText}
        </div>
      ) : null}

      <div
        ref={containerRef}
        className={`flex flex-col items-center gap-3 ${
          status === "ready" ? "" : "hidden"
        }`}
      />
    </div>
  );
}

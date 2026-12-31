"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Archive,
  Download,
  Eye,
  FileCode2,
  FileImage,
  FileText,
  Printer,
  Search,
  ShieldCheck,
} from "lucide-react";
import { ModalDialog } from "@/components/common/ModalDialog";
import {
  generateMergedDocumentsPdf,
  generateSingleDocumentPdf,
  triggerBlobDownload,
} from "@/lib/pdf-export";

interface VaultDoc {
  id: string;
  title: string;
  category: "academic" | "professional" | "pedagogy" | "tech" | "cpd" | "cv";
  issuer: string;
  date: string;
  credentialId?: string;
  mimeType: string;
  downloadName: string;
  sizeBytes: number;
  available: boolean;
}

const CATEGORY_TABS = [
  { id: "all", label: "All Files" },
  { id: "academic", label: "Academic" },
  { id: "professional", label: "Licenses" },
  { id: "pedagogy", label: "Pedagogy & UNESCO" },
  { id: "tech", label: "Tech & AI" },
  { id: "cpd", label: "CPD & Conferences" },
  { id: "cv", label: "CV Archives" },
] as const;

function formatBytes(bytes: number): string {
  if (bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function toPdfFilename(downloadName: string): string {
  return downloadName.replace(/\.[^.]+$/, "") + ".pdf";
}

export function VaultDocumentsPanel() {
  const [docs, setDocs] = useState<VaultDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [previewDoc, setPreviewDoc] = useState<VaultDoc | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [mergingAll, setMergingAll] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/vault/documents", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Unable to load vault documents.");
        return (await res.json()) as { documents: VaultDoc[] };
      })
      .then((data) => {
        if (active) setDocs(data.documents);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load vault.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = docs.filter((doc) => {
    const matchCat = category === "all" || doc.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      doc.title.toLowerCase().includes(q) ||
      doc.issuer.toLowerCase().includes(q) ||
      (doc.credentialId ?? "").toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const handleDownloadPdf = async (doc: VaultDoc) => {
    setPdfError(null);
    setBusyId(doc.id);
    try {
      const bytes = await generateSingleDocumentPdf({
        url: `/api/vault/documents/${doc.id}`,
        title: doc.title,
        issuer: doc.issuer,
        date: doc.date,
        credentialId: doc.credentialId,
      });
      triggerBlobDownload(bytes, toPdfFilename(doc.downloadName));
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : "Failed to generate PDF."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadAllPdf = async () => {
    const pdfEligibleDocs = docs.filter(
      (d) => d.available && !d.mimeType.includes("html")
    );
    if (pdfEligibleDocs.length === 0) return;

    setPdfError(null);
    setMergingAll(true);
    try {
      const bytes = await generateMergedDocumentsPdf(
        pdfEligibleDocs.map((d) => ({
          url: `/api/vault/documents/${d.id}`,
          mimeType: d.mimeType,
          title: d.title,
          issuer: d.issuer,
          date: d.date,
          credentialId: d.credentialId,
        }))
      );
      triggerBlobDownload(bytes, "Wilfred-Osozi-All-Credentials.pdf");
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : "Failed to generate combined PDF."
      );
    } finally {
      setMergingAll(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Protected Private Vault ({docs.length} Documents)</span>
          </div>
          <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">
            Original Documents &amp; Certificates
          </h2>
          <p className="text-sm text-slate-600">
            Download any certificate as a PDF, export all credentials in one merged
            PDF, or retrieve raw original files.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={loading || mergingAll || docs.length === 0}
            onClick={handleDownloadAllPdf}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-teal-700 disabled:opacity-50"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>
              {mergingAll ? "Building Merged PDF..." : "Download All as PDF"}
            </span>
          </button>

          <a
            href="/api/vault/bundle"
            download
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
          >
            <Archive className="h-4 w-4" aria-hidden="true" />
            <span>Originals (.zip)</span>
          </a>
        </div>
      </div>

      {pdfError ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
        >
          {pdfError}
        </div>
      ) : null}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Document categories" className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              onClick={() => setCategory(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === tab.id
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <search className="relative w-full lg:w-72">
          <label htmlFor="vault-search" className="visually-hidden">
            Search vault documents
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="vault-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title, issuer, ID..."
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900"
          />
        </search>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Loading protected documents...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-800">
          {error}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => {
            const isHtml = doc.mimeType.includes("html");
            const isNativePdf = doc.mimeType.includes("pdf");
            const isBusy = busyId === doc.id;
            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                      {isHtml ? (
                        <FileCode2 className="h-5 w-5" aria-hidden="true" />
                      ) : isNativePdf ? (
                        <FileText className="h-5 w-5 text-teal-700" aria-hidden="true" />
                      ) : (
                        <FileImage className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                      {isNativePdf ? "PDF • " : ""}
                      {formatBytes(doc.sizeBytes)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-teal-700">
                    {doc.issuer} • {doc.date}
                  </p>
                  {doc.credentialId ? (
                    <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                      ID: {doc.credentialId}
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    disabled={!doc.available}
                    onClick={() => setPreviewDoc(doc)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View</span>
                  </button>

                  {isNativePdf ? (
                    <a
                      href={`/api/vault/documents/${doc.id}?download=1`}
                      download={doc.downloadName}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal-600 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-700"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  ) : !isHtml ? (
                    <>
                      <button
                        type="button"
                        disabled={!doc.available || isBusy}
                        onClick={() => handleDownloadPdf(doc)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal-600 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isBusy ? "Creating PDF..." : "Download PDF"}</span>
                      </button>
                      <a
                        href={`/api/vault/documents/${doc.id}?download=1`}
                        download={doc.downloadName}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 px-2.5 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                        title={`Download original (${doc.downloadName})`}
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Raw</span>
                      </a>
                    </>
                  ) : (
                    <a
                      href={`/api/vault/documents/${doc.id}?download=1`}
                      download={doc.downloadName}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download HTML</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ModalDialog
        open={previewDoc !== null}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.title ?? "Original Document"}
        subtitle={previewDoc ? `${previewDoc.issuer} • ${previewDoc.date}` : undefined}
        maxWidthClass="max-w-4xl"
      >
        {previewDoc ? (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-end gap-2">
              {previewDoc.mimeType.includes("html") ? (
                <button
                  type="button"
                  onClick={() => iframeRef.current?.contentWindow?.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save / Print as PDF</span>
                </button>
              ) : previewDoc.mimeType.includes("pdf") ? (
                <a
                  href={`/api/vault/documents/${previewDoc.id}?download=1`}
                  download={previewDoc.downloadName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Original PDF</span>
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={busyId === previewDoc.id}
                    onClick={() => handleDownloadPdf(previewDoc)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {busyId === previewDoc.id ? "Creating PDF..." : "Download as PDF"}
                    </span>
                  </button>
                  <a
                    href={`/api/vault/documents/${previewDoc.id}?download=1`}
                    download={previewDoc.downloadName}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Original</span>
                  </a>
                </>
              )}
            </div>

            {previewDoc.mimeType.includes("html") ||
            previewDoc.mimeType.includes("pdf") ? (
              <iframe
                ref={iframeRef}
                src={`/api/vault/documents/${previewDoc.id}`}
                title={previewDoc.title}
                className="h-[68vh] w-full rounded-xl border border-slate-200 bg-white"
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <Image
                  src={`/api/vault/documents/${previewDoc.id}`}
                  alt={previewDoc.title}
                  width={1200}
                  height={900}
                  unoptimized
                  className="mx-auto max-h-[68vh] w-auto object-contain"
                />
              </div>
            )}
          </div>
        ) : null}
      </ModalDialog>
    </div>
  );
}

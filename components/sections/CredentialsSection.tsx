"use client";

import React, { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Code2,
  Eye,
  GraduationCap,
  HeartPulse,
} from "lucide-react";
import { CREDENTIALS, CredentialItem } from "@/data/portfolio";
import { ModalDialog } from "@/components/common/ModalDialog";
import { CredentialCanvas } from "./CredentialCanvas";

type CredFilter = "all" | "academic-pro" | "pedagogy" | "tech" | "cpd";

interface CategorySectionDef {
  id: Exclude<CredFilter, "all">;
  title: string;
  subtitle: string;
  accentClass: string;
  items: CredentialItem[];
}

function groupCredentials(): CategorySectionDef[] {
  return [
    {
      id: "pedagogy",
      title: "Pedagogy, Leadership & Quality Assurance",
      subtitle:
        "UNESCO IICBA & Pan African University courses, TVETA QMS, and TVET/CDACC training.",
      accentClass: "border-l-amber-600",
      items: CREDENTIALS.filter((c) => c.category === "pedagogy"),
    },
    {
      id: "academic-pro",
      title: "Academic Degrees & Clinical Licensure",
      subtitle:
        "University qualifications, national KNDI licensure, and clinical specialization.",
      accentClass: "border-l-teal-600",
      items: CREDENTIALS.filter(
        (c) =>
          c.category === "academic" ||
          c.category === "professional" ||
          c.category === "specialization"
      ),
    },
    {
      id: "tech",
      title: "Software & Applied AI",
      subtitle: "Web engineering, React/Next.js, TypeScript, and AI foundations.",
      accentClass: "border-l-blue-600",
      items: CREDENTIALS.filter((c) => c.category === "tech"),
    },
    {
      id: "cpd",
      title: "Conferences & Clinical CPD",
      subtitle:
        "Regional health congresses, nutrition workshops, and statutory law updates.",
      accentClass: "border-l-slate-700",
      items: CREDENTIALS.filter((c) => c.category === "cpd"),
    },
  ];
}

function CategoryIcon({ id }: { id: Exclude<CredFilter, "all"> }) {
  switch (id) {
    case "pedagogy":
      return <BookOpen className="h-4 w-4 text-amber-700" aria-hidden="true" />;
    case "academic-pro":
      return <GraduationCap className="h-4 w-4 text-teal-700" aria-hidden="true" />;
    case "tech":
      return <Code2 className="h-4 w-4 text-blue-700" aria-hidden="true" />;
    case "cpd":
      return <HeartPulse className="h-4 w-4 text-slate-700" aria-hidden="true" />;
  }
}

export default function CredentialsSection() {
  const [filter, setFilter] = useState<CredFilter>("all");
  const [previewItem, setPreviewItem] = useState<CredentialItem | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ["p", "s"].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewItem]);

  const sections = groupCredentials();
  const visibleSections =
    filter === "all" ? sections : sections.filter((s) => s.id === filter);

  const tabs: Array<{ id: CredFilter; label: string; count: number }> = [
    { id: "all", label: "All", count: CREDENTIALS.length },
    ...sections.map((s) => ({
      id: s.id,
      label:
        s.id === "pedagogy"
          ? "Pedagogy & QMS"
          : s.id === "academic-pro"
          ? "Academic & License"
          : s.id === "tech"
          ? "Software & AI"
          : "Clinical CPD",
      count: s.items.length,
    })),
  ];

  return (
    <section
      id="credentials"
      className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              Qualifications
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
              Education, Licenses &amp; Certificates
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Select any credential to inspect the certificate directly in-app.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter credentials by category"
            className="flex flex-wrap gap-2"
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Ongoing PGDE Academic Spotlight */}
        <div className="mt-8 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-2xs sm:p-6">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-900 border border-amber-200">
                  Sept 2026 – Present
                </span>
                <span className="font-medium text-slate-500">
                  Open University of Kenya
                </span>
              </div>
              <h3 className="mt-1.5 font-heading text-xl font-bold text-slate-900">
                Postgraduate Diploma in Education (PGDE)
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Educational leadership &amp; policy, curriculum design, digital
                instructional media, and educational psychology.
              </p>
            </div>
          </div>
        </div>

        {/* Categorized Sections */}
        <div className="mt-10 space-y-12">
          {visibleSections.map((section) => (
            <div key={section.id} className="space-y-5">
              <div className={`border-l-4 ${section.accentClass} pl-4`}>
                <div className="flex items-center gap-2">
                  <CategoryIcon id={section.id} />
                  <h3 className="font-heading text-xl font-bold text-slate-900 sm:text-2xl">
                    {section.title}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-slate-600">{section.subtitle}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((cred) => (
                  <article
                    key={cred.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {cred.date}
                        </span>
                      </div>

                      <h4 className="mt-3.5 font-heading text-base font-bold text-slate-900">
                        {cred.name}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-teal-700">
                        {cred.issuer}
                      </p>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                        {cred.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setPreviewItem(cred)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ModalDialog
        open={previewItem !== null}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.name ?? "Certificate"}
        subtitle={
          previewItem ? `${previewItem.issuer} • ${previewItem.date}` : undefined
        }
        maxWidthClass="max-w-4xl"
      >
        {previewItem ? (
          <div className="space-y-4">
            <div className="print-only-credential-notice">
              Printing is disabled for public credential previews.
            </div>

            <div className="no-print-credential">
              <CredentialCanvas credential={previewItem} />
            </div>

            <div className="no-print-credential flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>{previewItem.description}</span>
              {previewItem.credentialId ? (
                <span className="font-mono text-slate-600">
                  Ref: {previewItem.credentialId}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}
      </ModalDialog>
    </section>
  );
}

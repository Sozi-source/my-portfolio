"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Code2,
  Eye,
  GraduationCap,
  HeartPulse,
  Lock,
  ShieldCheck,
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
      title: "Pedagogy, Teacher Leadership & Quality Assurance",
      subtitle:
        "UNESCO IICBA & Pan African University (PAU) certifications, TVETA QMS/IQA, and TVET/CDACC credentials.",
      accentClass: "border-l-amber-600",
      items: CREDENTIALS.filter((c) => c.category === "pedagogy"),
    },
    {
      id: "academic-pro",
      title: "Academic Degrees & Clinical Licensure",
      subtitle:
        "University qualifications, statutory KNDI licensure, and clinical nutrition specialization.",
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
      subtitle:
        "Web engineering, React/Next.js, TypeScript, and applied AI credentials.",
      accentClass: "border-l-blue-600",
      items: CREDENTIALS.filter((c) => c.category === "tech"),
    },
    {
      id: "cpd",
      title: "Clinical Conferences & Continuing Professional Development",
      subtitle:
        "Regional health congresses, medical nutrition workshops, and statutory law updates.",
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
    { id: "all", label: "All Qualifications", count: CREDENTIALS.length },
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
              Verified Qualifications
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
              Licenses, Pedagogy &amp; Technical Credentials
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Employers and partners can inspect every certificate clearly inside the
              in-app viewer below. Downloads and printing are restricted to the{" "}
              <Link href="/studio" className="font-semibold text-teal-700 underline">
                Owner Vault
              </Link>
              .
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
        <div className="mt-8 rounded-2xl border border-amber-200/90 bg-gradient-to-r from-[#fffdf7] via-white to-teal-50/40 p-5 shadow-2xs sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    In Progress • Sept 2026 – Present
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Open University of Kenya (School of Education)
                  </span>
                </div>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-slate-900">
                  Postgraduate Diploma in Education (PGDE)
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Specializing in educational leadership &amp; policy, curriculum
                  development, multimedia instructional design, and psychological
                  foundations—supported by UNESCO IICBA, PAU, and TVETA QMS certifications.
                </p>
              </div>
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
                  <h3 className="font-heading text-2xl font-bold text-slate-900">
                    {section.title}
                  </h3>
                  <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    {section.items.length}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{section.subtitle}</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((cred) => {
                  const hasBadgeCode = Boolean(cred.courseCode);
                  return (
                    <article
                      key={cred.id}
                      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md ${
                        hasBadgeCode
                          ? "border-[#d8c89e]/80 bg-gradient-to-b from-[#fffdf8] to-white"
                          : "border-slate-200"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                                hasBadgeCode
                                  ? "bg-[#0f3d66] text-white"
                                  : "bg-teal-50 text-teal-700"
                              }`}
                            >
                              <Award className="h-4 w-4" aria-hidden="true" />
                            </span>
                            {cred.courseCode ? (
                              <span className="rounded-md border border-[#b59a5b]/50 bg-[#fdf8ea] px-2 py-0.5 font-mono text-[11px] font-bold text-[#7a6024]">
                                {cred.courseCode}
                              </span>
                            ) : cred.subtrack ? (
                              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                                {cred.subtrack}
                              </span>
                            ) : null}
                          </div>

                          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                            {cred.date}
                          </span>
                        </div>

                        <h4 className="mt-4 font-heading text-lg font-bold text-slate-900">
                          {cred.name}
                        </h4>
                        <p className="mt-1 text-xs font-semibold text-teal-700">
                          {cred.issuer}
                        </p>

                        {cred.credentialId ? (
                          <p className="mt-2 inline-block rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                            ID: {cred.credentialId}
                          </p>
                        ) : null}

                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
                          {cred.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {cred.skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-teal-600"
                            aria-hidden="true"
                          />
                          View-Only Preview
                        </span>
                        <button
                          type="button"
                          onClick={() => setPreviewItem(cred)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ModalDialog
        open={previewItem !== null}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.name ?? "Certificate Preview"}
        subtitle={
          previewItem ? `${previewItem.issuer} • ${previewItem.date}` : undefined
        }
        maxWidthClass="max-w-4xl"
      >
        {previewItem ? (
          <div className="space-y-4">
            <div className="no-print-credential flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
              <span className="inline-flex items-center gap-2 font-medium">
                <Lock className="h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
                In-app employer preview — downloading and printing are disabled.
              </span>
              <Link
                href="/studio"
                className="shrink-0 font-semibold text-teal-700 underline hover:text-teal-900"
              >
                Owner Vault
              </Link>
            </div>

            <div className="print-only-credential-notice">
              Printing is disabled for public credential previews. Please contact Wilfred
              Osozi (osoziw@gmail.com) to request verified copies.
            </div>

            <div className="no-print-credential">
              <CredentialCanvas credential={previewItem} />
            </div>

            <p className="no-print-credential text-sm text-slate-600">
              {previewItem.description}
            </p>
            {previewItem.credentialId ? (
              <p className="no-print-credential font-mono text-xs text-slate-500">
                Verification / Credential ID: {previewItem.credentialId}
              </p>
            ) : null}
          </div>
        ) : null}
      </ModalDialog>
    </section>
  );
}

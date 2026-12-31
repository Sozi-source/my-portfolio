import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock, Mail, MapPin, ShieldCheck } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import {
  CREDENTIALS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Public Summary CV",
  description:
    "Public web summary curriculum vitae for Wilfred Osozi — Clinical Nutritionist, TVET Leader, and Full-Stack Software Developer.",
};

export default function PublicCVPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      <Header />
      <main id="main-content" className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-teal-400"
              >
                <Mail className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                <span>Request Full PDF</span>
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Owner CV Studio</span>
              </Link>
            </div>
          </div>

          <article className="rounded-2xl border border-slate-200 border-t-4 border-t-teal-600 bg-white p-6 shadow-sm sm:p-10">
            <header className="border-b border-slate-200 pb-6">
              <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
                {PROFILE.name}
              </h1>
              <p className="mt-1.5 text-base font-semibold text-teal-700">
                {PROFILE.headline}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                  {PROFILE.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                  KNDI Reg. G/1919/17
                </span>
              </div>
            </header>

            <section className="mt-6">
              <h2 className="font-body text-xs font-bold uppercase tracking-widest text-teal-700">
                Executive Summary
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {PROFILE.summary}
              </p>
            </section>

            <section className="mt-8">
              <h2 className="font-body text-xs font-bold uppercase tracking-widest text-teal-700">
                Experience
              </h2>
              <div className="mt-4 space-y-5">
                {WORK_EXPERIENCE.map((item) => (
                  <div key={item.id} className="border-b border-slate-100 pb-4 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <span className="text-xs font-medium text-slate-500">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">
                      {item.company} • {item.location}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="font-body text-xs font-bold uppercase tracking-widest text-teal-700">
                Core Competencies
              </h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-3">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id} className="rounded-xl bg-slate-50 p-4">
                    <h3 className="font-body text-xs font-bold text-slate-900">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {group.items.join(" • ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="font-body text-xs font-bold uppercase tracking-widest text-teal-700">
                  Education
                </h2>
                <div className="mt-3 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id}>
                      <h3 className="font-body text-sm font-bold text-slate-900">
                        {edu.degree}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {edu.institution} ({edu.period})
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-body text-xs font-bold uppercase tracking-widest text-teal-700">
                  Selected Projects
                </h2>
                <div className="mt-3 space-y-2.5">
                  {PROJECTS.slice(0, 3).map((proj) => (
                    <div key={proj.id}>
                      <h3 className="font-body text-sm font-bold text-slate-900">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-600">{proj.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="font-body text-xs font-bold uppercase tracking-widest text-teal-700">
                Key Licenses &amp; Certifications
              </h2>
              <ul className="mt-3 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
                {CREDENTIALS.slice(0, 8).map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-slate-900">{c.name}</span> —{" "}
                    {c.issuer} ({c.date})
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                Full tailored PDF CVs, referee details, and original certificate files are
                protected. Use the{" "}
                <Link href="/#contact" className="font-semibold text-teal-700 underline">
                  contact form
                </Link>{" "}
                to request an official copy.
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

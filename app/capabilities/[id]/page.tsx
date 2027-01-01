import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  GraduationCap,
  HeartPulse,
  Layers,
} from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import {
  CREDENTIALS,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/data/portfolio";

const TRACK_ICON = {
  tech: Code2,
  clinical: HeartPulse,
  academic: GraduationCap,
  healthtech: Layers,
} as const;

const TRACK_ACCENT = {
  tech: "bg-blue-50 text-blue-700 border-blue-200",
  clinical: "bg-teal-50 text-teal-700 border-teal-200",
  academic: "bg-amber-50 text-amber-800 border-amber-200",
  healthtech: "bg-slate-100 text-slate-800 border-slate-200",
} as const;

export function generateStaticParams() {
  return SKILL_GROUPS.map((group) => ({ id: group.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const group = SKILL_GROUPS.find((g) => g.id === id);
  if (!group) {
    return { title: "Capability Not Found" };
  }
  return {
    title: group.title,
    description: group.description,
  };
}

export default async function CapabilityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const group = SKILL_GROUPS.find((g) => g.id === id);
  if (!group) notFound();

  const Icon = TRACK_ICON[group.track];
  const badgeStyle = TRACK_ACCENT[group.track];

  const relatedExperience = WORK_EXPERIENCE.filter(
    (e) => e.track === group.track
  );
  const relatedProjects = PROJECTS.filter(
    (p) =>
      p.track === group.track ||
      (group.track === "clinical" && p.track === "healthtech")
  );
  const relatedCredentials = CREDENTIALS.filter((c) => c.track === group.track);

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd] text-slate-900">
      <Header />
      <main id="main-content" className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#capabilities"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Capabilities</span>
            </Link>

            <nav aria-label="Capability tracks" className="flex flex-wrap gap-2">
              {SKILL_GROUPS.map((item) => {
                const active = item.id === group.id;
                return (
                  <Link
                    key={item.id}
                    href={`/capabilities/${item.id}`}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          </div>

          <header className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
            <div className="flex items-start gap-4">
              <span
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${badgeStyle}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
                  {group.title}
                </h1>
                <p className="mt-2 max-w-2xl text-base text-slate-600">
                  {group.description}
                </p>
              </div>
            </div>
          </header>

          {/* Full Skills Grid */}
          <section className="mt-8">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Core Skills ({group.items.length})
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-2xs"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related Roles */}
          {relatedExperience.length > 0 ? (
            <section className="mt-10">
              <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-slate-900">
                <Briefcase className="h-5 w-5 text-teal-600" aria-hidden="true" />
                <span>Applied Experience</span>
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {relatedExperience.map((exp) => (
                  <article
                    key={exp.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-slate-900">
                        {exp.title}
                      </h3>
                      <span className="shrink-0 text-xs text-slate-500">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-teal-700">
                      {exp.company} • {exp.location}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-slate-600">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* Related Products */}
          {relatedProjects.length > 0 ? (
            <section className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-slate-900">
                Related Products
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedProjects.map((proj) => (
                  <article
                    key={proj.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      {proj.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {proj.tagline}
                    </p>
                    {proj.liveUrl ? (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
                      >
                        <span>Visit live product</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* Related Credentials */}
          {relatedCredentials.length > 0 ? (
            <section className="mt-10">
              <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-slate-900">
                <Award className="h-5 w-5 text-teal-600" aria-hidden="true" />
                <span>Supporting Credentials ({relatedCredentials.length})</span>
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {relatedCredentials.map((cred) => (
                  <div
                    key={cred.id}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3"
                  >
                    <div className="text-sm font-bold text-slate-900">
                      {cred.name}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {cred.issuer} • {cred.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Link
                  href="/#credentials"
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Inspect certificates in Qualifications →
                </Link>
              </div>
            </section>
          ) : null}
        </div>
      </main>
      <Footer />
    </div>
  );
}

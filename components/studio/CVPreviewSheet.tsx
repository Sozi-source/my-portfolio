"use client";

import React from "react";
import {
  CREDENTIALS,
  EDUCATION,
  PRIVATE_REFEREES,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/data/portfolio";
import { CVDocumentConfig, resolveGroupSkills } from "@/lib/cv-builder";

interface CVPreviewSheetProps {
  config: CVDocumentConfig;
}

export function CVPreviewSheet({ config }: CVPreviewSheetProps) {
  const experiences = WORK_EXPERIENCE.filter((item) =>
    config.selectedExperienceIds.includes(item.id)
  );
  const education = EDUCATION.filter((item) =>
    config.selectedEducationIds.includes(item.id)
  );
  const projects = PROJECTS.filter((item) =>
    config.selectedProjectIds.includes(item.id)
  );
  const credentials = CREDENTIALS.filter((item) =>
    config.selectedCredentialIds.includes(item.id)
  );
  const skillGroups = SKILL_GROUPS.filter((item) =>
    config.selectedSkillGroupIds.includes(item.id)
  )
    .map((grp) => ({
      ...grp,
      items: resolveGroupSkills(grp.id, grp.items, config.selectedSkills),
    }))
    .filter((grp) => grp.items.length > 0);
  const referees = PRIVATE_REFEREES.filter((item) =>
    config.selectedRefereeIds.includes(item.id)
  );

  const densityClass =
    config.density === "compact"
      ? "text-[12px] leading-snug"
      : config.density === "spacious"
      ? "text-[14px] leading-relaxed"
      : "text-[13px] leading-normal";

  if (config.templateId === "editorial-split") {
    return (
      <article
        className={`print-sheet mx-auto max-w-[820px] rounded-xl border border-slate-200 bg-white shadow-md overflow-hidden ${densityClass}`}
      >
        <div className="grid md:grid-cols-12">
          <aside
            className="p-6 text-white md:col-span-4"
            style={{
              background: `linear-gradient(170deg, ${config.accentHex} 0%, #0f172a 100%)`,
            }}
          >
            <h1 className="font-heading text-2xl font-bold tracking-tight">
              {config.fullName}
            </h1>
            <p className="mt-1 text-xs font-semibold text-white/85">
              {config.targetTitle}
            </p>

            <div className="mt-6 space-y-1.5 border-t border-slate-700/80 pt-4 text-[11.5px] text-slate-300">
              <div>{config.location}</div>
              <div>{config.email}</div>
              <div>{config.phone}</div>
              <div>{config.github}</div>
              <div>{config.linkedin}</div>
            </div>

            <div className="mt-6 border-t border-slate-700/80 pt-4">
              <h2 className="font-body text-[10.5px] font-bold uppercase tracking-widest text-teal-300">
                Education
              </h2>
              <div className="mt-2.5 space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-semibold text-white">{edu.degree}</div>
                    <div className="text-[11px] text-slate-300">
                      {edu.institution} ({edu.period})
                    </div>
                    {edu.grade ? (
                      <div className="text-[10.5px] text-teal-300">{edu.grade}</div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-700/80 pt-4">
              <h2 className="font-body text-[10.5px] font-bold uppercase tracking-widest text-teal-300">
                Core Skills
              </h2>
              <div className="mt-2.5 space-y-3">
                {skillGroups.map((grp) => (
                  <div key={grp.id}>
                    <div className="text-[11px] font-semibold text-white">
                      {grp.title}
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-relaxed text-slate-300">
                      {grp.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {config.showCredentials && credentials.length > 0 ? (
              <div className="mt-6 border-t border-slate-700/80 pt-4">
                <h2 className="font-body text-[10.5px] font-bold uppercase tracking-widest text-teal-300">
                  Credentials
                </h2>
                <ul className="mt-2 space-y-1.5 text-[11px] text-slate-300">
                  {credentials.map((c) => (
                    <li key={c.id}>
                      <span className="font-medium text-white">{c.name}</span>{" "}
                      <span>({c.date})</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>

          <div className="p-7 md:col-span-8 space-y-5">
            <section className="print-avoid-break">
              <h2
                className="font-body text-[11px] font-bold uppercase tracking-widest border-b pb-1"
                style={{ color: config.accentHex, borderColor: "#e2e8f0" }}
              >
                Professional Profile
              </h2>
              <p className="mt-2 text-slate-700">{config.summary}</p>
            </section>

            <section>
              <h2
                className="font-body text-[11px] font-bold uppercase tracking-widest border-b pb-1"
                style={{ color: config.accentHex, borderColor: "#e2e8f0" }}
              >
                Experience
              </h2>
              <div className="mt-3 space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="print-avoid-break">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-body font-bold text-slate-900">
                        {exp.title}
                      </h3>
                      <span className="shrink-0 text-[11px] font-medium text-slate-500">
                        {exp.period}
                      </span>
                    </div>
                    <div className="text-[11.5px] font-semibold text-slate-600">
                      {exp.company} • {exp.location}
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                      {exp.achievements.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {config.showProjects && projects.length > 0 ? (
              <section className="print-avoid-break">
                <h2
                  className="font-body text-[11px] font-bold uppercase tracking-widest border-b pb-1"
                  style={{ color: config.accentHex, borderColor: "#e2e8f0" }}
                >
                  Selected Engineering Projects
                </h2>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {projects.map((p) => (
                    <div key={p.id} className="rounded-lg bg-slate-50 p-2.5">
                      <div className="font-bold text-slate-900">{p.title}</div>
                      <div className="text-[11px] text-slate-600">{p.tagline}</div>
                      <div className="mt-1 text-[10.5px] font-medium text-slate-500">
                        {p.tags.join(" • ")}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {config.showReferees && referees.length > 0 ? (
              <section className="print-avoid-break">
                <h2
                  className="font-body text-[11px] font-bold uppercase tracking-widest border-b pb-1"
                  style={{ color: config.accentHex, borderColor: "#e2e8f0" }}
                >
                  Referees
                </h2>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                  {referees.map((r) => (
                    <div key={r.id} className="text-[11px]">
                      <div className="font-bold text-slate-900">{r.name}</div>
                      <div className="text-slate-600">{r.role}</div>
                      <div className="text-slate-500">{r.organization}</div>
                      <div className="mt-0.5 text-slate-700">{r.phone}</div>
                      <div className="text-slate-600 break-all">{r.email}</div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </article>
    );
  }

  if (config.templateId === "dual-bento") {
    const clinicalAcademicExp = experiences.filter(
      (e) => e.track === "clinical" || e.track === "academic"
    );
    const techExp = experiences.filter(
      (e) => e.track === "tech" || e.track === "healthtech"
    );

    return (
      <article
        className={`print-sheet mx-auto max-w-[840px] rounded-xl border border-slate-200 bg-white shadow-md overflow-hidden ${densityClass}`}
      >
        <header
          className="px-7 py-6 text-white"
          style={{
            background: `linear-gradient(125deg, #0f172a 0%, ${config.accentHex} 100%)`,
          }}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="font-heading text-2xl font-bold tracking-tight">
                {config.fullName}
              </h1>
              <p className="mt-1 text-xs font-semibold text-white/85">
                {config.targetTitle}
              </p>
            </div>
            <div className="text-[11px] text-slate-300 sm:text-right">
              <div>{config.location}</div>
              <div>{config.email} • {config.phone}</div>
              <div>{config.github}</div>
            </div>
          </div>
        </header>

        <div className="space-y-5 p-7">
          <section className="print-avoid-break rounded-xl bg-slate-50 p-4 border-l-4" style={{ borderLeftColor: config.accentHex }}>
            <h2 className="font-body text-[11px] font-bold uppercase tracking-widest text-slate-800">
              Dual-Specialist Profile
            </h2>
            <p className="mt-1.5 text-slate-700">{config.summary}</p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 rounded-xl border border-teal-100 bg-teal-50/30 p-4">
              <h2 className="font-heading text-base font-bold text-teal-800 border-b border-teal-200 pb-1.5">
                Clinical Nutrition &amp; TVET Leadership
              </h2>
              {clinicalAcademicExp.map((exp) => (
                <div key={exp.id} className="print-avoid-break">
                  <div className="flex justify-between gap-2">
                    <span className="font-bold text-slate-900">{exp.title}</span>
                    <span className="shrink-0 text-[11px] text-slate-500">{exp.period}</span>
                  </div>
                  <div className="text-[11.5px] font-medium text-teal-800">{exp.company}</div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-4 rounded-xl border border-blue-100 bg-blue-50/30 p-4">
              <h2 className="font-heading text-base font-bold text-blue-800 border-b border-blue-200 pb-1.5">
                Full-Stack Software Engineering
              </h2>
              {techExp.map((exp) => (
                <div key={exp.id} className="print-avoid-break">
                  <div className="flex justify-between gap-2">
                    <span className="font-bold text-slate-900">{exp.title}</span>
                    <span className="shrink-0 text-[11px] text-slate-500">{exp.period}</span>
                  </div>
                  <div className="text-[11.5px] font-medium text-blue-800">{exp.company}</div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                    {exp.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}

              {config.showProjects && projects.length > 0 ? (
                <div className="space-y-2 border-t border-blue-200 pt-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-900">
                    Featured Systems
                  </div>
                  {projects.map((p) => (
                    <div key={p.id}>
                      <span className="font-bold text-slate-900">{p.title}:</span>{" "}
                      <span className="text-slate-700">{p.tagline}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 print-avoid-break">
            <section>
              <h2 className="font-body text-[11px] font-bold uppercase tracking-widest text-slate-700 border-b pb-1">
                Education &amp; Credentials
              </h2>
              <div className="mt-2 space-y-2">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-slate-900">{edu.degree}</div>
                    <div className="text-[11.5px] text-slate-600">
                      {edu.institution} ({edu.period})
                    </div>
                  </div>
                ))}
                {config.showCredentials &&
                  credentials.slice(0, 5).map((c) => (
                    <div key={c.id} className="text-[11.5px] text-slate-700">
                      • <span className="font-semibold">{c.name}</span> — {c.issuer}
                    </div>
                  ))}
              </div>
            </section>

            <section>
              <h2 className="font-body text-[11px] font-bold uppercase tracking-widest text-slate-700 border-b pb-1">
                Skills Matrix
              </h2>
              <div className="mt-2 space-y-2">
                {skillGroups.map((grp) => (
                  <div key={grp.id}>
                    <div className="text-[11px] font-bold text-slate-900">{grp.title}</div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] text-slate-600">
                      {grp.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {config.showReferees && referees.length > 0 ? (
            <section className="print-avoid-break border-t border-slate-200 pt-4">
              <h2 className="font-body text-[11px] font-bold uppercase tracking-widest text-slate-700">
                Professional Referees
              </h2>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {referees.map((r) => (
                  <div key={r.id} className="rounded-lg bg-slate-50 p-3 text-[11px]">
                    <div className="font-bold text-slate-900">{r.name}</div>
                    <div className="text-slate-600">{r.role}</div>
                    <div className="text-slate-500">{r.organization}</div>
                    <div className="mt-1 text-slate-700">{r.phone}</div>
                    <div className="text-slate-600 break-all">{r.email}</div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </article>
    );
  }

  // Default: executive-ats (Single-column ATS-optimized)
  return (
    <article
      className={`print-sheet mx-auto max-w-[820px] rounded-xl border border-slate-200 border-t-[6px] bg-white p-8 shadow-md ${densityClass}`}
      style={{ borderTopColor: config.accentHex }}
    >
      <header className="border-b border-slate-200 pb-4">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900">
          {config.fullName}
        </h1>
        <p className="mt-1 text-sm font-semibold" style={{ color: config.accentHex }}>
          {config.targetTitle}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-slate-600">
          <span>{config.location}</span>
          <span>{config.email}</span>
          <span>{config.phone}</span>
          <span>{config.github}</span>
          <span>{config.linkedin}</span>
        </div>
      </header>

      <div className="mt-5 space-y-5">
        <section className="print-avoid-break">
          <h2
            className="font-body text-[11px] font-bold uppercase tracking-widest border-b border-slate-200 pb-1"
            style={{ color: config.accentHex }}
          >
            Professional Summary
          </h2>
          <p className="mt-2 text-slate-700">{config.summary}</p>
        </section>

        <section>
          <h2
            className="font-body text-[11px] font-bold uppercase tracking-widest border-b border-slate-200 pb-1"
            style={{ color: config.accentHex }}
          >
            Experience
          </h2>
          <div className="mt-3 space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="print-avoid-break">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-body font-bold text-slate-900">
                    {exp.title}
                  </h3>
                  <span className="shrink-0 text-[11.5px] text-slate-500">
                    {exp.period}
                  </span>
                </div>
                <div className="text-[12px] font-medium text-slate-600">
                  {exp.company} — {exp.location}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                  {exp.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {config.showProjects && projects.length > 0 ? (
          <section className="print-avoid-break">
            <h2
              className="font-body text-[11px] font-bold uppercase tracking-widest border-b border-slate-200 pb-1"
              style={{ color: config.accentHex }}
            >
              Selected Projects
            </h2>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="font-bold text-slate-900">{p.title}</div>
                  <div className="text-[11.5px] text-slate-600">{p.description}</div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                    Stack: {p.tags.join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="print-avoid-break">
          <h2
            className="font-body text-[11px] font-bold uppercase tracking-widest border-b border-slate-200 pb-1"
            style={{ color: config.accentHex }}
          >
            Education
          </h2>
          <div className="mt-2.5 space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between gap-4">
                <div>
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-[11.5px] text-slate-600">
                    {edu.institution}
                    {edu.grade ? ` — ${edu.grade}` : ""}
                  </div>
                </div>
                <span className="shrink-0 text-[11.5px] text-slate-500">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="print-avoid-break">
          <h2
            className="font-body text-[11px] font-bold uppercase tracking-widest border-b border-slate-200 pb-1"
            style={{ color: config.accentHex }}
          >
            Technical &amp; Clinical Competencies
          </h2>
          <div className="mt-2.5 grid gap-4 sm:grid-cols-3">
            {skillGroups.map((grp) => (
              <div key={grp.id}>
                <div className="font-bold text-slate-900">{grp.title}</div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] text-slate-700">
                  {grp.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {config.showCredentials && credentials.length > 0 ? (
          <section className="print-avoid-break">
            <h2
              className="font-body text-[11px] font-bold uppercase tracking-widest border-b border-slate-200 pb-1"
              style={{ color: config.accentHex }}
            >
              Licenses &amp; Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
              {credentials.map((c) => (
                <li key={c.id}>
                  <span className="font-semibold text-slate-900">{c.name}</span> —{" "}
                  {c.issuer} ({c.date})
                  {c.credentialId ? ` [ID: ${c.credentialId}]` : ""}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {config.showReferees && referees.length > 0 ? (
          <section className="print-avoid-break">
            <h2
              className="font-body text-[11px] font-bold uppercase tracking-widest border-b border-slate-200 pb-1"
              style={{ color: config.accentHex }}
            >
              Referees
            </h2>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
              {referees.map((r) => (
                <div key={r.id} className="text-[11.5px]">
                  <div className="font-bold text-slate-900">{r.name}</div>
                  <div className="text-slate-600">{r.role}</div>
                  <div className="text-slate-500">{r.organization}</div>
                  <div className="text-slate-700">{r.phone}</div>
                  <div className="text-slate-600 break-all">{r.email}</div>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}

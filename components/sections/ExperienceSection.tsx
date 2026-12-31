"use client";

import React, { useState } from "react";
import { Briefcase, Building2, Calendar, ChevronDown, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, PortfolioTrack, WORK_EXPERIENCE } from "@/data/portfolio";

type ViewMode = "work" | "education";
type TrackFilter = "all" | PortfolioTrack;

const TRACK_BADGES: Record<PortfolioTrack, { label: string; style: string }> = {
  clinical: {
    label: "Clinical Nutrition",
    style: "bg-teal-50 text-teal-800 border-teal-200",
  },
  tech: {
    label: "Software Engineering",
    style: "bg-blue-50 text-blue-800 border-blue-200",
  },
  academic: {
    label: "Academic / TVET",
    style: "bg-amber-50 text-amber-800 border-amber-200",
  },
  healthtech: {
    label: "HealthTech",
    style: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
};

export default function ExperienceSection() {
  const [view, setView] = useState<ViewMode>("work");
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(WORK_EXPERIENCE[0]?.id ?? null);

  const filteredWork =
    trackFilter === "all"
      ? WORK_EXPERIENCE
      : WORK_EXPERIENCE.filter((item) => item.track === trackFilter);

  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              Career Progression
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
              Experience &amp; Education
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Nine years spanning hospital nutrition therapy, academic department
              leadership, and full-stack software development.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Experience and education views"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "work"}
              onClick={() => setView("work")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                view === "work"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Work ({WORK_EXPERIENCE.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "education"}
              onClick={() => setView("education")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                view === "education"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Education ({EDUCATION.length})</span>
            </button>
          </div>
        </div>

        {view === "work" ? (
          <>
            <div className="mt-6 flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Roles" },
                  { id: "academic", label: "Academic / TVET" },
                  { id: "tech", label: "Software Engineering" },
                  { id: "clinical", label: "Clinical Care" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTrackFilter(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    trackFilter === tab.id
                      ? "bg-teal-600 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              {filteredWork.map((item) => {
                const isExpanded = expandedId === item.id;
                const badge = TRACK_BADGES[item.track];

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-[#fcfcfd] p-6 transition-shadow hover:shadow-sm"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.style}`}
                          >
                            {badge.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.location}
                          </span>
                        </div>

                        <h3 className="font-heading text-xl font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700">
                          <Building2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                          <span>{item.company}</span>
                        </p>
                        <p className="max-w-3xl text-sm text-slate-600">
                          {item.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : item.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:text-teal-700"
                      >
                        <span>{isExpanded ? "Hide Details" : "View Impact"}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isExpanded ? (
                      <div className="mt-6 grid gap-6 border-t border-slate-200/80 pt-5 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                          <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Key Achievements
                          </h4>
                          <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
                            {item.achievements.map((ach) => (
                              <li key={ach}>{ach}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-4 lg:col-span-5">
                          <div className="grid grid-cols-3 gap-2">
                            {item.metrics.map((metric) => (
                              <div
                                key={metric.label}
                                className="rounded-xl border border-slate-200 bg-white p-3 text-center"
                              >
                                <div className="font-heading text-lg font-bold text-slate-900">
                                  {metric.value}
                                </div>
                                <div className="text-[11px] font-medium text-slate-500">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                className="rounded-2xl border border-slate-200 bg-[#fcfcfd] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-200">
                    {edu.period}
                  </span>
                  {edu.grade ? (
                    <span className="text-xs font-semibold text-slate-600">
                      {edu.grade}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {edu.institution} • {edu.location}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600 list-disc pl-5">
                  {edu.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {edu.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

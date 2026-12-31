"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CalendarRange,
  ClipboardCheck,
  ExternalLink,
  Github,
  GraduationCap,
  HeartPulse,
  Info,
  Landmark,
  Lock,
  Smartphone,
  Truck,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { ModalDialog } from "@/components/common/ModalDialog";

type FilterCategory = "All" | ProjectItem["category"];

const CATEGORIES: FilterCategory[] = [
  "All",
  "EdTech",
  "HealthTech",
  "Marketplace",
  "FinTech & ERP",
];

function ProjectIcon({ id }: { id: string }) {
  switch (id) {
    case "academic-planner":
      return <CalendarRange className="h-5 w-5 text-teal-700" aria-hidden="true" />;
    case "apa-ms":
      return <ClipboardCheck className="h-5 w-5 text-amber-700" aria-hidden="true" />;
    case "brightpath":
      return <GraduationCap className="h-5 w-5 text-blue-700" aria-hidden="true" />;
    case "taniafrika":
      return <Truck className="h-5 w-5 text-emerald-700" aria-hidden="true" />;
    case "zurihealth":
      return <HeartPulse className="h-5 w-5 text-rose-700" aria-hidden="true" />;
    default:
      return <Landmark className="h-5 w-5 text-indigo-700" aria-hidden="true" />;
  }
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              Selected Work
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
              Featured Products &amp; Platforms
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Real-world tools built for colleges, healthcare teams, marketplaces, and
              growing businesses.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                      <ProjectIcon id={project.id} />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-slate-900">
                        {project.title}
                      </h3>
                      <p className="text-xs font-semibold text-teal-700">
                        {project.category}
                      </p>
                    </div>
                  </div>
                  {project.featured ? (
                    <span className="shrink-0 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                      Featured
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-sm font-semibold text-slate-900">
                  {project.tagline}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                >
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Overview</span>
                </button>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                  >
                    <span>Visit</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : project.distributionLabel ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.distributionLabel}</span>
                  </span>
                ) : null}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Code</span>
                  </a>
                ) : project.isPrivateRepo ? (
                  <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>Private</span>
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/Sozi-source"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-400 hover:text-teal-700"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>View More Work on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <ModalDialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? "Project Overview"}
        subtitle={selected?.tagline}
      >
        {selected ? (
          <div className="space-y-5">
            {selected.scale ? (
              <div className="rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-900">
                {selected.scale}
              </div>
            ) : null}

            <p className="text-sm leading-relaxed text-slate-700">
              {selected.description}
            </p>

            <div>
              <h2 className="font-body text-xs font-semibold uppercase tracking-wider text-slate-500">
                Key Capabilities
              </h2>
              <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm text-slate-700">
                {selected.architectureNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-body text-xs font-semibold uppercase tracking-wider text-slate-500">
                Core Features &amp; Tools
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {(selected.liveUrl || selected.githubUrl) ? (
              <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                {selected.liveUrl ? (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
                  >
                    <span>Open Live Product</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {selected.githubUrl ? (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Source</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </ModalDialog>
    </section>
  );
}

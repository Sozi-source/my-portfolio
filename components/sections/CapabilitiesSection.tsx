import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, GraduationCap, HeartPulse, Layers } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

const TRACK_ICON = {
  tech: Code2,
  clinical: HeartPulse,
  academic: GraduationCap,
  healthtech: Layers,
} as const;

const TRACK_STYLE = {
  tech: "border-t-blue-600 bg-blue-50/70 text-blue-700",
  clinical: "border-t-teal-600 bg-teal-50/70 text-teal-700",
  academic: "border-t-amber-600 bg-amber-50/70 text-amber-700",
  healthtech: "border-t-slate-800 bg-slate-100 text-slate-800",
} as const;

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-b border-slate-200/80 bg-[#fcfcfd] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
            What I Deliver
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            Healthcare insight meets practical software
          </h2>
          <p className="mt-3 text-base text-slate-600">
            I combine clinical experience, academic leadership, and modern software
            building to solve real operational problems clearly and reliably.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = TRACK_ICON[group.track];
            const accent = TRACK_STYLE[group.track];
            const borderTop = accent.split(" ")[0];
            const badgeStyle = accent.split(" ").slice(1).join(" ");

            return (
              <article
                key={group.id}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 ${borderTop} bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${badgeStyle}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                    {group.items.length > 3 ? (
                      <span className="rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-slate-500">
                        +{group.items.length - 3} more
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    href={`/capabilities/${group.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 transition-colors hover:text-teal-900"
                  >
                    <span>Explore all {group.items.length} skills</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

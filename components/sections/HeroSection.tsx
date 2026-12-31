import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { TypewriterRole } from "./TypewriterRole";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[radial-gradient(ellipse_at_top_right,_rgba(13,148,136,0.10),_transparent_55%),linear-gradient(to_bottom,#ffffff,#f8fafc)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
              <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
              <span className="text-teal-300" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {PROFILE.firstName}{" "}
              <span className="text-teal-700">{PROFILE.lastName}</span>
            </h1>

            <div className="mt-3">
              <TypewriterRole phrases={PROFILE.subheadlines} />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-400 hover:text-teal-700"
              >
                <Mail className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <span>Start a Conversation</span>
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-200"
              >
                <FileText className="h-4 w-4 text-slate-700" aria-hidden="true" />
                <span>Public Summary CV</span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200/80 pt-6">
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-teal-300 hover:text-teal-700"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-teal-300 hover:text-teal-700"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Wilfred Osozi"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-teal-300 hover:text-teal-700"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
                <ShieldCheck className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <span>KNDI Licensed (KNDI/LIC/RG6975) • ALX ProDev Engineer</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-xl">
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src={PROFILE.portraitPrimary}
                    alt="Wilfred Osozi, Clinical Nutritionist and Full-Stack Developer"
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 400px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 rounded-xl bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-900">
                    <Stethoscope className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>Clinical Nutrition</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white">
                    <Code2 className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <span>Full-Stack Dev</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Strip */}
        <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {stat.label}
              </dt>
              <dd className="mt-1 font-heading text-3xl font-bold text-slate-900">
                {stat.value}
              </dd>
              <dd className="mt-1 text-xs leading-snug text-slate-600">
                {stat.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

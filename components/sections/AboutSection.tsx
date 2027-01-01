import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { PortraitGallery } from "./PortraitGallery";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PortraitGallery images={PROFILE.portraits} name={PROFILE.name} />
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              About Wilfred
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
              Building practical tools for wellness, education &amp; everyday operations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              I am a full-stack software engineer with a background in human nutrition
              and dietetics. I also bring over 9 years of experience as an educator in
              TVET colleges, where I have grown from a trainer to Head of the
              Nutrition Department.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Working closely with the IT department to build software that enhances
              academic processes and student learning led to key platforms including
              Academic Planner, APA~MS Attachments, and BrightPath TVET Hub. Combining
              that engineering experience with my nutrition background also inspired
              ZuriHealth (mamaTOTO), alongside business platforms like TaniAfrika and
              HEMS.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#experience"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                <span>Review Career Timeline</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-400 hover:text-teal-700"
              >
                <span>Collaborate With Me</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

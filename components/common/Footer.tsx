import React from "react";
import Link from "next/link";
import { FileText, Github, Linkedin, Lock, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 font-heading text-sm font-bold text-white">
                WO
              </span>
              <span className="font-heading text-xl font-bold text-white">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Clinical Nutritionist, TVET Department Head, and Full-Stack Software
              Developer building evidence-led digital health and education systems.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-teal-500 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-teal-500 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-teal-500 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#capabilities" className="hover:text-teal-400">
                  Dual Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-teal-400">
                  About &amp; Impact
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-teal-400">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-teal-400">
                  Experience &amp; Education
                </Link>
              </li>
              <li>
                <Link href="/#credentials" className="hover:text-teal-400">
                  Verified Credentials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold uppercase tracking-wider text-slate-400">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-slate-300">
                <Mail className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <a href={`mailto:${PROFILE.email}`} className="hover:text-teal-400">
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <a href="tel:+254711390861" className="hover:text-teal-400">
                  {PROFILE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold uppercase tracking-wider text-slate-400">
              CV &amp; Protected Vault
            </h2>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs leading-relaxed text-slate-400">
                Raw certificates and printable CVs are protected in the Owner Vault.
                Public visitors can view the web summary CV.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <Link
                  href="/cv"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-white transition-colors hover:border-teal-500"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Public Summary CV</span>
                </Link>
                <Link
                  href="/studio"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-500"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Owner Vault &amp; CV Studio</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {year} {PROFILE.name}. Built with Next.js App Router &amp; Tailwind CSS.</p>
          <p>Nairobi, Kenya • KNDI Licensed &amp; Full-Stack Engineer</p>
        </div>
      </div>
    </footer>
  );
}

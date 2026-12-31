"use client";

import React from "react";
import Image from "next/image";
import { Award, ShieldCheck } from "lucide-react";
import { CredentialItem } from "@/data/portfolio";

interface CredentialCanvasProps {
  credential: CredentialItem;
}

export function CredentialCanvas({ credential }: CredentialCanvasProps) {
  if (credential.previewImagePath) {
    return (
      <div
        className="protected-preview overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-2"
        onContextMenu={(e) => e.preventDefault()}
      >
        <Image
          src={credential.previewImagePath}
          alt={`Watermarked preview of ${credential.name}`}
          width={720}
          height={540}
          draggable={false}
          className="mx-auto max-h-[60vh] w-auto rounded-lg object-contain shadow-xs"
        />
      </div>
    );
  }

  // Custom editorial Certificate Canvas for protected PDF credentials (e.g., UNESCO IICBA / PAU)
  return (
    <div
      className="protected-preview relative overflow-hidden rounded-xl border-2 border-[#b59a5b]/70 bg-gradient-to-br from-[#fffdf7] via-white to-[#f8fafc] p-3 shadow-inner sm:p-5"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Inner double-rule frame */}
      <div className="relative rounded-lg border border-[#b59a5b]/50 px-5 py-7 sm:px-9 sm:py-9">
        {/* Translucent diagonal watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span className="-rotate-18 select-none text-center font-heading text-xl font-bold tracking-[0.25em] text-slate-900/[0.06] sm:text-3xl">
            PROTECTED CREDENTIAL • PREVIEW CANVAS
          </span>
        </div>

        {/* Institutional Header */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0f3d66] text-white shadow-xs">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0f3d66]">
                UNESCO IICBA • Pan African University
              </p>
              <p className="text-[10.5px] font-medium text-slate-500">
                Supported by the People of Japan &amp; Castalia
              </p>
            </div>
          </div>

          {credential.courseCode ? (
            <span className="rounded-full border border-[#b59a5b]/60 bg-[#fdf8ea] px-3 py-1 font-mono text-xs font-bold text-[#7a6024]">
              {credential.courseCode}
            </span>
          ) : null}
        </div>

        {/* Certificate Body */}
        <div className="relative py-7 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            Certificate of Achievement
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Wilfred Osozi
          </h2>
          <p className="mt-1.5 text-xs text-slate-500">
            has successfully completed the capacity-building course
          </p>

          <div className="mx-auto mt-5 max-w-lg rounded-xl border border-slate-200/90 bg-white/85 px-5 py-4 shadow-2xs">
            <div className="text-base font-bold text-slate-900 sm:text-lg">
              {credential.name}
            </div>
            <div className="mt-1 text-xs font-semibold text-teal-700">
              Completed: {credential.date}
            </div>
          </div>
        </div>

        {/* Footer Seal */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <ShieldCheck className="h-4 w-4 text-teal-600" aria-hidden="true" />
            <span>{credential.subtrack ?? "Educator Capacity Building"}</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Original PDF Locked in Vault
          </span>
        </div>
      </div>
    </div>
  );
}

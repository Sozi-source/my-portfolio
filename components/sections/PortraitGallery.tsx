"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PortraitGalleryProps {
  images: string[];
  name: string;
}

export function PortraitGallery({ images, name }: PortraitGalleryProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || images.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  const currentSrc = images[index] ?? images[0];

  return (
    <div className="relative mx-auto max-w-md">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-lg">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src={currentSrc}
            alt={`${name} portrait ${index + 1} of ${images.length}`}
            fill
            sizes="(max-width: 1024px) 100vw, 448px"
            className="object-cover object-top transition-opacity duration-300"
          />
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <span className="text-xs font-medium text-slate-500">
            Nairobi &amp; Thika, Kenya
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setIndex((prev) => (prev - 1 + images.length) % images.length)
              }
              aria-label="Previous portrait"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="px-1.5 text-xs font-mono text-slate-500">
              {index + 1}/{images.length}
            </span>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % images.length)}
              aria-label="Next portrait"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

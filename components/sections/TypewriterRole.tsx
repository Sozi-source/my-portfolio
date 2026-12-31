"use client";

import React, { useEffect, useState } from "react";

interface TypewriterRoleProps {
  phrases: string[];
}

export function TypewriterRole({ phrases }: TypewriterRoleProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(phrases[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || phrases.length <= 1) return;

    const current = phrases[phraseIndex] ?? "";
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (text.length < current.length) {
        timer = setTimeout(
          () => setText(current.slice(0, text.length + 1)),
          42
        );
      } else {
        timer = setTimeout(() => setDeleting(true), 2400);
      }
    } else if (text.length > 0) {
      timer = setTimeout(() => setText(text.slice(0, -1)), 24);
    } else {
      timer = setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 180);
    }

    return () => clearTimeout(timer);
  }, [text, deleting, phraseIndex, phrases]);

  return (
    <p className="min-h-[1.75rem] font-body text-lg font-medium text-teal-700 sm:text-xl">
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-0.5 translate-y-0.5 animate-pulse bg-teal-600"
      />
    </p>
  );
}

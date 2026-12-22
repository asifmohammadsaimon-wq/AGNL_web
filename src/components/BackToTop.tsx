"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton({ instant = false }: { instant?: boolean } = {}) {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: instant ? "instant" : reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-gradient-to-b from-white/25 to-white/5 text-white transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
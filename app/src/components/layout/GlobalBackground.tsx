"use client";

import { DarkGradientBg } from "@/components/ui/elegant-dark-pattern";

/**
 * GlobalBackground
 * Renders the RupeeValcore Elegant Dark Pattern globally across all pages.
 * Pinned at -z-10 with pointer-events-none and aria-hidden="true" to guarantee
 * zero layout shift, zero scrollbar duplication, and 100% click/accessibility safety.
 */
export default function GlobalBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10 select-none"
      aria-hidden="true"
    >
      <DarkGradientBg
        intensity="full"
        className="h-full w-full min-h-screen bg-transparent"
      />
    </div>
  );
}

"use client";

import type React from "react";
import { cn } from "@/lib/utils";
import { DarkGradientBg } from "@/components/ui/elegant-dark-pattern";

export interface PageBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  variant?: "default" | "hero" | "subtle" | "reading" | "ai";
  asSection?: boolean;
}

/**
 * PageBackground
 * Architectural wrapper providing consistent RupeeValcore Elegant Dark Pattern
 * across different page types while preserving strict readability and content hierarchy.
 */
export function PageBackground({
  children,
  className,
  variant = "default",
  asSection = false,
}: PageBackgroundProps) {
  // Map variant to DarkGradientBg intensity
  const intensity =
    variant === "reading"
      ? "minimal"
      : variant === "subtle"
      ? "subtle"
      : "full";

  // Contextual accent glow (Cyan for AI, Gold/Cyan blend for standard)
  const isAi = variant === "ai";

  if (asSection) {
    return (
      <section className={cn("relative w-full overflow-hidden", className)}>
        <DarkGradientBg
          intensity={intensity}
          className="min-h-0 py-12 md:py-16 bg-transparent"
        >
          {/* Contextual ambient highlight */}
          <div
            className={cn(
              "absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] blur-[140px] pointer-events-none -z-10",
              isAi ? "bg-cyan-500/10" : "bg-accent/5"
            )}
            aria-hidden="true"
          />
          {children}
        </DarkGradientBg>
      </section>
    );
  }

  return (
    <div className={cn("relative w-full min-h-screen bg-black", className)}>
      <DarkGradientBg
        intensity={intensity}
        className="min-h-screen bg-transparent"
      >
        {/* Subtle top ambient glow */}
        <div
          className={cn(
            "absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] blur-[150px] pointer-events-none -z-10",
            isAi ? "bg-cyan-500/12" : "bg-accent/6"
          )}
          aria-hidden="true"
        />
        {children}
      </DarkGradientBg>
    </div>
  );
}

export default PageBackground;

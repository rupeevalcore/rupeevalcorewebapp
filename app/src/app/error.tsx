"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw, Home } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log safe error telemetry for debugging in development/monitoring
    console.error("[RupeeValcore ErrorBoundary]", error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
      <SectionContainer className="max-w-xl text-center">
        <div className="inline-flex items-center gap-2 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 mb-6">
          <AlertCircle className="w-8 h-8" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-heading font-black text-foreground tracking-tight mb-4">
          Something Went Wrong
        </h1>

        <p className="text-muted-foreground text-base max-w-md mx-auto mb-8 leading-relaxed">
          An unexpected error occurred while loading this page. You can try refreshing
          the component or returning to the homepage.
        </p>

        {error.digest && (
          <p className="text-xs font-mono text-muted-foreground/60 mb-6">
            Error Reference: {error.digest}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-accent-foreground font-heading font-bold text-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/5 text-foreground font-heading font-bold text-sm hover:bg-white/10 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </SectionContainer>
    </div>
  );
}

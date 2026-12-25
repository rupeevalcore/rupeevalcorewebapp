"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Building2,
  Sparkles,
  Users,
} from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";
import CapabilityPipelineVisual from "@/components/hero/CapabilityPipelineVisual";

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] pt-24 sm:pt-28 pb-16 sm:pb-24 flex items-center justify-center overflow-hidden">
      {/* Subtle Ambient Lighting - Clean EdTech Aesthetic */}
      <div className="absolute top-12 left-1/3 -translate-x-1/2 w-[600px] h-[350px] bg-accent/8 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[300px] bg-sapphire-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <SectionContainer className="relative z-10 w-full max-w-[1280px] px-6 sm:px-8 lg:px-12">
        {/* Two-Sided Hero Grid: Left Content (Updated) + Right Capability Pipeline (Locked) */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">

          {/* LEFT SIDE: Focused Value Proposition, Hierarchy & Conversion */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* 1. Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/25 bg-accent/5 shadow-xs text-accent text-xs font-heading font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>FINANCIAL EDUCATION &bull; CHENNAI &amp; ONLINE ACROSS INDIA</span>
            </div>

            {/* 2. Main Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-[64px] text-foreground tracking-tight leading-[1.08] mb-6 text-left">
              Financial Education
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-[#E5B558] to-accent">
                for Real Life.
              </span>
            </h1>

            {/* 3. Supporting Paragraph */}
            <p className="text-base sm:text-lg text-muted-foreground font-medium leading-relaxed mb-8 max-w-[580px] text-left">
              Build practical money skills for school, college, work and life. Practical, unbiased education designed to create lasting financial capability.
            </p>

            {/* 4. CTA Buttons Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-6">
              {/* Primary Action: Explore Programs */}
              <a
                href="#programs"
                className="btn-accent py-3.5 sm:py-4 px-7 sm:px-8 text-sm sm:text-base font-bold flex items-center justify-center gap-2 rounded-xl shadow-lg shadow-accent/20 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Secondary Action: Institutional Enquiry */}
              <button
                type="button"
                data-program-selector="true"
                className="btn-secondary py-3.5 sm:py-4 px-6 text-sm sm:text-base font-semibold flex items-center justify-center gap-2 rounded-xl border border-border hover:border-accent/40 bg-card/80 hover:bg-card transition-all cursor-pointer text-foreground"
              >
                <Building2 className="w-4 h-4 text-accent" />
                <span>Bring RupeeValcore to Your Institution</span>
              </button>
            </div>

            {/* 5. Assessment CTA */}
            <div className="mb-8 text-left">
              <Link
                href="/tools/financial-knowledge"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-accent hover:text-accent/80 transition-colors group"
              >
                <Sparkles className="w-4 h-4 text-accent group-hover:scale-110 transition-transform" />
                <span>Take the Financial Readiness Assessment (Free 3-min Quiz) &rarr;</span>
              </Link>
            </div>

            {/* 6. Trust Indicators */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-muted-foreground/90 text-left pt-2 border-t border-border/40 w-full">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>No Products. No Commissions.</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-accent shrink-0" />
                <span>NISM Series XII: Securities Markets Foundation.</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-sapphire-500 shrink-0" />
                <span>Schools, Colleges &amp; Workplaces.</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: RupeeValcore Capability Pipeline (LOCKED & UNTOUCHED) */}
          <div className="lg:col-span-6 flex justify-center items-center w-full">
            <CapabilityPipelineVisual />
          </div>

        </div>
      </SectionContainer>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { ArrowRight, BookOpen, Brain, Compass, Sparkles, ShieldCheck, CheckCircle2, type LucideIcon } from "lucide-react";

interface PipelineStep {
  id: string;
  number: string;
  stage: string;
  headline: string;
  description: string;
  pill: string;
  accentColor: string;
  borderColor: string;
  bgGlow: string;
  icon: LucideIcon;
  keyOutputs: string[];
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: "money",
    number: "01",
    stage: "Money",
    headline: "Understanding Real Cash Flow",
    description: "Demystifying income, inflation, expenses, taxes, and purchasing power without financial jargon.",
    pill: "Foundation",
    accentColor: "text-amber-500",
    borderColor: "border-amber-500/30",
    bgGlow: "from-amber-500/10",
    icon: Compass,
    keyOutputs: ["Income & Expense Tracking", "Inflation Impact", "Banking Basics"],
  },
  {
    id: "learning",
    number: "02",
    stage: "Learning",
    headline: "Structured Educational Scenarios",
    description: "Engaging in realistic case studies, budgeting frameworks (50-30-20), and risk-management principles.",
    pill: "Methodology",
    accentColor: "text-emerald-500",
    borderColor: "border-emerald-500/30",
    bgGlow: "from-emerald-500/10",
    icon: BookOpen,
    keyOutputs: ["50-30-20 Budgeting", "Emergency Buffers", "Debt Trap Prevention"],
  },
  {
    id: "decisions",
    number: "03",
    stage: "Decision Making",
    headline: "Unbiased, Practical Judgment",
    description: "Evaluating financial choices objectively with zero sales pressure, zero product pushing, and zero commissions.",
    pill: "Capability",
    accentColor: "text-cyan-500",
    borderColor: "border-cyan-500/30",
    bgGlow: "from-cyan-500/10",
    icon: Brain,
    keyOutputs: ["No Stock Tips / Unbiased", "Insurance Evaluation", "Tax Awareness"],
  },
  {
    id: "readiness",
    number: "04",
    stage: "Future Readiness",
    headline: "Lifelong Financial Confidence",
    description: "Graduates, employees, and families equipped to navigate real-world financial transitions with confidence.",
    pill: "Lifelong Impact",
    accentColor: "text-purple-500",
    borderColor: "border-purple-500/30",
    bgGlow: "from-purple-500/10",
    icon: Sparkles,
    keyOutputs: ["First Salary Mastery", "Family Protection", "Long-term Planning"],
  },
];

export default function CapabilityPipelineVisual() {
  const [activeStepId, setActiveStepId] = useState<string>("learning");
  const activeStep = PIPELINE_STEPS.find((s) => s.id === activeStepId) || PIPELINE_STEPS[1];
  const activeIndex = PIPELINE_STEPS.findIndex((s) => s.id === activeStep.id);
  const nextStage = PIPELINE_STEPS[(activeIndex + 1) % PIPELINE_STEPS.length]?.stage || "Money";

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Visual Container Card */}
      <div className="relative rounded-3xl glass border border-white/10 dark:border-white/10 p-6 sm:p-8 shadow-2xl backdrop-blur-xl overflow-hidden bg-card/60">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Header Ribbon */}
        <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-muted-foreground">
              RupeeValcore Capability Pipeline
            </span>
          </div>
          <span className="text-[11px] font-mono text-accent bg-accent/10 px-2.5 py-0.5 rounded-full font-semibold border border-accent/20">
            Learn → Decide → Thrive
          </span>
        </div>

        {/* 4 Pipeline Navigation Tabs */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {PIPELINE_STEPS.map((step) => {
            const isActive = step.id === activeStepId;
            const StepIcon = step.icon;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepId(step.id)}
                className={`relative flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 text-center cursor-pointer group ${
                  isActive
                    ? "bg-background/90 shadow-md border " + step.borderColor
                    : "bg-muted/30 hover:bg-muted/60 border border-transparent"
                }`}
                aria-label={`Inspect ${step.stage} stage`}
                aria-pressed={isActive}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center mb-1.5 transition-transform group-hover:scale-110 ${
                    isActive ? step.accentColor + " bg-accent/10" : "text-muted-foreground"
                  }`}
                >
                  <StepIcon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold text-muted-foreground block">
                  {step.number}
                </span>
                <span
                  className={`text-xs font-heading font-bold leading-tight line-clamp-1 ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.stage}
                </span>
                {isActive && (
                  <span className="absolute -bottom-1 w-6 h-1 rounded-full bg-accent" />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Active Stage Display */}
        <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-background/80 to-background/40 border border-border/60 transition-all duration-300">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
              Stage {activeStep.number}: {activeStep.pill}
            </span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <span>Next:</span>
              <span className="font-semibold text-foreground">
                {nextStage}
              </span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          <h3 className="font-heading font-bold text-lg sm:text-xl text-foreground mb-2">
            {activeStep.headline}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            {activeStep.description}
          </p>

          {/* Key Outputs List */}
          <div className="border-t border-border/40 pt-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
              Core Competencies Developed:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {activeStep.keyOutputs.map((output, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2 rounded-xl bg-card/60 border border-border/50 text-xs font-medium text-foreground"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="truncate">{output}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Trust Badge */}
        <div className="mt-5 pt-4 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="font-medium">100% Non-Commercial Education</span>
          </div>
          <span className="font-mono text-[11px] text-accent">NISM Series XII: Securities Markets Foundation</span>
        </div>
      </div>
    </div>
  );
}

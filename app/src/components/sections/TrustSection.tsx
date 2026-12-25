import { ShieldCheck, BookOpen, Building2, Award, CheckCircle2, Sparkles } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";

const capabilityPillars = [
  {
    icon: Building2,
    title: "Institution-Focused Learning",
    description: "Structured financial literacy workshops designed specifically for school, college, and corporate cohorts.",
  },
  {
    icon: BookOpen,
    title: "Practical Money Skills",
    description: "Real-world curriculum covering cash flow, first salary management, emergency funds, debt safety, and taxation.",
  },
  {
    icon: Award,
    title: "NISM Series XII: Securities Markets Foundation",
    description: "Workshops led by an educator with the NISM Series XII Securities Markets Foundation credential. This is not SEBI adviser registration.",
  },
  {
    icon: ShieldCheck,
    title: "MSME Registered Enterprise",
    description: "Officially registered Udyam enterprise adhering to transparent, professional, and ethical education standards.",
  },
];

const institutionalStandards = [
  {
    title: "100% Unbiased & Education-First",
    description: "Strictly educational. We do not distribute financial products, sell mutual funds, or push insurance policies.",
  },
  {
    title: "Student & Workforce Life Skills",
    description: "Curriculum designed to support student capability enhancement and practical employee financial wellness.",
  },
  {
    title: "Cohort-Specific Interactive Format",
    description: "Hands-on salary-slip analyses, debt-trap drills, case studies, and structured open Q&A sessions.",
  },
  {
    title: "Chennai Based + Online Delivery",
    description: "In-person workshops across Chennai and Tamil Nadu, plus live interactive online sessions across India.",
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="section-padding relative overflow-hidden bg-transparent">
      <SectionContainer>
        {/* Capability Overview Grid */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Institutional Education Standards</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-foreground tracking-tight mb-4">
            Built on Integrity, Pedagogy & Practical Capability
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            RupeeValcore delivers unbiased financial education tailored for academic institutions, workplaces, and individuals without commercial conflicts of interest.
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {capabilityPillars.map((pillar, i) => (
            <div
              key={i}
              className="glass p-6 sm:p-7 rounded-2xl flex flex-col justify-between border border-white/5 hover:border-accent/30 transition-all group"
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <pillar.icon size={24} strokeWidth={1.75} />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg mb-2.5 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Institutional Commitment Panel */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center glass p-8 sm:p-12 md:p-14 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-accent/5 blur-[120px] pointer-events-none -z-10" aria-hidden="true" />

          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/15 text-accent text-xs font-semibold tracking-wider uppercase">
              Our Charter
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-foreground tracking-tight leading-tight">
              An Objective, Non-Commercial Learning Model
            </h3>
            <p className="text-muted-foreground text-base leading-relaxed">
              Financial education fails when it is used as a lead generator for commission products. RupeeValcore was founded to provide transparent, verifiable education that builds genuine financial autonomy.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-medium text-accent border border-accent/30 rounded-lg px-3.5 py-2 bg-accent/5">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>MSME registered • Trainer holds NISM Series XII foundation credential</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {institutionalStandards.map((std, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-foreground text-sm sm:text-base mb-1.5">
                      {std.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {std.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

import dynamic from "next/dynamic";
import type { Metadata } from "next";
import AudienceHero, { AudienceHeroConfig } from "@/components/audience/AudienceHero";
import AudienceInsightCard from "@/components/audience/AudienceInsightCard";
import AudienceMetrics from "@/components/audience/AudienceMetrics";
import LearningJourneyTimeline from "@/components/audience/LearningJourneyTimeline";
import ProgrammeModuleGrid from "@/components/audience/ProgrammeModuleGrid";
import DeliveryModelCards from "@/components/audience/DeliveryModelCards";
import LearningOutcomeGrid from "@/components/audience/LearningOutcomeGrid";
import { LEAD_FORMS } from "@/lib/lead-routing";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { getFileSize } from "@/lib/server-utils";
import { AlertCircle, TrendingUp, CheckCircle2, Shield, Compass, BarChart3, Lock, FileCheck } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Personal Finance Education & Mentoring in Chennai | RupeeValcore",
  description: "Personal finance education and one-to-one financial literacy mentoring in Chennai for young professionals, couples, families and pre-retirees. No products sold. Unbiased education.",
  keywords: ["personal finance education Chennai", "financial literacy mentoring Chennai", "personal finance workshop Chennai", "financial education for young professionals", "money management classes Chennai"],
  openGraph: {
    title: "Personal Finance Education & Mentoring in Chennai | RupeeValcore",
    description: "One-to-one financial mentoring for individuals and families in Chennai. Tax awareness, investments, insurance. Education-only. No products sold.",
    url: "https://www.rupeevalcore.in/individual-learning",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
  },
  alternates: { canonical: "https://www.rupeevalcore.in/individual-learning" },
};


const ContextualDownloadCard = dynamic(() => import("@/components/audience/ContextualDownloadCard"));
const ComplianceBlock = dynamic(() => import("@/components/audience/ComplianceBlock"));
const TestimonialsSection = dynamic(() => import("@/components/sections/TestimonialsSection"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));
const CTASection = dynamic(() => import("@/components/sections/CTASection"));

const heroConfig: AudienceHeroConfig = {
  themeColor: "orange",
  badge: "For Individuals & Families",
  title: "Personal Finance Education & Financial Literacy Mentoring in Chennai",
  subtitle: "Personal financial education without product selling. One-to-one mentoring and family sessions designed to help you understand personal finance, taxes, and long-term planning without the pressure of hidden commissions.",
  primaryCta: "Request Session Details",
  secondaryCta: "Schedule a Discussion",
  iconPath: "/individual_3d.webp",
  photoPosition: "bottom right",
  formUrl: LEAD_FORMS.individual,
  analyticsEvent: "individual_session_requested",
};

const whyMatters = [
  { title: "Unbiased Education", description: "Most financial advice is tied to product sales.", icon: AlertCircle },
  { title: "Personalized Needs", description: "Financial situations are deeply personal and unique." },
  { title: "Family Alignment", description: "Couples and families need aligned financial understanding." },
  { title: "Better Decisions", description: "Knowledge helps you evaluate financial products confidently." },
  { title: "Long-Term Growth", description: "Understanding compounding and planning yields long-term results.", icon: TrendingUp }
];

const challenges = [
  { title: "Confusion around where to start." },
  { title: "Fear of making the wrong financial decisions." },
  { title: "Information overload from the internet." },
  { title: "Hidden fees in financial products." },
  { title: "Misaligned financial goals within families." }
];

const timeline = [
  { title: "Young Professionals", description: "Starting the financial journey, understanding taxes, and building emergency funds." },
  { title: "Couples", description: "Aligning financial goals, managing joint expenses, and planning for life events." },
  { title: "Families", description: "Understanding insurance needs, children's education planning, and long-term wealth building." },
  { title: "Pre-Retirees", description: "Structuring assets, understanding risk, and preparing for life after work." }
];

const metrics = [
  { label: "Format", value: "1-to-1 Sessions" },
  { label: "For Whom", value: "Family Sessions" },
  { label: "Delivery", value: "Online Mentoring" }
];

const modules = [
  "Personal Finance Basics", "Expense Management", "Emergency Funds",
  "Tax Planning Basics", "Insurance Assessment", "Retirement Fundamentals",
  "Goal Setting", "Avoiding Scams & Fraud"
];

const deliveryModels = [
  "1-to-1 Online Sessions", "1-to-1 In-Person Sessions", "Couples Financial Mentoring",
  "Family Financial Bootcamps", "Ask-Me-Anything Sessions"
];

const outcomes = [
  "Clear financial understanding", "Confidence in decision making", "Aligned family goals",
  "Understanding of risk and return", "Awareness of hidden fees"
];

const formats = [
  "Initial Consultation", "Deep Dive Strategy Session", "Ongoing Mentoring",
  "Family Workshop"
];

const faqs = [
  { q: "Are you selling any mutual funds or insurance?", a: "Absolutely not. We are an education-only platform. We do not sell any financial products." },
  { q: "Can my spouse join the session?", a: "Yes, we highly encourage couples to attend together." },
  { q: "Is the session confidential?", a: "Yes, all 1-to-1 and family sessions are strictly confidential." },
  { q: "Do you offer investment advice?", a: "No, we do not offer investment advice, stock recommendations, or portfolio management. We teach you the frameworks to make your own informed decisions." }
];


export default function IndividualPage() {
  return (
    <>
      <div className="container-rv pt-20 pb-2">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Personal Finance Education & Mentoring", href: "/individual-learning" },
          ]}
        />
      </div>
      <AudienceHero config={heroConfig} />

      <section className="section-padding bg-background/50">
        <SectionContainer>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center">
              Why Unbiased Financial Education Matters
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyMatters.map((item, idx) => (
                <AudienceInsightCard
                  key={idx}
                  title={item.title}
                  description={item.description}
                  icon={item.icon ? <item.icon size={28} strokeWidth={1.5} /> : undefined}
                  delay={idx * 0.1}
                  themeColor="orange"
                />
              ))}
            </div>
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center">
              Challenges Individuals Face
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {challenges.map((item, idx) => (
                <AudienceInsightCard
                  key={idx}
                  title={item.title}
                  delay={idx * 0.1}
                  themeColor="orange"
                />
              ))}
            </div>
          </div>

          <div className="mb-24 grid lg:grid-cols-[1fr_400px] gap-16 items-start">
            <div>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10">
                Who Can Attend
              </h2>
              <LearningJourneyTimeline items={timeline} themeColor="orange" />
            </div>
            <div className="sticky top-24">
              <AudienceMetrics metrics={metrics} themeColor="orange" />
            </div>
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
              Programme Modules
            </h2>
            <ProgrammeModuleGrid modules={modules} themeColor="orange" />
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
              Delivery Models
            </h2>
            <DeliveryModelCards models={deliveryModels} themeColor="orange" />
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
              Learning Outcomes
            </h2>
            <LearningOutcomeGrid outcomes={outcomes} themeColor="orange" />
          </div>

          {/* 1-on-1 Mentoring Delivery Parameters */}
          <div className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-orange-500/10 text-orange-500 border border-orange-500/20 mb-3">
                1-on-1 Mentoring Framework
              </span>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">
                Personal Learning Engagement
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                Direct, confidential financial education focused on your specific life stage and goals.
              </p>
            </div>

            <div className="max-w-3xl mx-auto rounded-3xl border-2 border-orange-500/30 bg-card p-6 sm:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-border/50">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full mb-2">
                    <Compass size={14} /> Unbiased Personal Mentoring
                  </div>
                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-foreground">
                    2 × 60-Minute Deep Dive Calls<br className="hidden sm:inline" /> + Customized Action Plan
                  </h3>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <span className="text-xl font-black font-heading text-foreground block">
                    Custom Quote
                  </span>
                  <span className="text-xs text-muted-foreground">Individual / Couple</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] p-5">
                  <div className="font-heading font-bold text-base text-foreground mb-2 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-orange-500/10 text-orange-500 text-xs font-bold">1</span>
                    Session 1: Diagnostics & Foundation
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    60-minute deep dive reviewing current cash flow, emergency reserves, debt structure, and risk protection requirements.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] p-5">
                  <div className="font-heading font-bold text-base text-foreground mb-2 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-orange-500/10 text-orange-500 text-xs font-bold">2</span>
                    Session 2: Strategy & Action Plan
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    60-minute deep dive reviewing your customized personal financial action plan, tax awareness concepts, and growth asset mechanics.
                  </p>
                </div>
              </div>

              <div className="bg-slate-100/70 dark:bg-white/[0.03] rounded-2xl p-5 border border-slate-200 dark:border-white/10 mb-8">
                <div className="text-xs font-bold uppercase tracking-wider text-foreground mb-3 flex items-center gap-2">
                  <FileCheck size={16} className="text-orange-500" />
                  What Your Customized Action Plan Includes
                </div>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0" />
                    <span>Personalized Emergency Buffer Sizing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0" />
                    <span>High-Interest Debt Elimination Checklist</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0" />
                    <span>Term & Health Insurance Coverage Blueprint</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0" />
                    <span>Tax Regime Comparison Reference</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={LEAD_FORMS.individual}
                  data-program-selector="true"
                  data-audience="individual"
                  data-analytics-event="individual_session_requested"
                  className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-xl bg-orange-500 hover:bg-orange-400 text-neutral-950 font-heading font-bold text-sm text-center transition-colors"
                >
                  Request Mentoring Discussion
                </a>
                <span className="text-xs text-muted-foreground text-center sm:text-left">
                  Strictly unbiased education. No product selling or commissions.
                </span>
              </div>
            </div>
          </div>

          {/* Visual 4-Week Financial Education Roadmap */}
          <div className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-orange-500/10 text-orange-500 border border-orange-500/20 mb-3">
                Structured Curriculum
              </span>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">
                4-Week Financial Education Roadmap
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                A progressive learning framework structured to take you from foundational cash flow awareness to disciplined long-term compounding.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Week 1 */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-card p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-orange-500/10 text-orange-500 font-heading">
                      Week 1
                    </span>
                    <Compass size={18} className="text-orange-500" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                    Foundations & Cash Flow
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Establishing positive monthly cash surplus and insulating yourself against emergencies.
                  </p>
                  <ul className="space-y-2 text-xs text-muted-foreground border-t border-border/50 pt-4">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Cash Flow Tracking & Budgeting</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Emergency Fund Architecture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Debt Management & Safety</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Week 2 */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-card p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-orange-500/10 text-orange-500 font-heading">
                      Week 2
                    </span>
                    <Shield size={18} className="text-orange-500" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                    Risk Management
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Protecting family and earning ability through structured pure-risk insurance awareness.
                  </p>
                  <ul className="space-y-2 text-xs text-muted-foreground border-t border-border/50 pt-4">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Risk Management Principles</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Health Insurance Fundamentals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Term Insurance Fundamentals</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Week 3 */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-card p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-orange-500/10 text-orange-500 font-heading">
                      Week 3
                    </span>
                    <BarChart3 size={18} className="text-orange-500" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                    Growth Assets
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Understanding equity mechanics, inflation beating, and long-term compounding principles.
                  </p>
                  <ul className="space-y-2 text-xs text-muted-foreground border-t border-border/50 pt-4">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Growth Assets Overview</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Mutual Funds Architecture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Index Investing & Compounding</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Week 4 */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-card p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-orange-500/10 text-orange-500 font-heading">
                      Week 4
                    </span>
                    <Lock size={18} className="text-orange-500" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                    Tax & Security
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Navigating Indian taxation legally and safeguarding savings from digital frauds and scams.
                  </p>
                  <ul className="space-y-2 text-xs text-muted-foreground border-t border-border/50 pt-4">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Tax Awareness & Regimes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Tax Planning Fundamentals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <span>Scam & Fraud Prevention</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Educational Neutrality Notice */}
            <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex items-start gap-3.5">
              <Shield size={20} className="text-orange-500 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Educational Notice:</strong> This 4-week roadmap is strictly educational and designed to teach foundational financial literacy concepts. RupeeValcore does NOT provide stock tips, buy/sell recommendations, guaranteed returns, personalized investment advice, or product distribution.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
              Session Formats
            </h2>
            <DeliveryModelCards models={formats} themeColor="orange" />
          </div>

        </SectionContainer>
      </section>

      <TestimonialsSection context="individual" />

      <section className="section-padding bg-background/50">
        <SectionContainer>
          <div className="max-w-4xl mx-auto">
            <ContextualDownloadCard
              title="Individual & Family Programme Overview"
              description="Personal Financial Mentoring Outline"
              features={[
                "Personalized Financial Guidance",
                "Unbiased Educational Approach",
                "Family & Couple Sessions",
                "Strictly Confidential"
              ]}
              brochureKey="finance-individual"
              fileSize={getFileSize("downloads/Individual_Financial_Literacy_Programme.pdf")}
              thumbnail="/individual_3d.webp"
              category="Individuals"
              themeColor="orange"
              trackingEvent="pdf_download_individual"
            />
          </div>
          <ComplianceBlock />
        </SectionContainer>
      </section>

      <FAQSection faqs={faqs} />

      <CTASection
        headline="Take Control Of Your Financial Journey."
        primaryButtonText="Request Session Details"
        primaryHref={LEAD_FORMS.individual}
        primaryAnalyticsEvent="individual_session_requested"
        secondaryButtonText="Schedule a Discussion"
      />
    </>
  );
}

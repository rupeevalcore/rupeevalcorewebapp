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
import { AlertCircle, TrendingUp, ClipboardCheck, Calculator, FileBarChart, Users, Layers, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Corporate Financial Wellness Programs in Chennai | RupeeValcore",
  description: "Corporate financial wellness workshops in Chennai that help employees improve money management, financial awareness, financial confidence and long-term planning. Education-only. No products sold.",
  keywords: ["corporate financial wellness Chennai", "financial wellness workshops Chennai", "employee financial wellness program", "financial literacy workshops for employees", "corporate financial literacy program"],
  openGraph: {
    title: "Corporate Financial Wellness Programs in Chennai | RupeeValcore",
    description: "Practical financial education workshops helping employees improve money management, financial awareness and long-term financial confidence. Chennai and online.",
    url: "https://www.rupeevalcore.in/corporate-financial-wellness",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
  },
  alternates: { canonical: "https://www.rupeevalcore.in/corporate-financial-wellness" },
};

const ContextualDownloadCard = dynamic(() => import("@/components/audience/ContextualDownloadCard"));
const ComplianceBlock = dynamic(() => import("@/components/audience/ComplianceBlock"));
const TestimonialsSection = dynamic(() => import("@/components/sections/TestimonialsSection"));
const ProcessSection = dynamic(() => import("@/components/sections/ProcessSection"));
const WorkshopFormatTable = dynamic(() => import("@/components/audience/WorkshopFormatTable"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));
const CTASection = dynamic(() => import("@/components/sections/CTASection"));

const heroConfig: AudienceHeroConfig = {
  themeColor: "cyan",
  badge: "For Corporates",
  title: "Corporate Financial Wellness Programs in Chennai",
  subtitle: "Financial wellness for modern workplaces. Practical financial education programmes designed to improve employee confidence, reduce money stress and support long-term wellbeing.",
  primaryCta: "Request Corporate Proposal",
  secondaryCta: "Talk to Corporate Advisor",
  iconPath: "/corporate_3d.webp",
  photoPosition: "bottom left",
  formUrl: LEAD_FORMS.corporate,
  analyticsEvent: "corporate_proposal_requested",
};

const whyMatters = [
  { title: "Productivity", description: "Financial stress impacts productivity.", icon: AlertCircle },
  { title: "Wellbeing", description: "Financial uncertainty affects overall wellbeing." },
  { title: "Employee Confidence", description: "Employees actively seek financial confidence." },
  { title: "Decision Quality", description: "Awareness improves decision quality in life and at work." },
  { title: "Healthier Workplaces", description: "Education supports healthier, stress-free workplaces.", icon: TrendingUp }
];

const challenges = [
  { title: "Salary management confusion." },
  { title: "Tax planning anxiety." },
  { title: "Insurance misunderstandings." },
  { title: "Fraud risks and exposure." },
  { title: "Retirement preparation gaps." }
];

const timeline = [
  { title: "Fresh Graduates", description: "Navigating their first salary, understanding taxes, and building saving habits." },
  { title: "Individual Contributors", description: "Managing expenses, avoiding debt traps, and setting mid-term goals." },
  { title: "Team Leads & Managers", description: "Balancing family finances, insurance needs, and long-term investments." },
  { title: "Leadership Teams", description: "Advanced awareness of estate planning basics, retirement structures, and tax planning awareness." }
];

const metrics = [
  { label: "Target Audience", value: "20+ Employees" },
  { label: "Track Record", value: "3+ Sessions" },
  { label: "Coverage", value: "Chennai & TN" }
];

const modules = [
  "Salary Management", "Tax Awareness", "Insurance Awareness",
  "Retirement Planning Awareness", "Fraud Prevention", "Investment Basics",
  "Financial Goal Planning", "Employee Benefits Awareness"
];

const deliveryModels = [
  "Office Sessions", "Town Hall Events", "Employee Wellness Week",
  "Virtual Sessions", "Hybrid Sessions"
];

const outcomes = [
  "Better salary management", "Reduced financial stress", "Better financial understanding",
  "Increased financial confidence", "Improved long-term planning awareness"
];

const corporateFormats = [
  {
    name: "60 Minute Lunch & Learn",
    duration: "60 Minutes",
    bestFor: "All Employee Teams",
    pricing: "Custom Pricing",
    highlights: ["Tax Saving Tips", "Salary Structuring", "Interactive Q&A"]
  },
  {
    name: "Half Day Financial Bootcamp",
    duration: "3 - 4 Hours",
    bestFor: "Onboarding & Department Teams",
    pricing: "Custom Pricing",
    highlights: ["Mutual Funds & Debt", "Insurance Audit", "Retirement Basics"]
  },
  {
    name: "Full Day Executive Workshop",
    duration: "6 Hours",
    bestFor: "Mid & Senior Leadership",
    pricing: "Custom Pricing",
    highlights: ["Wealth Management Awareness", "Estate Planning Awareness", "Tax Planning Basics"]
  },
  {
    name: "Employee Wellness Series",
    duration: "4 Quarterly Sessions",
    bestFor: "Annual Corporate Engagement",
    pricing: "Custom Pricing",
    highlights: ["Continuous Mentoring", "Seasonal Tax Guides", "1-on-1 Q&A Access"]
  }
];

const faqs = [
  { q: "Can workshops be customized?", a: "Yes, we tailor the modules based on the demographic and seniority of your employees." },
  { q: "Are online sessions available?", a: "Yes, we conduct highly interactive virtual sessions for remote or hybrid teams." },
  { q: "Can sessions be conducted at our office?", a: "Absolutely. We prefer conducting sessions at your premises for maximum engagement." },
  { q: "Are industry-specific modules available?", a: "Yes, we can adapt our examples for IT Services, Manufacturing, Startups, and other sectors." }
];


export default function CorporatePage() {
  return (
    <>
      <div className="container-rv pt-20 pb-2">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Corporate Financial Wellness Programs", href: "/corporate-financial-wellness" },
          ]}
        />
      </div>
      <AudienceHero config={heroConfig} />

      <section className="section-padding bg-background/50">
        <SectionContainer>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center">
              Why Corporate Financial Wellness Matters
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyMatters.map((item, idx) => (
                <AudienceInsightCard
                  key={idx}
                  title={item.title}
                  description={item.description}
                  icon={item.icon ? <item.icon size={28} strokeWidth={1.5} /> : undefined}
                  delay={idx * 0.1}
                  themeColor="cyan"
                />
              ))}
            </div>
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center">
              Corporate Challenges
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {challenges.map((item, idx) => (
                <AudienceInsightCard
                  key={idx}
                  title={item.title}
                  delay={idx * 0.1}
                  themeColor="cyan"
                />
              ))}
            </div>
          </div>

          <div className="mb-24 grid lg:grid-cols-[1fr_400px] gap-16 items-start">
            <div>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
                Who Can Attend
              </h2>
              <LearningJourneyTimeline items={timeline} themeColor="cyan" />
            </div>
            <div className="sticky top-24">
              <AudienceMetrics metrics={metrics} themeColor="cyan" />
            </div>
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
              Programme Modules
            </h2>
            <ProgrammeModuleGrid modules={modules} themeColor="cyan" />
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
              Delivery Models
            </h2>
            <DeliveryModelCards models={deliveryModels} themeColor="cyan" />
          </div>

          <div className="mb-24">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-10 text-center lg:text-left">
              Learning Outcomes
            </h2>
            <LearningOutcomeGrid outcomes={outcomes} themeColor="cyan" />
          </div>

          <div className="mb-16">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4 text-center lg:text-left">
              Workshop Formats & Structure
            </h2>
            <p className="text-muted-foreground text-lg mb-8 text-center lg:text-left">
              Choose the program structure that aligns with your employee wellness goals.
            </p>
            <WorkshopFormatTable formats={corporateFormats} themeColor="cyan" />
          </div>

        </SectionContainer>
      </section>

      <TestimonialsSection context="corporate" />

      <ProcessSection themeColor="cyan" />

            {/* Corporate L&D Deliverables Section */}
      <section className="section-padding bg-background border-t border-border/40">
        <SectionContainer>
          <div className="mb-14 text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 mb-3">
              L&D & HR Partnership
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">
              Corporate L&D Deliverables & Reporting
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Designed to support HR, People & Culture, and Learning & Development teams with verified session outcomes and actionable impact insight.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Deliverable 1 */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-500/30 transition-all">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-4">
                  Standard Deliverable
                </div>
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-4">
                  <ClipboardCheck size={20} />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  Pre- & Post-Session Financial Health Diagnostic
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Anonymous baseline diagnostic to gauge workforce financial stress points, followed by post-session comprehension feedback to measure concept retention.
                </p>
              </div>
            </div>

            {/* Deliverable 2 */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-500/30 transition-all">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-4">
                  Standard Deliverable
                </div>
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-4">
                  <Calculator size={20} />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  Tax & Payroll Q&A Session
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Interactive segment breaking down Form 16 components, New vs. Old regime trade-offs, standard deduction clarity, and salary structure optimization awareness.
                </p>
              </div>
            </div>

            {/* Deliverable 3 */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-500/30 transition-all">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 mb-4">
                  Available as custom/add-on deliverable
                </div>
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-4">
                  <FileBarChart size={20} />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  HR Attendance & Impact Summary Report
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Documented cohort attendance logs, top financial questions raised by employees, and anonymized satisfaction data formatted for internal HR/L&D reporting.
                </p>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* Corporate Pricing & Engagement Tiers */}
      <section className="section-padding bg-background/50 border-t border-border/40">
        <SectionContainer>
          <div className="mb-14 text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 mb-3">
              Corporate Engagement Tiers
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">
              Flexible Engagement Packages
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Structured corporate financial education tailored to your team size, format preference, and learning priorities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Tier 1: Department Workshop */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-card p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-500/40 transition-all shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-heading font-bold text-xl text-foreground">
                    Department Workshop
                  </h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-500 bg-cyan-500/10 px-2.5 py-1 rounded-md mb-4">
                  <Users size={14} /> 15–30 participants
                </div>
                <div className="mb-4">
                  <div className="text-2xl font-black font-heading text-foreground">
                    Custom Quote
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Tailored to department size & format
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  Focused, highly interactive cohort session with practical salary slip analysis, budgeting worksheets, and direct peer discussion.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>90-Minute or Half-Day Interactive Workshop</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Pre- & Post-Session Financial Health Diagnostic</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Live Q&A & Confidential Doubt Clearing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Strictly Educational (Zero Product Selling)</span>
                  </li>
                </ul>
              </div>
              <a
                href={LEAD_FORMS.corporate}
                data-program-selector="true"
                data-audience="corporate"
                data-analytics-event="corporate_proposal_requested"
                className="w-full py-3 px-4 rounded-xl border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 font-heading font-bold text-sm text-center hover:bg-cyan-500/10 transition-colors"
              >
                Request Custom Quote
              </a>
            </div>

            {/* Tier 2: All-Hands / Webinar */}
            <div className="rounded-2xl border-2 border-cyan-500 bg-card p-6 sm:p-8 flex flex-col justify-between relative shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-500 text-neutral-950 font-heading">
                Most Popular
              </div>
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-heading font-bold text-xl text-foreground">
                    All-Hands / Webinar
                  </h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-500 bg-cyan-500/10 px-2.5 py-1 rounded-md mb-4">
                  <Users size={14} /> Up to 100 participants
                </div>
                <div className="mb-4">
                  <div className="text-2xl font-black font-heading text-foreground">
                    Custom Quote
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Virtual or on-premise auditorium format
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  Organization-wide engagement addressing broad workforce financial wellness, tax season planning, and personal security awareness.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>60–90 Minute Webinar or Town Hall Session</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Tax & Payroll Q&A Session</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Live Audience Polling & Digital Resource Guide</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Pre- & Post-Session Financial Health Diagnostic</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Strictly Educational (Zero Product Selling)</span>
                  </li>
                </ul>
              </div>
              <a
                href={LEAD_FORMS.corporate}
                data-program-selector="true"
                data-audience="corporate"
                data-analytics-event="corporate_proposal_requested"
                className="w-full py-3 px-4 rounded-xl bg-cyan-500 text-neutral-950 font-heading font-bold text-sm text-center hover:bg-cyan-400 transition-colors"
              >
                Request Custom Quote
              </a>
            </div>

            {/* Tier 3: Custom Enterprise Wellness */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-card p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-500/40 transition-all shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-heading font-bold text-xl text-foreground">
                    Custom Enterprise Wellness
                  </h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-500 bg-cyan-500/10 px-2.5 py-1 rounded-md mb-4">
                  <Layers size={14} /> Custom scale / recurring engagement
                </div>
                <div className="mb-4">
                  <div className="text-2xl font-black font-heading text-foreground">
                    Custom Quote
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Multi-cohort or quarterly wellness series
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  Comprehensive annual wellness roadmap stratified across fresher onboarding, mid-career managers, and senior executive planning.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Multi-Session Quarterly Educational Roadmap</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Available HR Attendance & Impact Summary Report</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Dedicated Tax-Season Advisory Clinics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Customized Cohort Tracks (Fresher to Leadership)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>Strictly Educational (Zero Product Selling)</span>
                  </li>
                </ul>
              </div>
              <a
                href={LEAD_FORMS.corporate}
                data-program-selector="true"
                data-audience="corporate"
                data-analytics-event="corporate_proposal_requested"
                className="w-full py-3 px-4 rounded-xl border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 font-heading font-bold text-sm text-center hover:bg-cyan-500/10 transition-colors"
              >
                Request Custom Quote
              </a>
            </div>
          </div>
        </SectionContainer>
      </section>

      <section className="section-padding bg-background/50">
        <SectionContainer>
          <div className="max-w-4xl mx-auto">
            <ContextualDownloadCard
              title="Corporate Financial Wellness Proposal"
              description="Employee Wellness Program Overview"
              features={[
                "Needs Assessment Approach",
                "Customized Modules",
                "Interactive Delivery",
                "Educational Focus (No Sales)"
              ]}
              brochureKey="finance-corporate"
              fileSize={getFileSize("downloads/finance-corporate.pdf")}
              thumbnail="/corporate_3d.webp"
              category="Corporate"
              themeColor="cyan"
              trackingEvent="pdf_download_corporate"
            />
          </div>
          <ComplianceBlock />
        </SectionContainer>
      </section>

      <FAQSection faqs={faqs} />

      <CTASection
        headline="Build Financially Confident Workplaces."
        primaryButtonText="Request Corporate Proposal"
        primaryHref={LEAD_FORMS.corporate}
        primaryAnalyticsEvent="corporate_proposal_requested"
        secondaryButtonText="Discuss Employee Wellness Programme"
      />
    </>
  );
}

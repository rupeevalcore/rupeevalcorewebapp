import type {Metadata} from "next";
import KnowledgeAssessment from "@/components/financial-knowledge/KnowledgeAssessment";
import {PageIntro} from "@/components/v4/Shared";
export const metadata: Metadata = {
  title: "Financial Literacy Quiz | Check Your Financial Knowledge | RupeeValcore",
  description: "Answer practical financial-literacy questions and discover your financial knowledge level across budgeting, saving, inflation, compounding and other essential money concepts.",
  keywords: [
    "financial literacy quiz",
    "financial knowledge test",
    "money management quiz",
    "financial literacy assessment",
    "personal finance quiz India",
    "financial education test Chennai",
  ],
  openGraph: {
    title: "Financial Literacy Quiz | Check Your Financial Knowledge | RupeeValcore",
    description: "Answer 10 real-life questions and discover what you know — and what you could learn next. Free 3-minute financial literacy assessment.",
    url: "https://www.rupeevalcore.in/tools/financial-knowledge",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Literacy Quiz | RupeeValcore",
    description: "Answer 10 practical questions to check your Financial Knowledge Level. Free educational assessment with immediate results.",
    images: ["/social-share.jpg"],
  },
  alternates: {
    canonical: "https://www.rupeevalcore.in/tools/financial-knowledge",
  },
};
export default function Page(){return <div className="p4-page p4-quiz"><PageIntro label="Free assessment / 10 questions" title="How much do you know about money?" desc="Register for the free assessment, then answer practical questions to discover what you know and what you can learn next. Knowledge assessment only; not a personal financial check or investment recommendation."/><section className="p4-shell p4-block"><KnowledgeAssessment/></section></div>}

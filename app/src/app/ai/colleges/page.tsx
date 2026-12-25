import type { Metadata } from "next";
import ProgrammePage from "@/components/v4/ProgrammePage";
import {getTrack} from "@/components/v4/content";

export const metadata: Metadata = {
  title: "AI Workshops for College Students in Chennai | RupeeValcore",
  description: "AI upskilling & Vibe Coding workshops for college students in Chennai. 3-Hour Accelerator & Full-Day Intensive. AI portfolios, automation, NAAC/NBA documentation. Founder-led.",
  keywords: ["AI for college students Chennai", "campus AI workshop", "vibe coding college students", "placement AI readiness", "AI automation workshop Chennai"],
  openGraph: {
    title: "AI Education for Colleges | RupeeValcore",
    description: "Placement-focused AI upskilling for college students. 15+ live tools, Vibe Coding, NAAC/NBA accreditation evidence. Chennai and online.",
    url: "https://www.rupeevalcore.in/ai/colleges",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "AI Workshops for College Students in Chennai | RupeeValcore", description: "Placement-focused AI upskilling for college students. 15+ live tools, Vibe Coding, NAAC/NBA accreditation evidence. Chennai and online.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/ai/colleges" },
};

export default function Page(){return <ProgrammePage track={getTrack("ai-colleges")}/>;}

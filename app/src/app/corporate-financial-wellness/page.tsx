import type { Metadata } from "next";
import ProgrammePage from "@/components/v4/ProgrammePage";
import {getTrack} from "@/components/v4/content";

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
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "Corporate Financial Wellness Programs in Chennai | RupeeValcore", description: "Practical financial education workshops helping employees improve money management, financial awareness and long-term financial confidence. Chennai and online.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/corporate-financial-wellness" },
};

export default function Page(){return <ProgrammePage track={getTrack("finance-corporate")}/>;}

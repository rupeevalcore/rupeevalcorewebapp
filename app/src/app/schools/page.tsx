import type { Metadata } from "next";
import ProgrammePage from "@/components/v4/ProgrammePage";
import {getTrack} from "@/components/v4/content";

export const metadata: Metadata = {
  title: "Financial Literacy Programs for Schools in Chennai | RupeeValcore",
  description: "Financial literacy programs for school students from Grade 3–12 in Chennai. Covering saving, budgeting, banking, digital payments, UPI safety, fraud awareness and financial decision-making.",
  keywords: ["financial literacy programs for schools", "financial literacy workshops for schools", "financial education for school students", "financial literacy workshop Chennai schools", "money management workshops for students"],
  openGraph: {
    title: "Financial Literacy Programs for Schools in Chennai | RupeeValcore",
    description: "Interactive financial literacy sessions for school students — banking, savings, budgeting, digital safety. Grades 3–12. Chennai and online.",
    url: "https://www.rupeevalcore.in/schools",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "Financial Literacy Programs for Schools in Chennai | RupeeValcore", description: "Interactive financial literacy sessions for school students — banking, savings, budgeting, digital safety. Grades 3–12. Chennai and online.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/schools" },
};

export default function Page(){return <ProgrammePage track={getTrack("finance-schools")}/>;}

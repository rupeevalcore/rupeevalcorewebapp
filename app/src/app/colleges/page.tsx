import type { Metadata } from "next";
import ProgrammePage from "@/components/v4/ProgrammePage";
import {getTrack} from "@/components/v4/content";

export const metadata: Metadata = {
  title: "Financial Literacy Workshops for College Students in Chennai | RupeeValcore",
  description: "Financial literacy workshops for college students in Chennai covering salary management, taxes, banking, credit, investing basics, fraud awareness and first-salary planning.",
  keywords: ["financial literacy workshops for college students", "financial literacy workshops for colleges", "financial education for college students", "first salary financial literacy workshop", "personal finance workshop for college students"],
  openGraph: {
    title: "Financial Literacy Workshops for College Students in Chennai | RupeeValcore",
    description: "Placement-focused financial literacy for college students — salary, tax, banking, investment basics. Chennai and online.",
    url: "https://www.rupeevalcore.in/colleges",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "Financial Literacy Workshops for College Students in Chennai | RupeeValcore", description: "Placement-focused financial literacy for college students — salary, tax, banking, investment basics. Chennai and online.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/colleges" },
};

export default function Page(){return <ProgrammePage track={getTrack("finance-colleges")}/>;}

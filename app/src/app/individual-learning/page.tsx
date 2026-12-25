import type { Metadata } from "next";
import ProgrammePage from "@/components/v4/ProgrammePage";
import {getTrack} from "@/components/v4/content";

export const metadata: Metadata = {
  title: "Personal Finance Education in Chennai | RupeeValcore",
  description: "Personal finance education and one-to-one financial literacy classes in Chennai for young professionals, couples, families and pre-retirees. No products sold. Unbiased education.",
  keywords: ["personal finance education Chennai", "financial literacy classes Chennai", "personal finance workshop Chennai", "financial education for young professionals", "money management classes Chennai"],
  openGraph: {
    title: "Personal Finance Education in Chennai | RupeeValcore",
    description: "One-to-one financial education for individuals and families in Chennai. Tax, investment and insurance concepts. Education only; no product sales or investment advice.",
    url: "https://www.rupeevalcore.in/individual-learning",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "Personal Finance Education in Chennai | RupeeValcore", description: "One-to-one financial education for individuals and families in Chennai. Tax, investment and insurance concepts. Education only; no product sales or investment advice.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/individual-learning" },
};

export default function Page(){return <ProgrammePage track={getTrack("finance-individual")}/>;}

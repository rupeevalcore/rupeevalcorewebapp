import type { Metadata } from "next";
import Home from "@/components/v4/Home";
export const metadata: Metadata = {
  title: "Financial Literacy Workshops in Chennai | RupeeValcore",
  description: "Practical financial literacy workshops in Chennai for schools, colleges, companies and individuals. Learn money management, banking, investing basics, taxes and financial decision-making. MSME registered.",
  keywords: [
    "financial literacy workshops Chennai",
    "financial education Chennai",
    "financial literacy programs for schools",
    "financial literacy workshops for college students",
    "corporate financial wellness Chennai",
    "personal finance education Chennai",
  ],
  openGraph: {
    title: "Financial Literacy Workshops in Chennai | RupeeValcore",
    description: "Practical financial literacy workshops for schools, colleges, companies and individuals in Chennai and online. MSME registered.",
    url: "https://www.rupeevalcore.in",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Literacy Workshops in Chennai | RupeeValcore",
    description: "Practical financial literacy workshops for schools, colleges, companies and individuals in Chennai.",
  },
  alternates: {
    canonical: "https://www.rupeevalcore.in",
  },
};
export default function Page(){return <Home/>;}

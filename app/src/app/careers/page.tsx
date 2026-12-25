import type { Metadata } from "next";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers & Opportunities | Finance Trainers & Interns | RupeeValcore",
  description: "Explore careers at RupeeValcore in Chennai. Hiring Finance Trainers and Financial Literacy Interns. Empower schools, colleges, and workplaces across India.",
  keywords: [
    "RupeeValcore careers",
    "Finance Trainer jobs Chennai",
    "Financial literacy internship India",
    "Finance educator jobs",
    "Personal finance trainer hiring",
  ],
  alternates: {
    canonical: "https://www.rupeevalcore.in/careers",
  },
  openGraph: {
    title: "Careers & Opportunities | Finance Trainers & Interns | RupeeValcore",
    description: "Explore careers at RupeeValcore in Chennai. Hiring Finance Trainers and Financial Literacy Interns. Empower schools, colleges, and workplaces across India.",
    url: "https://www.rupeevalcore.in/careers",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers & Opportunities | Finance Trainers & Interns | RupeeValcore",
    description: "Explore careers at RupeeValcore in Chennai. Hiring Finance Trainers and Financial Literacy Interns.",
    images: ["/social-share.jpg"],
  },
};

export default function CareersPage() {
  return <CareersClient />;
}

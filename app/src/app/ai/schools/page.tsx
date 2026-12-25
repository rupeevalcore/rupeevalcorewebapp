import type { Metadata } from "next";
import ProgrammePage from "@/components/v4/ProgrammePage";
import {getTrack} from "@/components/v4/content";

export const metadata: Metadata = {
  title: "AI Workshops for School Students in Chennai | RupeeValcore",
  description: "Hands-on AI workshops for school students (Grades 6–12) in Chennai. Prompting, AI ethics, automation & Vibe Coding. Aligned with NEP 2020. Delivered by cloud and AI educators.",
  keywords: ["AI for school students Chennai", "AI workshop for schools", "student artificial intelligence training", "NEP 2020 AI digital literacy", "vibe coding for school students"],
  openGraph: {
    title: "AI Education for Schools | RupeeValcore",
    description: "Equip school students to become responsible, capable AI users. Hands-on tools, Vibe Coding, ethics & safety. Chennai and online.",
    url: "https://www.rupeevalcore.in/ai/schools",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "AI Workshops for School Students in Chennai | RupeeValcore", description: "Equip school students to become responsible, capable AI users. Hands-on tools, Vibe Coding, ethics & safety. Chennai and online.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/ai/schools" },
};

export default function Page(){return <ProgrammePage track={getTrack("ai-schools")}/>;}

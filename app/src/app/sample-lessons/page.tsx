import type { Metadata } from "next";
import { BottomCTA, PageIntro } from "@/components/v4/Shared";
import SampleActivities from "@/components/v4/SampleActivities";

export const metadata: Metadata = {
  title: "Free Sample Financial Literacy & AI Lessons | RupeeValcore Chennai",
  description: "Try illustrative money-management and responsible AI activities for schools, colleges, employees and families. English and Tamil examples, no sign-up required.",
  alternates: { canonical: "https://www.rupeevalcore.in/sample-lessons" },
  openGraph: {
    title: "Free Sample Financial Literacy & AI Lessons | RupeeValcore",
    description: "Explore short practical learning activities for students, employees and families.",
    url: "https://www.rupeevalcore.in/sample-lessons",
    type: "website",
    siteName: "RupeeValcore",
    locale: "en_IN",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: {card: "summary_large_image", title: "Free Sample Financial Literacy & AI Lessons | RupeeValcore", description: "Original learning activities with practical examples.", images: ["/social-share.jpg"]},
};

export default function SampleLessonsPage(){
  return <div className="p4-page"><PageIntro label="Free educational examples" title="Try a lesson before you enquire." desc="Short, practical financial literacy and responsible AI activities for schools, colleges, workplaces and families. Every example is educational and can be tried without giving us your contact information."/><SampleActivities/><BottomCTA title="Bring practical learning to your audience." desc="Tell us about your learners and available time. We'll discuss a suitable educational programme."/></div>;
}

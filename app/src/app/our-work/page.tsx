import type { Metadata } from "next";
import { Engagements, EngagementProcess, TeachingMethod, PlannedCollegeFormat } from "@/components/v4/CompanyProfile";
import { PageIntro, BottomCTA } from "@/components/v4/Shared";
import WorkshopPhotoGallery from "@/components/v4/WorkshopPhotoGallery";

const title = "Financial Literacy Workshop Experience | RupeeValcore Chennai";
const description = "Explore selected completed and ongoing financial literacy engagements for employees, college students and school learners, and how we design institutional programmes.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://www.rupeevalcore.in/our-work" },
  openGraph: { title, description, url: "https://www.rupeevalcore.in/our-work", siteName: "RupeeValcore", locale: "en_IN", type: "website", images: [{url:"/social-share.jpg",width:1200,height:630,alt:"RupeeValcore: practical financial and AI education"}]},
  twitter: { card:"summary_large_image", title, description, images:["/social-share.jpg"]},
};
export default function OurWorkPage() {
  return <div className="p4-page">
    <PageIntro label="Our work" title="Education grounded in real experience." desc="RupeeValcore brings practical financial literacy to workplace teams, colleges and schools. Explore selected delivered and ongoing engagements, and the process behind our programmes."/>
    <Engagements/>
    <WorkshopPhotoGallery showProgrammeLink/>
    <PlannedCollegeFormat/>
    <TeachingMethod/>
    <EngagementProcess/>
    <BottomCTA title="Plan a programme for your organisation." desc="Share learning objectives, audience, dates and preferred session format. We'll discuss a tailored educational proposal."/>
  </div>;
}

import type { Metadata } from "next";
import Link from "next/link";
import { aiTracks } from "@/components/v4/content";
import {PageIntro,DownloadLink} from "@/components/v4/Shared";
export const metadata: Metadata = {
  title: "AI Education Brochures & Resources for Schools and Colleges | RupeeValcore",
  description: "Download AI literacy programme overviews for schools and colleges from RupeeValcore. Curriculum overviews, brochures, and resources for institutions looking to introduce AI education.",
  openGraph: {
    title: "AI Education Resources for Institutions | RupeeValcore",
    description: "Downloadable AI literacy programme overviews and brochures for schools and colleges. Chennai and online.",
    url: "https://www.rupeevalcore.in/ai/resources",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "AI Education Brochures & Resources for Schools and Colleges | RupeeValcore", description: "Downloadable AI literacy programme overviews and brochures for schools and colleges. Chennai and online.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/ai/resources" },
};
export default function Page(){return <div className="p4-page"><PageIntro label="AI resources" title="Programme information, all in one place." desc="Download the relevant brochure and use it to plan a conversation with your institution."/><section className="p4-shell p4-block p4-resource-list">{aiTracks.map(t=><article key={t.key}><div><h2>{t.label}</h2><p>{t.description}</p><Link className="p4-link" href={t.route}>View programme →</Link></div><DownloadLink track={t}/></article>)}</section></div>}

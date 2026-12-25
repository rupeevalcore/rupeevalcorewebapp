import type { Metadata } from "next";
import Link from "next/link";
import {aiTracks} from "@/components/v4/content";
import {Eyebrow,TrackLink,BottomCTA} from "@/components/v4/Shared";
export const metadata: Metadata = {
  title: "AI Education Workshops for Schools & Colleges in Chennai | RupeeValcore",
  description: "Practical AI education workshops for schools and colleges in Chennai covering AI literacy, productivity, automation, AI tools and hands-on application. RupeeValcore AI Division.",
  keywords: ["AI education Chennai", "AI workshops for schools and colleges", "vibe coding training", "prompt engineering workshops Chennai", "institutional AI upskilling"],
  openGraph: {
    title: "AI Education Workshops for Schools & Colleges in Chennai | RupeeValcore",
    description: "Practical, future-ready AI literacy programmes for schools and colleges. Hands-on tools, Vibe Coding, ethics & safety. Chennai and online.",
    url: "https://www.rupeevalcore.in/ai",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "AI Education Workshops for Schools & Colleges in Chennai | RupeeValcore", description: "Practical, future-ready AI literacy programmes for schools and colleges. Hands-on tools, Vibe Coding, ethics & safety. Chennai and online.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/ai" },
};
export default function Page(){return <div className="p4-page p4-ai-hub"><section className="p4-ai-hub-hero"><div className="p4-shell p4-ai-hub-grid"><div><Eyebrow>RupeeValcore / AI education</Eyebrow><h1>AI is a tool.<br/>Thinking is the skill.</h1><p>Practical, guided AI literacy that teaches learners how to ask better questions, verify information and build responsibly.</p><Link href="#ai-tracks" className="p4-button">Choose your AI programme</Link></div><div className="p4-ai-visual p4-visual"><Eyebrow>Three principles</Eyebrow><div className="p4-ai-window"><span>● ● ●</span><p className="p4-visual-title">Ask with intent.<br/>Verify with care.<br/>Create responsibly.</p><p>&gt; Humans stay in control.</p></div></div></div></section><section className="p4-shell p4-block" id="ai-tracks"><Eyebrow>Two distinct learning paths</Eyebrow><h2>Learning for your institution.</h2><div className="p4-path-list">{aiTracks.map(t=><TrackLink key={t.key} track={t}/>)}</div></section><section className="p4-shell p4-block p4-discovery-card"><Eyebrow>Programme materials</Eyebrow><h2>AI education resources</h2><p>Find the school and college programme brochures.</p><Link className="p4-link" href="/ai/resources">Browse AI resources →</Link></section><BottomCTA/></div>}

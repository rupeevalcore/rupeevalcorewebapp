import type {Metadata} from "next";
import Link from "next/link";
import {blogArticles} from "@/lib/blog-content";
import {PageIntro,Eyebrow} from "@/components/v4/Shared";
import {ArrowUpRight} from "lucide-react";
export const metadata: Metadata = {
  title: "Financial Literacy Articles & Guides | RupeeValcore",
  description:
    "Practical financial literacy articles for school students, college graduates, employees and individuals in India. Learn money management, salary planning, tax basics, and financial wellbeing.",
  openGraph: {
    title: "Financial Literacy Articles & Guides | RupeeValcore",
    description:
      "Practical financial literacy guides for school students, college graduates, employees and individuals in India.",
    url: "https://www.rupeevalcore.in/blog",
    siteName: "RupeeValcore",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore: practical financial and AI education" }],
  },
  twitter: { card: "summary_large_image", title: "Financial Literacy Articles & Guides | RupeeValcore", description: "Practical financial literacy guides for school students, college graduates, employees and individuals in India.", images: ["/social-share.jpg"] },
  alternates: { canonical: "https://www.rupeevalcore.in/blog" },
};
export default function Page(){return <div className="p4-page"><PageIntro label="The learning library" title="Small lessons. Better understanding." desc="Explore guides, articles and tools that bring practical financial concepts into everyday life."/><section className="p4-shell p4-home-discovery p4-block"><div className="p4-discovery-card p4-discovery-finance"><Eyebrow>Interactive tool</Eyebrow><h2>Financial knowledge assessment</h2><p>Ten real-life questions to test your understanding.</p><Link className="p4-button" href="/tools/financial-knowledge">Start assessment <ArrowUpRight size={18}/></Link></div><div className="p4-discovery-card p4-discovery-ai"><Eyebrow>Programme guide</Eyebrow><h2>Explore the curriculum</h2><p>Understand the financial topics we teach.</p><Link className="p4-button" href="/financial-literacy">View curriculum <ArrowUpRight size={18}/></Link></div></section><section className="p4-shell p4-block"><Eyebrow>Articles</Eyebrow><div className="p4-resource-list">{blogArticles.map(a=><article key={a.slug}><div><Eyebrow>{a.audience} / {a.readingTimeMinutes} min read</Eyebrow><h2><Link href={"/blog/"+a.slug}>{a.title}</Link></h2><p>{a.excerpt}</p></div><Link href={"/blog/"+a.slug} className="p4-link" aria-label={"Read article: "+a.title}>Read article <ArrowUpRight size={17}/></Link></article>)}</div><p className="p4-small">Financial education only; not financial or investment advice.</p></section></div>}

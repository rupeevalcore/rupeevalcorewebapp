import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { financeTracks } from "./content";
import { Eyebrow, TrackLink, BottomCTA, Enquire } from "./Shared";
import GoogleReviews, { GoogleReviewBadge } from "./GoogleReviews";
import { SamplePreview } from "./SampleActivities";
import { HomepageProof, companyProfileOrder } from "./CompanyProfile";
import { collegeWorkshopPhotos } from "./WorkshopPhotoGallery";

export default function Home(){return <div className="p4-page">
  <section className="p4-home-hero">
    <div className="p4-shell p4-home-main">
      <div className="p4-home-copy"><Eyebrow>Practical financial education</Eyebrow><GoogleReviewBadge/><h1>Financial confidence<br/><em>begins with the right education.</em></h1><p>Practical financial literacy workshops in Chennai and online for schools, colleges, workplaces and families. Learn through everyday examples, activities and guided discussions in English or Tamil.</p><div className="p4-actions"><Enquire label="Request a programme proposal"/><Link href="#programs" className="p4-link">Explore programmes <ArrowUpRight size={18}/></Link></div><div className="p4-home-trust"><ShieldCheck size={18}/> Education only. No financial product sales or investment advice.</div></div>
      <figure className="p4-home-photo"><Image src={collegeWorkshopPhotos[0].src} fill priority quality={75} sizes="(max-width:760px) calc(100vw - 32px), (max-width:1050px) 48vw, 610px" alt={collegeWorkshopPhotos[0].alt}/><figcaption><b>Real learning, in action.</b><span>From a real college financial literacy workshop</span></figcaption></figure>
    </div><div className="p4-shell p4-trust-strip"><span>Chennai & online</span><span>Trainer: NISM Series XII (foundation credential, not adviser registration)</span><span>English & Tamil</span></div>
  </section>
  <HomepageProof/>
  <section id="programs" className="p4-shell p4-block p4-home-paths"><Eyebrow>Who we work with</Eyebrow><div className="p4-section-head"><h2>One life skill.<br/>Four learning journeys.</h2><p>Select your audience to find relevant topics, formats and programme information. <Link className="p4-link" href="/financial-literacy">Compare our financial literacy programmes in Chennai <ArrowUpRight size={16}/></Link></p></div><div className="p4-path-list">{companyProfileOrder.map(key=>financeTracks.find(t=>t.key===key)!).map(t=><TrackLink key={t.key} track={t}/>)}</div></section>
  <GoogleReviews/>
  <section className="p4-mission"><div className="p4-shell p4-mission-inner"><div><Eyebrow>Our promise</Eyebrow><h2>Clarity.<br/>Not commissions.</h2></div><div><p>We teach financial concepts through practical examples and guided discussions, so learners can understand choices for themselves. We do not sell or distribute financial products, earn product commissions, give investment recommendations or trading calls, or promise returns.</p><Link href="/about" className="p4-link">Meet the people behind RupeeValcore <ArrowUpRight size={17}/></Link></div></div></section>
  <SamplePreview/>
  <section className="p4-shell p4-marketing-library"><div><Eyebrow>Free learning library</Eyebrow><h2>Start with a practical money guide.</h2><p>Explore everyday financial concepts for school, college, work and family life.</p></div><Link href="/blog" className="p4-button">Browse financial guides <ArrowUpRight size={18}/></Link></section>
  <section className="p4-shell p4-block p4-home-discovery"><div className="p4-discovery-card p4-discovery-finance"><Eyebrow>Start learning today</Eyebrow><h2>Test your financial knowledge.</h2><p>Ten real-life questions to uncover what you know and what you can learn next.</p><Link href="/tools/financial-knowledge" className="p4-button">Take the free assessment <ArrowRight size={18}/></Link></div><div className="p4-discovery-card p4-discovery-ai"><Eyebrow>RupeeValcore AI division</Eyebrow><h2>Learn to use AI thoughtfully.</h2><p>Practical, responsible AI education for school and college learners.</p><Link href="/ai" className="p4-button">Explore AI programmes <ArrowRight size={18}/></Link></div></section>
  <BottomCTA title="Bring practical money education to your community." desc="Tell us about your audience and objectives. We’ll discuss the right format, topics and schedule."/>
 </div>}

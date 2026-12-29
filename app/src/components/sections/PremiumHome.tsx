import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Star } from "lucide-react";
import PremiumEnquiry from "@/components/lead/PremiumEnquiry";

const programmes = [
  {n:"01",label:"Schools",title:"Start young. Build good habits.",desc:"Money basics, saving and digital safety, taught in age-appropriate lessons.",href:"/schools",topic:"For school leaders & educators"},
  {n:"02",label:"Colleges",title:"Get ready for your first salary.",desc:"Practical budgeting, banking, taxes and investing fundamentals for life after college.",href:"/colleges",topic:"For placement & student development teams"},
  {n:"03",label:"Workplaces",title:"Make financial wellness part of work.",desc:"Product-neutral education on personal finance, insurance and retirement for employees.",href:"/corporate-financial-wellness",topic:"For HR & L&D teams"},
  {n:"04",label:"Individuals",title:"Understand your everyday money.",desc:"Structured learning to make sense of money, financial goal concepts and risk awareness.",href:"/individual-learning",topic:"For individuals & families"},
];
const steps = [
  {title:"We listen first.",desc:"Understand the audience, their starting point and preferred learning format."},
  {title:"We tailor the curriculum.",desc:"Select relevant topics, programme duration and practical exercises."},
  {title:"We teach by doing.",desc:"Connect each concept to familiar decisions, examples and guided discussion."},
  {title:"We reinforce understanding.",desc:"Use questions and practical takeaways so learners can reflect and apply."},
];
const reviews="https://www.google.com/maps/search/?api=1&query=RupeeValcore&query_place_id=ChIJr68mrirtmUcR6IdjoxABmJI";

export default function PremiumHome(){
 return <div className="rv-v3 rv-premium">
   <section className="v3-hero" aria-labelledby="rv-hero-title">
     <div className="v3-shell v3-hero-grid">
       <div className="v3-hero-text">
         <div className="v3-eyebrow"><span/> Financial education for real life</div>
         <h1 id="rv-hero-title">Make money<br/>make <i>sense.</i></h1>
         <p className="v3-lede">The lessons we wish we’d learned earlier. Practical, independent financial education for students, employees and individuals.</p>
         <div className="v3-cta-row"><a className="v3-primary" href="#enquiry">Plan a programme <ArrowRight size={19}/></a><a className="v3-inline" href="#programs">Explore programmes <ArrowUpRight size={17}/></a></div>
         <div className="v3-trust"><ShieldCheck size={19}/><span>Education only. No financial products sold.</span></div>
       </div>
       <figure className="v3-hero-photo">
         <Image quality={85} src="/images/workshops/gallery-workshop-04.webp" alt="RupeeValcore trainer delivering a financial literacy workshop in an auditorium" fill priority sizes="(max-width:760px) 100vw, 47vw" className="v3-fill"/>
         <div className="v3-photo-shade"/>
         <figcaption><span className="v3-photo-index">01 / In the classroom</span><strong>Learning that stays<br/>with you.</strong></figcaption>
         <div className="v3-photo-emblem" aria-hidden="true"><span>RV</span><span>LEARN<br/>FOR LIFE</span></div>
       </figure>
     </div>
     <div className="v3-shell v3-hero-foot"><span>Chennai, India · Online &amp; in person</span><span>Trainer: NISM Series XII Securities Markets Foundation</span><a href={reviews} target="_blank" rel="noopener noreferrer"><Star size={16}/> Read our Google reviews <ArrowUpRight size={14}/></a></div>
   </section>
   <section id="programs" className="v3-shell v3-section">
     <div className="v3-section-label"><span>01.</span> Programmes</div>
     <div className="v3-section-head"><h2>Money skills for every<br/><i>stage of life.</i></h2><p>Not a one-size-fits-all course. A focused learning experience designed around the people you teach, support or work with.</p></div>
     <div className="v3-program-grid">{programmes.map(p=><Link key={p.n} href={p.href} className="v3-program">
       <div className="v3-program-top"><span>{p.n} / {p.label}</span><span className="v3-circle"><ArrowUpRight size={23}/></span></div>
       <h3>{p.title}</h3><p>{p.desc}</p><div className="v3-program-meta">{p.topic}</div>
     </Link>)}</div>
     <Link href="/ai" className="v3-ai-strip"><span className="v3-section-label">Also at RupeeValcore</span><strong>Responsible AI education for schools and colleges.</strong><span>Explore AI <ArrowUpRight size={18}/></span></Link>
   </section>
   <section className="v3-proof-section">
     <div className="v3-shell v3-proof-layout">
       <div className="v3-proof-content"><div className="v3-section-label"><span>02.</span> Our philosophy</div><h2>Education first.<br/><i>Always.</i></h2><p>We believe financial literacy is a life skill, not a sales opportunity. The goal is to help people understand their choices, not tell them which products to buy.</p><ul><li><Check size={19}/> No commissions or product sales</li><li><Check size={19}/> English and Tamil learning options</li><li><Check size={19}/> Practical examples and discussions</li></ul><Link href="/financial-literacy" className="v3-inline">Learn about our approach <ArrowUpRight size={17}/></Link></div>
       <figure className="v3-proof-photo"><Image quality={85} src="/images/workshops/gallery-workshop-02.webp" alt="Students listening to a live RupeeValcore workshop" fill sizes="(max-width:760px) 100vw, 45vw" className="v3-fill"/><figcaption>From a RupeeValcore learning session.</figcaption></figure>
     </div>
   </section>
   <section className="v3-shell v3-section v3-process">
     <div className="v3-section-label"><span>03.</span> How it works</div><div className="v3-section-head"><h2>From a conversation<br/>to a <i>classroom.</i></h2><p>A simple, thoughtful process for a programme that fits your learners.</p></div>
     <div className="v3-steps">{steps.map((s,i)=><details key={s.title} open={i===0}><summary><span>0{i+1}</span><strong>{s.title}</strong><span className="v3-plus">+</span></summary><p>{s.desc}</p></details>)}</div>
   </section>
   <section className="v3-assessment"><div className="v3-shell v3-assessment-layout"><div><div className="v3-section-label">Free resource</div><h2>How much do you<br/>know about money?</h2><p>10 questions. A few minutes. Find out what you know and what you can learn next.</p><Link href="/tools/financial-knowledge" className="v3-primary">Take the free assessment <ArrowRight size={19}/></Link></div><div className="v3-sample" aria-hidden="true"><span>FINANCIAL KNOWLEDGE / 01</span><strong>What does the 20% in the 50–30–20 budgeting guideline represent?</strong><div> A. Entertainment</div><div> B. Essential expenses</div><div className="v3-sample-answer"> C. Savings and debt repayment <Check size={16}/></div><small>Illustrative question · Explore the actual assessment</small></div></div></section>
 </div>;
}
export function PremiumContact(){return <div className="rv-v3 rv-premium"><section id="enquiry" className="v3-shell v3-section v3-contact"><div><div className="v3-section-label"><span>04.</span> Work with us</div><h2>Let’s bring money<br/><i>education to life.</i></h2><p>Tell us about your learners and preferred format. We’ll discuss the right programme for you.</p><div className="v3-contact-links"><a href="mailto:contactrupeevalcore@gmail.com">contactrupeevalcore@gmail.com</a><a href="tel:+918248589694">+91 82485 89694</a></div></div><PremiumEnquiry compact/></section></div>;}

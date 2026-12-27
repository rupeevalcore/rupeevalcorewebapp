import Link from "next/link";
import { ArrowUpRight, ClipboardList, MessageCircle, FileCheck } from "lucide-react";
import { Eyebrow, Enquire } from "./Shared";
import type { Track } from "./content";

const buyerDetails: Record<Track["audience"], string> = {
  school: "Grades, approximate learner count and school timetable",
  college: "Departments or year groups, batch size and session duration",
  corporate: "Employee audience, learning objectives and preferred delivery format",
  individual: "Topics you want to understand, preferred language and delivery format",
};

const guides = {
  "finance-schools": { href: "/blog/financial-literacy-for-school-students", label: "Financial literacy for school students" },
  "finance-colleges": { href: "/blog/how-to-manage-your-first-salary", label: "Managing a first salary" },
  "finance-corporate": { href: "/blog/what-is-employee-financial-wellness", label: "What is employee financial wellness?" },
  "finance-individual": { href: "/blog/personal-finance-for-young-professionals", label: "Personal finance for young professionals" },
} as const;

function Stages({first}: {first: string}) {
  const steps = [
    {icon: ClipboardList, title:"Share your requirements", detail:first + "."},
    {icon: MessageCircle, title:"Discuss the scope", detail:"Agree suitable topics, duration and delivery language."},
    {icon: FileCheck, title:"Review your proposal", detail:"Confirm the scope, fees and schedule before deciding."},
  ];
  return <ol className="p46-journey-steps">{steps.map(({icon:Icon,title,detail},i)=><li key={title}><span className="p46-journey-icon"><Icon size={22} aria-hidden="true"/></span><div><span className="p46-journey-number">Step {i+1}</span><h3>{title}</h3><p>{detail}</p></div></li>)}</ol>;
}

export function ContactJourney() {
  return <section className="p4-shell p4-block p46-marketing" aria-labelledby="contact-journey">
    <Eyebrow>What happens next?</Eyebrow><h2 id="contact-journey">A clear scope before you commit.</h2>
    <Stages first="Audience, learning goals and preferred dates"/>
    <p className="p46-journey-note">No financial product sales or investments are part of this process. You can browse <Link href="/sample-lessons">free sample lessons</Link> without sharing personal information.</p>
  </section>;
}

export default function MarketingJourney({track}: {track:Track}) {
  const guide = track.category === "ai" ? {href:"/ai/resources",label:"AI programme resources"} : guides[track.key as keyof typeof guides];
  const sampleKey = track.category === "ai" ? "ai-schools" : track.key;
  return <section className="p4-shell p4-block p46-marketing" aria-labelledby="programme-journey">
    <Eyebrow>Plan with confidence</Eyebrow>
    <div className="p4-section-head"><h2 id="programme-journey">{track.audience==="individual" ? "Decide what you want to learn." : "A clear scope before you commit."}</h2><p>Start with the information you have. We can discuss the rest before confirming a programme.</p></div>
    <Stages first={buyerDetails[track.audience]}/>
    <div className="p46-journey-actions"><Enquire track={track}/><div className="p46-journey-resources"><Link href={"/sample-lessons#sample-"+sampleKey} className="p4-link">Try a free sample lesson <ArrowUpRight size={16}/></Link>{guide && <Link href={guide.href} className="p4-link">{guide.label} <ArrowUpRight size={16}/></Link>}</div></div>
  </section>;
}

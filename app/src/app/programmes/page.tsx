import type { Metadata } from "next";
import Link from "next/link";
import {financeTracks} from "@/components/v4/content";
import {PageIntro,TrackLink,BottomCTA,Eyebrow} from "@/components/v4/Shared";
import {ArrowUpRight} from "lucide-react";
export const metadata:Metadata={title:"Financial Education Programmes | RupeeValcore",description:"Explore financial literacy for schools, colleges, workplaces and individuals.",alternates:{canonical:"https://www.rupeevalcore.in/programmes"}};
export default function Page(){return <div className="p4-page"><PageIntro label="Financial education" title="Practical money skills at every stage of life." desc="From the first pocket money to retirement awareness, choose the programme that fits your learners."/><section className="p4-shell p4-block p4-directory"><div className="p4-path-list">{financeTracks.map(t=><TrackLink track={t} key={t.key}/>)}</div></section><section className="p4-shell p4-block p4-discovery-card"><Eyebrow>Explore a different pathway</Eyebrow><h2>Interested in AI literacy?</h2><p>Our dedicated AI division offers age-appropriate education for schools and colleges.</p><Link href="/ai" className="p4-link">View AI programmes <ArrowUpRight size={18}/></Link></section><BottomCTA/></div>}

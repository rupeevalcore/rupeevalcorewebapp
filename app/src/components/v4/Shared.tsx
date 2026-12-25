import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { getBrochure } from "@/lib/brochures";
import type { Track } from "./content";

export function Eyebrow({children}:{children:React.ReactNode}){return <p className="p4-eyebrow">{children}</p>}
export function Enquire({track,label}:{track?:Track;label?:string}){return <button type="button" className="p4-button" data-program-selector="true" data-audience={track?.audience}>{label||track?.cta||"Plan a programme"} <ArrowRight size={18}/></button>}
export function TrackLink({track}:{track:Track}){return <Link href={track.route} className="p4-path"><span className="p4-path-label">{track.label}<small>{track.audienceDetail}</small></span><strong>{track.headline}</strong><span className="p4-arrow"><ArrowUpRight size={22}/></span></Link>}
export function DownloadLink({track}:{track:Track}){const brochure=getBrochure(track.key);return <a href={brochure.pdfPath} download className="p4-link" aria-label={"Download programme brochure: "+brochure.title+" (PDF)"}><Download size={17}/> Download programme brochure</a>}
export function PageIntro({label,title,desc,children}:{label:string;title:string;desc:string;children?:React.ReactNode}){return <section className="p4-intro p4-shell"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{desc}</p>{children}</section>}
export function BottomCTA({title="Let's plan the right learning experience.",desc="Tell us who you're teaching, what you want to cover and the time available.",track}:{title?:string;desc?:string;track?:Track}){return <section className="p4-bottom" id="enquiry"><div className="p4-shell p4-bottom-inner"><div><Eyebrow>Start a conversation</Eyebrow><h2>{title}</h2><p>{desc}</p></div><Enquire track={track}/></div></section>}

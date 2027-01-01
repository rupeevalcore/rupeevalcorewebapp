import Link from "next/link";
import { serializeJsonLd } from "@/lib/json-ld";
import { ArrowUpRight, Check, ArrowRight } from "lucide-react";
import { Eyebrow, Enquire, DownloadLink, BottomCTA } from "./Shared";
import type { Track } from "./content";
import {EDUCATION_SHORT} from "@/lib/education-disclosure";
import ProgrammeEmblem from "./ProgrammeEmblem";
import SampleActivities from "./SampleActivities";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import MarketingJourney from "./MarketingJourney";
import { Engagements, CorporateAgenda, TeachingMethod } from "./CompanyProfile";
import WorkshopPhotoGallery from "./WorkshopPhotoGallery";

function VisualHead({track, label}: {track: Track; label: string}) { return <div className="p43-visual-head"><Eyebrow>{label}</Eyebrow><ProgrammeEmblem track={track}/></div>; }

function ProgrammeVisual({track}: {track:Track}){
 if(track.key==="finance-schools")return <div className="p4-visual p4-school-visual"><VisualHead track={track} label="Curriculum map"/><div className="p4-school-map">{track.outcomes.map((o,i)=><div key={o.title}><span>0{i+1}</span><strong>{o.title}</strong><span>{["Money & saving","Banking & budget","Safety & decisions","Future readiness"][i]}</span></div>)}</div><small>Age-appropriate progression · Grades 3–12</small></div>;
 if(track.key==="finance-colleges")return <div className="p4-visual p4-pay-visual"><VisualHead track={track} label="Illustrative learning exercise"/><p className="p4-visual-title">My first<br/>payday.</p><div className="p4-pay-lines"><div><span>Gross pay</span><b>₹25,000</b></div><div><span>Deductions</span><b>−₹2,000</b></div><div><span>Take-home pay</span><b>₹23,000</b></div></div><small>Understand a payslip before deciding where money goes.</small></div>;
 if(track.key==="finance-corporate")return <div className="p4-visual p4-work-visual"><VisualHead track={track} label="Example workshop agenda"/><p className="p4-visual-title">Financial wellness<br/>at work</p>{["Salary & cash flow","Protection & risk","Long-term goals","Interactive Q&A"].map((x,i)=><div className="p4-work-line" key={x}><span>0{i+1}</span><strong>{x}</strong><Check size={19}/></div>)}<small>Topics and duration agreed with HR.</small></div>;
 if(track.key==="finance-individual")return <div className="p4-visual p4-individual-visual"><VisualHead track={track} label="Personal learning notebook"/><p className="p4-visual-title">My money<br/>questions.</p>{["Where does it go?","How do I protect it?","How does it grow?","What am I working towards?"].map(x=><div className="p4-notebook-line" key={x}><span>□</span>{x}</div>)}<small>Illustrative learning exercise; not a personal financial plan.</small></div>;
 return <div className="p4-visual p4-ai-visual"><VisualHead track={track} label={track.audience==="school"?"Guided learning lab":"Applied AI workshop"}/><div className="p4-ai-window"><span>● ● ●</span><p className="p4-visual-title">{track.audience==="school"?"Ask. Learn. Verify.":"Prompt. Build. Evaluate."}</p><p>01 &gt; {track.audience==="school"?"Ask a thoughtful question":"Define a useful task"}</p><p>02 &gt; {track.audience==="school"?"Compare the answer with a trusted source":"Create a draft workflow or prototype"}</p><p>03 &gt; {track.audience==="school"?"Check before you share":"Test, verify and explain"}</p></div><small>Example exercise · no sensitive information required.</small></div>;
}
function LearningContent({track}:{track:Track}){
 const learning=<div className={"p4-learning-layout p4-learning-"+track.key}>{track.outcomes.map((o,i)=>track.key==="finance-individual"?<details key={o.title}><summary><strong>{o.title}</strong><span className="p4-plus">+</span></summary><p>{o.detail}</p></details>:<article key={o.title}><span className="p4-learning-no">0{i+1}</span><div><h3>{o.title}</h3><p>{o.detail}</p></div></article>)}</div>;
 if(track.key==="finance-schools")return <section className="p4-shell p4-block"><Eyebrow>Grade-wise curriculum</Eyebrow><div className="p4-section-head"><h2>{track.outcomeTitle}</h2><p>Progressive topics designed for age and existing knowledge.</p></div>{learning}</section>;
 if(track.category==="ai")return <section className="p4-ai-learning"><div className="p4-shell p4-block"><Eyebrow>{track.audience==="school"?"Responsible learning":"Applied workshop flow"}</Eyebrow><h2>{track.outcomeTitle}</h2>{learning}</div></section>;
 if(track.key==="finance-corporate")return <section className="p4-shell p4-block"><Eyebrow>Workshop topics</Eyebrow><h2>{track.outcomeTitle}</h2>{learning}</section>;
 return <section className="p4-shell p4-block p4-outline"><div className="p4-outline-intro"><Eyebrow>{track.audience==="individual"?"Your learning priorities":"Campus-to-career roadmap"}</Eyebrow><h2>{track.outcomeTitle}</h2><p>{track.audience==="individual"?"Choose the topics you want to understand and learn at your own pace.":"Practical examples that connect each topic to decisions after graduation."}</p></div>{learning}</section>;
}
function Formats({track}:{track:Track}){return <section className="p4-formats-section"><div className="p4-shell p4-block"><Eyebrow>Choose a format</Eyebrow><div className="p4-section-head"><h2>{track.category==="ai"?"Find the right learning lab.":track.audience==="individual"?"A session that fits your life.":track.audience==="corporate"?"Plan your employee wellbeing programme.":"Flexible delivery, built around your group."}</h2><p>{track.category==="ai"?"Indicative published pricing; final scope, tool availability and applicable taxes are confirmed in your proposal.":"Share your learning goals and preferred schedule for a tailored quote."}</p></div><div className="p4-format-list">{track.formats.map((f,i)=><div className="p4-format-row" key={f.name}><span className="p4-format-no">0{i+1}</span><div><h3>{f.name}</h3><p>{f.description}</p></div><span className="p4-format-time">{f.duration}</span><span className="p4-format-price">{f.price||"Request quote"}</span></div>)}</div><div className="p4-format-footer"><DownloadLink track={track}/><Enquire track={track}/></div></div></section>}
function Questions({track}:{track:Track}){return <section className="p4-shell p4-block p4-faq"><div><Eyebrow>{track.audience==="individual"?"Education, not advice":"Good to know"}</Eyebrow><h2>{track.audience==="individual"?"What our sessions are, and aren’t.":"Questions before you book?"}</h2><Link href="/about" className="p4-link">About RupeeValcore <ArrowUpRight size={17}/></Link></div><div className="p4-outcomes">{track.questions.map(q=><details key={q.q}><summary><strong>{q.q}</strong><span className="p4-plus">+</span></summary><p>{q.a}</p></details>)}</div></section>}
export default function ProgrammePage({track}:{track:Track}){
 const serviceUrl = "https://www.rupeevalcore.in" + track.route;
 const serviceSchema = {"@context":"https://schema.org","@type":"Service","@id":serviceUrl+"#service","name":track.headline,"description":track.description,"serviceType":"Financial education and training","url":serviceUrl,"provider":{"@id":"https://www.rupeevalcore.in/#organization"},"areaServed":[{"@type":"City","name":"Chennai"},{"@type":"AdministrativeArea","name":"Tamil Nadu"}],"audience":{"@type":"Audience","audienceType":track.audienceDetail},"availableChannel":{"@type":"ServiceChannel","serviceUrl":serviceUrl}};
 return <div className={"p4-page p4-programme p4-"+track.key}>
   <section className="p4-program-hero"><div className="p4-shell">
      <Breadcrumbs className="p4-breadcrumb" items={[{name:"Home",href:"/"},{name:track.category==="ai"?"AI education":"Programmes",href:track.category==="ai"?"/ai":"/programmes"},{name:track.label,href:track.route}]}/>
      <div className="p4-program-hero-grid">
      <div className="p4-program-heading"><Eyebrow>{track.category==="ai"?"AI education":"Financial education"} / {track.label}</Eyebrow><h1>{track.headline}</h1><p>{track.description}</p><div className="p4-actions"><Enquire track={track}/><DownloadLink track={track}/></div></div><ProgrammeVisual track={track}/>
      </div>
      <div className="p4-facts"><span>{track.audienceDetail}</span>{track.proof.map(p=><span key={p}>{p}</span>)}</div>
   </div></section>
   {track.key==="finance-corporate" && <Formats track={track}/>}
   {track.key==="finance-individual" && <Questions track={track}/>}
   <LearningContent track={track}/>
   <Engagements trackKey={track.key} compact/>
   {track.key==="finance-colleges" && <WorkshopPhotoGallery/>}
   {track.key!=="finance-corporate" && <Formats track={track}/>}
   {track.key!=="finance-individual" && <Questions track={track}/>}
   {track.key==="finance-corporate" && <CorporateAgenda/>}
   {track.key==="finance-schools" && <TeachingMethod school/>}
   <SampleActivities trackKey={track.key}/>
   <MarketingJourney track={track}/>
   <BottomCTA track={track} title={track.audience==="individual"?"Let’s talk about what you want to learn.":"Let's build the right programme for your learners."}/>
   {track.category==="finance" && <section className="p4-shell p4-block"><Link className="p4-link" href="/financial-literacy">Compare financial literacy training programmes in Chennai <ArrowUpRight size={17}/></Link></section>}
   {track.category==="finance" && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(serviceSchema)}}/>}
   <div className="p4-shell p4-disclaimer">{EDUCATION_SHORT} No guaranteed returns. <Link href="/terms">Terms of service <ArrowRight size={14}/></Link></div>
 </div>;
}

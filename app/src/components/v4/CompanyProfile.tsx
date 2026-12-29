import Link from "next/link";
import { ArrowUpRight, BookOpen, ChevronDown, GraduationCap, UsersRound } from "lucide-react";
import { Eyebrow } from "./Shared";
import styles from "./CompanyProfile.module.css";

const engagements = [
  {
    key: "finance-corporate", type: "Workplace", icon: UsersRound,
    status: "Completed", title: "Genexlyf",
    detail: "A three-hour financial wellbeing session delivered to employees at Genexlyf, a Chennai-based technology company.",
    facts: ["Employee audience", "3-hour session"],
    context: "RupeeValcore reports a completed three-hour employee financial wellbeing session. No measured outcomes are claimed.",
    route: "/corporate-financial-wellness",
  },
  {
    key: "finance-colleges", type: "College", icon: GraduationCap,
    status: "Completed", title: "Nazareth College of Arts and Science",
    detail: "A financial literacy session delivered to students at Nazareth College of Arts and Science, Avadi, Chennai.",
    facts: ["College students", "Campus session"],
    context: "RupeeValcore reports a completed financial literacy session for college students. No participant count or measured outcome is claimed.",
    route: "/colleges",
  },
  {
    key: "finance-schools", type: "School", icon: BookOpen,
    status: "Ongoing", title: "Chettinad Sarvalokaa International School",
    detail: "An ongoing year-long financial literacy programme for Grades 3–12 at Chettinad Sarvalokaa International School, Chennai.",
    facts: ["Grades 3–12", "Year-long programme"],
    context: "The programme is ongoing, with age-appropriate financial literacy for Grades 3–12. Delivery is not presented as complete; no measured outcome is claimed.",
    route: "/schools",
  },
] as const;

export const companyProfileOrder = ["finance-corporate", "finance-colleges", "finance-schools", "finance-individual"] as const;

function CaseDetails({ engagement }: { engagement: typeof engagements[number] }) {
  return <details className={styles.caseDetails}>
    <summary className={styles.caseSummary}><span>Programme details<span className="sr-only">: {engagement.title}</span></span><ChevronDown size={20} aria-hidden="true"/></summary>
    <div className={styles.caseBody}>
      <p><strong>{engagement.status} · {engagement.type}</strong></p>
      <p>{engagement.context}</p>
    </div>
  </details>;
}

function EngagementCard({ engagement }: { engagement: typeof engagements[number] }) {
  const Icon = engagement.icon;
  return <article className={styles.engagement}>
    <div className={styles.cardTop}><span className={styles.audience}><Icon size={20} aria-hidden="true"/>{engagement.type}</span><span className={styles.status}>{engagement.status}</span></div>
    <h3>{engagement.title}</h3>
    <p>{engagement.detail}</p>
    <dl className={styles.facts}>{engagement.facts.map(fact=><div key={fact}><dt className="sr-only">Engagement detail</dt><dd>{fact}</dd></div>)}</dl>
    <CaseDetails engagement={engagement}/>
    <Link href={engagement.route} className="p4-link">Explore the programme <ArrowUpRight size={16} aria-hidden="true"/></Link>
  </article>;
}
export function Engagements({ compact = false, trackKey }: { compact?: boolean; trackKey?: string }) {
  const shown = trackKey ? engagements.filter(e=>e.key===trackKey) : engagements;
  if (!shown.length) return null;
  return <section className="p4-shell p4-block" id={trackKey ? "programme-experience" : "track-record"} aria-label="Selected programme experience">
    <Eyebrow>Programme experience</Eyebrow>
    <div className="p4-section-head"><h2>{trackKey ? "Learning programmes in practice." : "Practical education, delivered."}</h2><p>Selected examples of our completed and ongoing engagements across workplaces, colleges and schools.</p></div>
    {!trackKey && <div className={styles.metric}>
      <div><strong>450+</strong><span>students trained*</span></div>
      <p>Our company-reported training reach as of 9 October 2026. This historical figure does not include projected future cohorts.</p>
    </div>}
    <div className={styles.engagementGrid}>{shown.map(e=><EngagementCard key={e.key} engagement={e}/>)}</div>
    <p className={styles.note}>*Company-reported figures as of 9 October 2026. Institution names included with permission confirmed by RupeeValcore; additional references and photos are shared only where permission is available. No learning outcome or result is guaranteed.</p>
    {compact && <Link className="p4-link" href="/our-work">View our programme experience <ArrowUpRight size={17} aria-hidden="true"/></Link>}
  </section>;
}

/** Homepage-specific evidence hierarchy. Other programme pages retain their existing cards. */
export function HomepageProof() {
  const [workplace, college, school] = engagements;
  const ordered = [school, college, workplace] as const;
  return <section className={styles.homeProof} id="track-record" aria-labelledby="home-proof-title">
    <div className="p4-shell">
      <div className={styles.proofHead}>
        <div>
          <Eyebrow>Our work · Programme experience</Eyebrow>
          <h2 id="home-proof-title">Real programmes.<br/>Real learning.</h2>
        </div>
        <p>Selected examples of our school, college and workplace engagements. Each programme is adapted to its learners and institution.</p>
      </div>
      <div className={styles.proofGrid}>
        {ordered.map(engagement => {
          const Icon = engagement.icon;
          const featured = engagement.key === "finance-schools";
          return <article key={engagement.key} className={featured ? styles.proofFeatured : styles.proofCard}>
            <div className={styles.proofMeta}>
              <span className={styles.proofIcon}><Icon size={21} aria-hidden="true"/></span>
              <span className={styles.proofType}>{engagement.type}</span>
              <span className={styles.proofStatus} data-status={engagement.status.toLowerCase()}>{engagement.status}</span>
            </div>
            <h3>{engagement.title}</h3>
            <p>{engagement.detail}</p>
            <ul className={styles.proofFacts}>
              {engagement.facts.map(fact => <li key={fact}>{fact}</li>)}
            </ul>
            <CaseDetails engagement={engagement}/>
            <Link href={engagement.route} className={styles.proofLink}>
              {featured ? "School programmes" : engagement.key === "finance-corporate" ? "Workplace programmes" : "College programmes"}
              <ArrowUpRight size={18} aria-hidden="true"/>
            </Link>
          </article>;
        })}
      </div>
      <aside className={styles.proofUpcoming} id="what-is-next" aria-labelledby="upcoming-title">
        <div className={styles.nextIntroduction}>
          <span className={styles.upcomingLabel}>What&apos;s next for RupeeValcore</span>
          <h3 id="upcoming-title">The next chapter: more confident money decisions.</h3>
          <p>What could the next learning experience look like for your institution?</p>
        </div>
        <div className={styles.nextProgramme}>
          <span className={styles.nextBadge}><GraduationCap size={17} aria-hidden="true"/> Upcoming · Not yet delivered</span>
          <h4>KVELL Deemed to be University</h4>
          <p>Upcoming financial literacy programme. Delivery has not yet started; schedule and scope remain subject to written confirmation.</p>
        </div>
        <Link href="/programmes" className={styles.nextLink}>Explore what we can bring to your institution <ArrowUpRight size={18} aria-hidden="true"/></Link>
      </aside>
      <div className={styles.proofFoot}>
        <div>
          <p><strong>450+ students trained*</strong> · Company-reported reach as of 9 October 2026.</p>
          <p>*Company-reported figures as of 9 October 2026; future cohorts are not included. Institution names are included with permission confirmed by RupeeValcore. Individual learning outcomes are not guaranteed.</p>
        </div>
        <Link href="/our-work" className="p4-button">See our programme experience <ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
    </div>
  </section>;
}

const learningPath = ["Earn","Manage","Protect","Save","Invest","Plan","Grow","Preserve"];
const schoolPath = ["Earn","Spend","Save","Share","Grow"];
export function TeachingMethod({ school = false }: { school?: boolean }) {
  return <section className="p4-shell p4-block" aria-label="Our teaching methodology">
    <Eyebrow>{school ? "School Money Compass" : "How we teach"}</Eyebrow>
    <div className="p4-section-head"><h2>{school ? "A simple compass for lifelong learning." : "From everyday examples to financial concepts."}</h2><p>{school ? "Age-appropriate money habits using Indian examples, activities and discussions." : "Start with a familiar example, introduce the concept in simple language, then practise through activities, discussion and questions."}</p></div>
    <ol className={styles.learningPath} style={{"--steps":school ? 5 : 8} as React.CSSProperties}>
      {(school ? schoolPath : learningPath).map((step,i)=><li key={step}><span>{String(i+1).padStart(2,"0")}</span><strong>{step}</strong></li>)}
    </ol>
    <p className={styles.note}>{school ? "For younger learners, the emphasis is on basic habits. Investment-related ideas are introduced only as age-appropriate awareness." : "The learning path is adapted by audience. Examples are illustrative and do not constitute financial product recommendations or personalised advice."}</p>
  </section>;
}
const process = [
  ["Introductory discussion","Understand your audience, goals, approximate participant numbers and timetable."],
  ["Programme design","Agree suitable topics, learning objectives and delivery format."],
  ["Written proposal","Share the scope, duration, fees and logistics for your review."],
  ["Confirmation","Agree the schedule and necessary institutional permissions."],
  ["Delivery","Deliver the educational session, activities and open Q&A."],
  ["Review","Discuss feedback and next steps where included in the agreed scope."],
] as const;

export function EngagementProcess() {
  return <section className="p4-shell p4-block" id="engagement-process" aria-label="What happens after an enquiry">
    <Eyebrow>Clear scope, agreed in writing</Eyebrow>
    <div className="p4-section-head"><h2>From first enquiry to delivery.</h2><p>We customise the programme to your group, duration and objectives. You receive a written proposal before confirming the engagement.</p></div>
    <ol className={styles.process}>{process.map(([title,detail],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol>
    <p className={styles.note}>Fees are customised by audience size, duration, number of batches and logistics. No product selling or commission-based relationship.</p>
  </section>;
}

const workshop = [
  ["0:00–0:20","Opening money check-in","Everyday questions and learning goals"],
  ["0:20–0:55","Salary, budgeting and cash flow","Illustrative payslip and monthly budget"],
  ["0:55–1:30","Saving, unexpected expenses and debt","Discuss EMIs and repayment trade-offs"],
  ["1:30–2:10","Protection and investment basics","Understand concepts, risks and common misconceptions"],
  ["2:10–2:40","Tax terminology and digital safety","General awareness and scam signals"],
  ["2:40–3:00","Learning checklist and Q&A","Reflect on key concepts and general questions"],
] as const;

export function PlannedCollegeFormat() {
  return <section className="p4-shell p4-block" aria-label="Proposed intensive college format">
    <Eyebrow>Upcoming programme · not yet delivered</Eyebrow>
    <div className="p4-section-head"><h2>KVELL Deemed to be University</h2><p>Upcoming intensive financial literacy programme. Its schedule and scope are subject to written confirmation.</p></div>
    <div className={styles.metric}><div><strong>30 hours</strong><span>proposed per student</span></div><p>Illustrative planned format: 10 three-hour sessions, approximately 300 students across five proposed batches. These are planning figures, not completed learner counts or confirmed outcomes.</p></div>
    <Link href="/colleges" className="p4-link">Explore college learning formats <ArrowUpRight size={17} aria-hidden="true"/></Link>
  </section>;
}

export function CorporateAgenda() {
 return <section className="p4-shell p4-block" aria-label="Illustrative corporate workshop">
   <Eyebrow>Illustrative format · 3 hours</Eyebrow>
   <div className="p4-section-head"><h2>A workshop designed around real life.</h2><p>Example agenda for HR and L&amp;D teams; topics and timing are customised to the agreed scope.</p></div>
   <ol className={styles.agenda}>{workshop.map(([time,title,detail])=><li key={time}><span>{time}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol>
   <p className={styles.note}>Illustrative agenda only. Activities teach concepts; they do not require disclosure of personal account, portfolio or salary details.</p>
 </section>;
}

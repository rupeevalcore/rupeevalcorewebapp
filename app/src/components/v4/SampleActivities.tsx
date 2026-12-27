import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./Shared";
import styles from "./SampleActivities.module.css";

const examples = [
  {
    key: "finance-schools", audience: "Schools · Grades 3–5", time: "8 min",
    title: "Spend, save or wait?",
    scenario: "A learner has ₹100. A notebook costs ₹40, bus fare costs ₹20, and a toy costs ₹30.",
    question: "After the notebook and bus fare, how much remains? If the learner buys the toy as well, how much remains?",
    answer: "₹100 − ₹40 − ₹20 = ₹40. Buying the toy would leave ₹10.",
    discussion: "Which expenses are necessary in this example? Which might be postponed?",
    route: "/schools",
  },
  {
    key: "finance-colleges", audience: "College students", time: "8 min",
    title: "Read a first payslip.",
    scenario: "A fictional monthly payslip shows gross pay of ₹25,000 and deductions of ₹2,000.",
    question: "What is take-home pay? If essentials cost ₹13,000, how much is left?",
    answer: "Take-home pay is ₹23,000. After essentials, ₹10,000 remains.",
    discussion: "Why is take-home pay more useful than gross pay when discussing a budget?",
    route: "/colleges",
  },
  {
    key: "finance-corporate", audience: "Workplaces", time: "5 min",
    title: "Pause before you pay.",
    scenario: "Someone receives an unsolicited message claiming to be a payment provider and requesting an OTP to prevent an account block.",
    question: "What is the warning sign, and what should they do?",
    answer: "The request for a confidential OTP is a warning sign. Do not share the code; independently contact the provider using a trusted official channel.",
    discussion: "How can colleagues identify and verify suspicious requests without clicking links in those messages?",
    route: "/corporate-financial-wellness",
  },
  {
    key: "finance-individual", audience: "Individuals & families", time: "8 min",
    title: "Plan for irregular expenses.",
    scenario: "A fictional household has ₹30,000 for monthly spending, with ₹18,000 in essential costs and ₹6,000 in planned expenses.",
    question: "How much is unallocated? What happens if there's a further ₹2,000 essential expense?",
    answer: "₹6,000 is unallocated. The unexpected expense reduces the remainder to ₹4,000.",
    discussion: "How do irregular expenses change a simple hypothetical monthly budget?",
    route: "/individual-learning",
  },
  {
    key: "ai-schools", audience: "AI literacy · Schools & colleges", time: "5 min",
    title: "Check before you trust.",
    scenario: "An AI-generated response gives two different dates for the same public event.",
    question: "What should you do before sharing the answer?",
    answer: "Compare the statements using an authoritative, independent source and identify which date can be verified. Do not enter personal information to do so.",
    discussion: "Why is an AI answer not a substitute for evidence?",
    route: "/ai",
  },
];

function ActivityCard({ activity }: { activity: typeof examples[number] }) {
  return <article id={"sample-"+activity.key} className={styles.card}>
    <div className={styles.meta}><span>{activity.audience}</span><span>{activity.time}</span></div>
    <h3>{activity.title}</h3>
    <p>{activity.scenario}</p>
    <p className={styles.question}>{activity.question}</p>
    <details className={styles.answer}>
      <summary>Reveal the answer <span aria-hidden="true">+</span></summary>
      <p>{activity.answer}</p>
    </details>
    <p className={styles.discussion}><strong>Discuss:</strong> {activity.discussion}</p>
    <Link href={activity.route} className="p4-link">Explore the programme <ArrowUpRight size={16} aria-hidden="true"/></Link>
  </article>;
}

export function SamplePreview() {
  return <section className="p4-shell p4-block" aria-labelledby="sample-preview">
    <Eyebrow>Inside a RupeeValcore session</Eyebrow>
    <div className="p4-section-head">
      <h2 id="sample-preview">Practical learning,<br/>not another lecture.</h2>
      <p>Try an activity using everyday scenarios. See how we turn money questions into discussion, examples and practical skills.</p>
    </div>
    <div className={styles.preview}>
      <div><span className={styles.kicker}>A sample classroom question · Grades 3–5</span><h3>Spend, save or wait?</h3><p>A learner has ₹100, buys a ₹40 notebook and needs ₹20 for bus fare. How much is left?</p><details className={styles.answer}><summary>Reveal the answer <span aria-hidden="true">+</span></summary><p>₹40 remains. Discuss which expenses are necessary and which might be postponed.</p></details></div>
      <div className={styles.previewAction}><strong>Five learning scenarios. No sign-up required.</strong><p>Explore a sample for schools, colleges, workplaces, families or AI literacy.</p><Link href="/sample-lessons" className="p4-button">Try a sample lesson <ArrowUpRight size={17} aria-hidden="true"/></Link></div>
    </div>
  </section>;
}

export default function SampleActivities({ trackKey }: { trackKey?: string }) {
  const shown = trackKey ? examples.filter(x => x.key === (trackKey === "ai-colleges" ? "ai-schools" : trackKey)) : examples;
  return <section className="p4-shell p4-block" aria-label="Illustrative learning activities">
    <Eyebrow>Try a learning activity</Eyebrow>
    <div className="p4-section-head"><h2>{trackKey ? "See how learning works." : "A classroom moment, in your hands."}</h2><p>Original learning exercises with fictional examples. Explore the question before revealing the answer.</p></div>
    <div className={styles.grid}>{shown.map(activity => <ActivityCard key={activity.key} activity={activity}/>)}</div>
    {!trackKey && <article className={styles.tamil} lang="ta"><p className={styles.kicker}>தமிழில் ஒரு பாடம் · பள்ளி மாணவர்கள்</p><h3>செலவா, சேமிப்பா, காத்திருக்கலாமா?</h3><p>உங்களிடம் ₹100 இருக்கிறது. ஒரு நோட்டுப் புத்தகம் ₹40, பேருந்துக் கட்டணம் ₹20. ஒரு பொம்மை ₹30. நோட்டுப் புத்தகமும் பேருந்துக் கட்டணமும் செலுத்திய பின் எவ்வளவு மீதம் இருக்கும்? பொம்மையையும் வாங்கினால் எவ்வளவு மீதம் இருக்கும்?</p><details className={styles.answer}><summary>பதில் <span aria-hidden="true">+</span></summary><p>₹40; பின்னர் ₹10. இதில் எந்தச் செலவு அவசியமானது? எந்தச் செலவைக் கொஞ்சம் தள்ளிப் போடலாம்?</p></details></article>}
    <p className={styles.disclaimer}>Illustrative educational examples only. These are not personalised financial or investment recommendations. No personal information is required to try them.</p>
  </section>;
}

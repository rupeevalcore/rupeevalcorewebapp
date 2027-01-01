import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, Eyebrow, BottomCTA } from "@/components/v4/Shared";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { serializeJsonLd } from "@/lib/json-ld";

const title = "Financial Literacy Training in Chennai | RupeeValcore";
const description = "Compare financial literacy training programmes for schools, colleges and employees in Chennai. See our beginner-friendly curriculum, activities, formats and programme selection checklist.";
const url = "https://www.rupeevalcore.in/financial-literacy";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "RupeeValcore", locale: "en_IN", type: "website", images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "RupeeValcore financial education" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/social-share.jpg"] },
};

const topics = [
  ["Money & budgeting", "Needs and wants, income, spending, savings and budgeting exercises."],
  ["Banking & digital money", "Bank accounts, UPI, digital payments and fraud awareness."],
  ["Credit & debt", "Borrowing, EMIs, credit scores and the cost of debt."],
  ["Risk & protection", "Insurance concepts and recognising financial risks."],
  ["Investing foundations", "Risk and return, diversification, mutual funds and market basics."],
  ["Future planning", "Goals, tax awareness and retirement concepts."],
];
const audiences = [
  { title: "School principals and coordinators", detail: "Grades 3–12: start with needs, saving and spending, then progressively introduce banking, digital safety and responsible borrowing. Choose a short class, half-day session or recurring programme.", path: "/schools", label: "Financial literacy programmes for schools" },
  { title: "College HODs and placement teams", detail: "All departments: practise a first-salary budget, understand payslips, credit, taxes, insurance and investing foundations. Choose an orientation, seminar, placement bootcamp or multi-session programme.", path: "/colleges", label: "Financial literacy workshops for college students" },
  { title: "HR and learning & development teams", detail: "Employees: use realistic salary, EMI and emergency-expense scenarios. Discuss protection, money management, fraud prevention and long-term planning. Choose a lunch-and-learn, workshop or quarterly series.", path: "/corporate-financial-wellness", label: "Employee financial wellness workshops" },
  { title: "Individuals and families", detail: "Build confidence in everyday financial decisions with general education and illustrative examples. No personal financial plan or product recommendations.", path: "/individual-learning", label: "Beginner personal finance education" },
];
const checklist = [
  ["Audience fit", "Ask whether the material is appropriate for non-finance learners and whether the trainer can explain it in the language they understand."],
  ["Practical learning", "Request a sample activity, such as a first-salary budget or a fraud-awareness scenario, rather than only a list of financial terms."],
  ["Education boundaries", "Check that the programme does not sell investments or insurance, make personal recommendations or promise returns."],
  ["Evidence and learning review", "Look for genuine programme experience and a clear way to review learning. Do not confuse attendance with proven learning gains."],
  ["Written scope", "Before booking, confirm the agenda, audience, batch size, trainer availability, dates, fees and travel arrangements."],
];
export default function Page() {
  return <div className="p4-page">
    <div className="p4-shell p4-block pb-0"><Breadcrumbs className="p4-breadcrumb" items={[{name:"Home",href:"/"},{name:"Financial literacy training",href:"/financial-literacy"}]}/></div>
    <PageIntro label="Financial education · Chennai" title="Financial literacy training in Chennai for everyday life." desc="RupeeValcore is a Chennai-based financial education provider for schools, colleges, workplaces and individuals. Our beginner-to-intermediate programmes use everyday Indian examples, activities and discussions in English or Tamil. No financial background is required."/>
    <section className="p4-shell p4-block">
      <Eyebrow>For decision makers</Eyebrow><div className="p4-section-head"><h2>Which financial literacy programme fits your learners?</h2><p>Choose the audience first, then agree the learning objectives, practical activities and delivery format.</p></div>
      <div className="p4-learning-layout p4-learning-finance-corporate">{audiences.map((a,i)=><article key={a.path}><span className="p4-learning-no">0{i+1}</span><div><h3>{a.title}</h3><p>{a.detail}</p><Link className="p4-link" href={a.path}>{a.label} →</Link></div></article>)}</div>
    </section>
    <section className="p4-shell p4-block">
      <Eyebrow>Curriculum</Eyebrow><h2>What do financial literacy workshops cover?</h2>
      <div className="p4-outcomes">{topics.map(([t,d],i)=><details key={t} open={i===0}><summary><span>0{i+1}</span><strong>{t}</strong><span className="p4-plus">+</span></summary><p>{d}</p></details>)}</div>
      <p className="mt-6">For example, Ram receives ₹25,000 gross salary and has ₹2,000 in deductions. His take-home pay is ₹23,000. Learners practise allocating that amount to essential expenses, savings and other spending, and discuss what happens when an unexpected expense occurs. The numbers are fictional and are not a personal financial plan.</p>
      <Link className="p4-link mt-4" href="/sample-lessons">Explore free sample activities →</Link>
    </section>
    <section className="p4-shell p4-block">
      <Eyebrow>Choosing a training provider</Eyebrow><div className="p4-section-head"><h2>How to choose the best financial literacy programme for your institution</h2><p>The best fit depends on your learners and goals, not a universal ranking. Use these five questions when comparing a financial literacy institute or training provider in Chennai.</p></div>
      <div className="p4-learning-layout p4-learning-finance-corporate">{checklist.map(([t,d],i)=><article key={t}><span className="p4-learning-no">0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div>
      <Link className="p4-link mt-6" href="/our-work">Review our completed and ongoing programme experience →</Link>
    </section>
    <section className="p4-shell p4-block p4-discovery-card">
      <Eyebrow>Availability &amp; fees</Eyebrow><h2>Plan a workshop in Chennai or nearby areas.</h2>
      <p>Institutions in Chennai, Avadi and Tiruvallur can enquire about in-person or online delivery. Dates, travel, batch size, language and fees are agreed in a tailored written proposal. Training fees are for education only; we do not sell financial products or provide personalised investment advice.</p>
      <Link className="p4-button" href="/contact">Request a programme proposal →</Link>
    </section>
    <BottomCTA title="Tell us about your learners." desc="Share your audience, preferred dates and learning goals to discuss a suitable programme."/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd({"@context":"https://schema.org","@type":"WebPage","@id":url+"#webpage","url":url,"name":title,"description":description,"about":{"@id":"https://www.rupeevalcore.in/#organization"},"inLanguage":"en-IN","mainEntity":{"@type":"ItemList","itemListElement":audiences.map((a,i)=>({"@type":"ListItem","position":i+1,"name":a.label,"url":"https://www.rupeevalcore.in"+a.path}))}})}}/>
  </div>;
}

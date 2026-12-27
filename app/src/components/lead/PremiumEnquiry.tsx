"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Copy, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { EDUCATION_SHORT } from "@/lib/education-disclosure";
import { BROCHURES, hasDedicatedAIForm } from "@/lib/brochures";
import { EMAIL } from "@/lib/utils";

export type Audience = "school" | "college" | "corporate" | "individual";
type Interest = "financial-literacy" | "ai";
const labels: Record<Audience, string> = { school: "School", college: "College", corporate: "Company", individual: "Individual" };

export default function PremiumEnquiry({ initialAudience, initialInterest, compact = false }: { initialAudience?: Audience; initialInterest?: Interest; compact?: boolean }) {
  const [audience, setAudience] = useState<Audience | "">(initialAudience || "");
  const [interest, setInterest] = useState<Interest>(initialInterest || "financial-literacy");
  const [organization, setOrganization] = useState("");
  const [participants, setParticipants] = useState("");
  const [group, setGroup] = useState("");
  const [city, setCity] = useState("");
  const [format, setFormat] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [designation, setDesignation] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const [available,setAvailable]=useState<boolean|null>(null);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = window.setTimeout(() => controller.abort(), 8000);
    fetch("/api/enquiry", { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() : { available: false })
      .then(data => { if (active) setAvailable(data.available === true); })
      .catch(() => { if (active) setAvailable(false); })
      .finally(() => window.clearTimeout(timer));
    return () => { active = false; window.clearTimeout(timer); controller.abort(); };
  }, []);
  const id = useRef("");
  const heading = useRef<HTMLHeadingElement>(null);

  const go = (next: number) => { setStep(next); setError(""); requestAnimationFrame(() => heading.current?.focus()); };
  const pick = (value: Audience) => {
    setAudience(value); setError("");
    if (!["school", "college"].includes(value)) setInterest("financial-literacy");
    if (value !== audience) { setGroup(""); setOrganization(""); setParticipants(""); }
  };
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError("");
    if (available !== true) return;
    if (step === 1) {
      if (!audience) { setError("Please select who the programme is for."); return; }
      trackEvent("lead_form_started", { program: audience });
      go(2); return;
    }
    if (!email.trim() && !phone.trim()) { setError("Enter an email address or phone number."); return; }
    if (!consent) { setError("Please confirm that we may contact you about this enquiry."); return; }
    if (busy) return; setBusy(true);
    try {
      if (!id.current) id.current = crypto.randomUUID();
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ audience, interest, organization, participants, group, city, format, timeline, name, email, phone, designation, message, consent, website_url: websiteUrl, reference: id.current }) });
      if (response.status === 503) setAvailable(false);
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || "We couldn’t submit your enquiry. Please try again.");
      setReference(data.reference); trackEvent("lead_form_submitted", { program: audience, interest }); go(3);
    } catch (e) { setError(e instanceof Error ? e.message : "Please try again."); }
    finally { setBusy(false); }
  };
  const brochure = audience && (interest === "ai" && (audience === "school" || audience === "college") ? BROCHURES[audience === "school" ? "ai-schools" : "ai-colleges"] : BROCHURES[({ school:"finance-schools", college:"finance-colleges", corporate:"finance-corporate", individual:"finance-individual" } as const)[audience]]);
  const aiNeedsDirectContact = interest === "ai" && (audience === "school" || audience === "college") &&
    !hasDedicatedAIForm(audience === "school" ? "ai-schools" : "ai-colleges");
  const fallback = brochure ? (aiNeedsDirectContact ? {
    href: "mailto:" + EMAIL + "?subject=" + encodeURIComponent("AI education enquiry – " + labels[audience as Audience]),
    label: "Email us about AI education",
    newTab: false,
  } : { href: brochure.formUrl, label: "Use our existing enquiry form", newTab: true }) : null;
  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      setCopyMessage("Reference copied.");
    } catch {
      setCopyMessage("Select the reference to copy it manually.");
    }
  };
  if (step === 3) return <div className="rv-enquiry p43-success">
    <div className="p43-success-status"><CheckCircle2 size={31} aria-hidden="true"/><span>Enquiry received</span></div>
    <h2 ref={heading} tabIndex={-1}>Thank you for getting in touch.</h2>
    <p className="p43-success-copy">We’ve received your requirements. Our team will contact you using the details provided.</p>
    {reference && <div className="p43-reference"><div><span>Your enquiry reference</span><code>{reference}</code></div><button type="button" className="p43-copy" onClick={copyReference} aria-label="Copy enquiry reference">{copied ? <Check size={16} aria-hidden="true"/> : <Copy size={16} aria-hidden="true"/>}<span>{copied ? "Copied" : "Copy"}</span></button></div>}
    <p role="status" className="p43-copy-feedback">{copyMessage}</p>
    {brochure && <a className="rv-button p43-brochure" href={brochure.pdfPath} target="_blank" rel="noopener noreferrer">View programme brochure <ArrowRight size={18}/></a>}
    <p className="p43-success-note">{EDUCATION_SHORT}</p>
  </div>;
  return (
    <div className={"rv-enquiry " + (compact ? "rv-enquiry-compact" : "")}>
      <div className="rv-kicker">{available === false ? "ALTERNATIVE ENQUIRY FORM" : <>STEP {step} OF 2 · {step === 1 ? "YOUR REQUIREMENTS" : "YOUR CONTACT DETAILS"}</>}</div>
      {available !== false && <div className="rv-form-progress" aria-hidden="true"><span style={{width: step === 1 ? "50%" : "100%"}}/></div>}
      <h2 ref={heading} tabIndex={-1} className="rv-enquiry-title">{available === false || step === 1 ? "Find the right programme." : "Let’s get in touch."}</h2>
      <p className="rv-enquiry-intro">{available === false ? "Choose your audience and programme to see the available contact method." : step === 1 ? "Select your audience and add any programme details you already know." : "Share one way to reach you so we can discuss the programme."}</p>
      {available === null && <div className="p44-form-notice" role="status">Checking the online enquiry service…</div>}
      {available === false && <div className="p44-form-notice" role="status">Our website enquiry service is temporarily unavailable. We cannot confirm an enquiry here. Please use the alternative contact method below.</div>}
      <form onSubmit={submit} onInvalidCapture={event=>{if(event.target instanceof HTMLElement)event.target.closest("details")?.setAttribute("open","")}} className="rv-form">
        {step === 1 || available === false ? <>
          <fieldset><legend>I am enquiring for… *</legend><div className="rv-audience-picks">
            {(Object.keys(labels) as Audience[]).map(a => <label className="rv-audience-option" key={a}><input type="radio" name="audience" value={a} checked={audience === a} onChange={() => pick(a)}/>{labels[a]}</label>)}
          </div></fieldset>
          <label>Programme interest<select name="interest" value={interest} onChange={e=>setInterest(e.target.value as Interest)}><option value="financial-literacy">Financial literacy</option>{["school","college"].includes(audience) && <option value="ai">AI education</option>}</select></label>
          {available === true && audience && audience !== "individual" && <label>Institution or company name *<input name="organization" required maxLength={180} value={organization} onChange={e=>setOrganization(e.target.value)} autoComplete="organization"/></label>}
          {available === true && <details className="p41-optional-details"><summary>Add programme details <span>Optional</span></summary><div className="p41-optional-inner">
          {audience && audience !== "individual" && <div className="rv-form-grid">
              <label>{audience === "school" ? "Grades" : audience === "college" ? "Department / year" : "Employee group"} (optional)<input name="group" maxLength={100} value={group} onChange={e=>setGroup(e.target.value)}/></label>
              <label>Participants (optional)<input name="participants" type="number" inputMode="numeric" min={1} max={100000} value={participants} onChange={e=>setParticipants(e.target.value)}/></label>
            </div>}
          <div className="rv-form-grid"><label>City (optional)<input name="city" maxLength={100} value={city} onChange={e=>setCity(e.target.value)} autoComplete="address-level2"/></label><label>Delivery mode (optional)<select name="format" value={format} onChange={e=>setFormat(e.target.value)}><option value="">Not decided</option><option>In person</option><option>Online</option><option>Hybrid</option></select></label></div>
          <label>Preferred timeline (optional)<select name="timeline" value={timeline} onChange={e=>setTimeline(e.target.value)}><option value="">Flexible</option><option>Within a month</option><option>1–3 months</option><option>Later</option></select></label>
          </div></details>}
        </> : <>
          <label>Full name *<input name="name" required minLength={2} maxLength={100} value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label>
          <div className="rv-form-grid"><label>Email<input name="email" type="email" inputMode="email" spellCheck={false} value={email} maxLength={254} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><label>Mobile / WhatsApp<input name="phone" type="tel" inputMode="tel" value={phone} maxLength={25} onChange={e=>setPhone(e.target.value)} autoComplete="tel"/></label></div>
          <p className="rv-form-note">Please provide at least one contact method.</p>
          <details className="p41-optional-details"><summary>Add extra information <span>Optional</span></summary><div className="p41-optional-inner">
          {audience !== "individual" && <label>Designation (optional)<input name="designation" maxLength={100} value={designation} onChange={e=>setDesignation(e.target.value)} autoComplete="organization-title"/></label>}
          <label>Additional requirements (optional)<textarea name="message" rows={3} maxLength={1500} value={message} onChange={e=>setMessage(e.target.value)}/></label>
          </div></details>
          <label className="rv-consent"><input name="consent" type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>I agree to be contacted about this enquiry and have read the <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</span></label>
          <div style={{position:"absolute",left:"-10000px"}} aria-hidden="true"><label>Website<input name="website_url" tabIndex={-1} autoComplete="off" value={websiteUrl} onChange={e=>setWebsiteUrl(e.target.value)}/></label></div>
        </>}
        {error && available !== false && <div role="alert" className="rv-form-error">{error}{step === 2 && fallback && <p className="mt-2">Alternative: <a href={fallback.href} target={fallback.newTab ? "_blank" : undefined} rel={fallback.newTab ? "noopener noreferrer" : undefined}>{fallback.label}</a>.</p>}</div>}
        <div className="rv-form-actions">
          {available === false ? (fallback ? <a className="rv-button" href={fallback.href} target={fallback.newTab ? "_blank" : undefined} rel={fallback.newTab ? "noopener noreferrer" : undefined}>{fallback.label} <ArrowRight size={18}/>{fallback.newTab && <span className="sr-only"> (opens in a new tab)</span>}</a> : <p className="rv-form-note">Select an audience to continue.</p>) : <>
            {step === 2 && <button type="button" onClick={()=>go(1)} className="rv-back"><ArrowLeft size={16}/> Back</button>}
            <button className="rv-button" type="submit" disabled={busy || available !== true}>{busy ? "Submitting…" : available === null ? "Checking service…" : step === 1 ? "Continue" : "Send enquiry"} <ArrowRight size={18}/></button>
          </>}
        </div>
        <p className="rv-form-note text-center">{available === false ? (fallback?.newTab ? "The alternative enquiry form opens in a new tab. " : fallback ? "This opens your email app; you decide whether to send the message. " : "") : "No login required. Details are used to respond to your enquiry. Please do not enter bank account numbers, passwords, OTPs or student contact details. "}Education only; no product sales or investment advice.</p>
      </form>
    </div>
  );
}

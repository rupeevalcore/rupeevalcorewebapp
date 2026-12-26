"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LifeStageId } from "@/lib/financial-knowledge/types";
import { ASSESSMENT_STAGE_LABELS, type AssessmentRole } from "@/lib/assessment-registration";

export default function AssessmentRegistration({stage,onBack,onBegin}:{
  stage:LifeStageId;onBack:()=>void;onBegin:(ticket:string)=>void;
}){
  const [availability,setAvailability]=useState<boolean|null>(null);
  const [availabilityCheck,setAvailabilityCheck]=useState(0);
  const [role,setRole]=useState<AssessmentRole|"">(stage==="school"?"guardian":"");
  const [name,setName]=useState(""),[email,setEmail]=useState(""),[phone,setPhone]=useState("");
  const [adultConfirmed,setAdultConfirmed]=useState(false),[consent,setConsent]=useState(false);
  const [contactConsent,setContactConsent]=useState(false),[honeypot,setHoneypot]=useState("");
  const [busy,setBusy]=useState(false),[error,setError]=useState("");
  const reference=useRef(""),heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    heading.current?.focus();
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),7000);
    let active=true;
    fetch("/api/assessment",{cache:"no-store",signal:controller.signal})
      .then(async response=>response.ok?(await response.json()).available===true:false)
      .then(value=>{if(active)setAvailability(value);})
      .catch(()=>{if(active)setAvailability(false);})
      .finally(()=>clearTimeout(timer));
    return()=>{active=false;clearTimeout(timer);controller.abort();};
  },[availabilityCheck]);
  const resetReference=()=>{reference.current="";setError("");};
  const submit=async(event:React.FormEvent<HTMLFormElement>)=>{
    event.preventDefault();setError("");
    if(busy||availability!==true)return;
    if(!role||!adultConfirmed||!consent){setError("Confirm your adult registration and consent to storage before starting.");return;}
    if(name.trim().length<2||(!email.trim()&&!phone.trim())){setError("Enter your own name and one contact method.");return;}
    if(honeypot){setError("We could not verify registration. Please try again.");return;}
    setBusy(true);
    try{
      if(!reference.current)reference.current=crypto.randomUUID();
      const response=await fetch("/api/assessment",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({stage,respondentRole:role,adultConfirmed,name: name.trim(),email:email.trim(),phone:phone.trim(),consent,contactConsent,reference:reference.current,website_url:honeypot}),
        signal:AbortSignal.timeout(20000)});
      const data=await response.json();
      if(!response.ok||data.success!==true||data.reference!==reference.current||typeof data.sessionTicket!=="string"||!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(data.sessionTicket)){
        if(response.status===503)setAvailability(false);
        setError(typeof data.error==="string"?data.error:"We could not confirm that your contact details were saved. Please retry using the same details.");
        return;
      }
      // The session ticket contains no contact details or registration reference.
      setName("");setEmail("");setPhone("");onBegin(data.sessionTicket);
    }catch{setError("We could not confirm that your contact details were saved. Please retry using the same details.");}
    finally{setBusy(false);}
  };
  return <div className="rv-enquiry max-w-3xl mx-auto">
    <div className="rv-kicker">Step 2 of 2 · Assessment registration</div>
    <h2 ref={heading} tabIndex={-1} className="rv-enquiry-title">Before you begin.</h2>
    <p className="rv-enquiry-intro">Learning stage: <strong>{ASSESSMENT_STAGE_LABELS[stage]}</strong>. Registration is required to begin this free assessment. Please provide your name and one contact method.</p>
    {stage==="school"?<p className="p44-form-notice">School students: ask an adult parent or guardian to register using their own name and contact details. Do not enter a child’s details.</p>:<p className="rv-form-note">If you are under 18, ask a parent or guardian to register using their own details. Do not enter your personal information.</p>}
    {availability===null&&<p role="status" className="p44-form-notice">Checking whether registration is available…</p>}
    {availability===false&&<div role="status" className="p44-form-notice"><p>Registration is temporarily unavailable. Please try again before starting the assessment, or use our <a href="/contact">contact page</a> for help.</p><button type="button" className="rv-back py-3" onClick={()=>{setAvailability(null);setAvailabilityCheck(i=>i+1);setError("");}}>Retry registration</button></div>}
    {availability===true&&<form className="rv-form" onSubmit={submit}>
      <fieldset><legend>Who is registering? *</legend><div className="rv-audience-picks">
       {stage!=="school"&&<label className="rv-audience-option"><input name="respondentRole" type="radio" value="adult" required checked={role==="adult"} onChange={()=>{setRole("adult");resetReference();}} disabled={busy}/> Adult learner (18+)</label>}
       <label className="rv-audience-option"><input name="respondentRole" type="radio" value="guardian" required checked={role==="guardian"} onChange={()=>{setRole("guardian");resetReference();}} disabled={busy}/> Parent / guardian (18+)</label>
      </div></fieldset>
      <label className="rv-consent"><input type="checkbox" required checked={adultConfirmed} disabled={busy} onChange={e=>{setAdultConfirmed(e.target.checked);resetReference();}}/><span>I am 18 or older and will provide only my own name and contact information, not a child’s details.</span></label>
      {adultConfirmed&&role&&<>
        <label>Your full name *<input name="name" autoComplete="name" required minLength={2} maxLength={100} value={name} disabled={busy} onChange={e=>{setName(e.target.value);resetReference();}}/></label>
        <div className="rv-form-grid"><label>Your email<input name="email" type="email" autoComplete="email" maxLength={254} value={email} disabled={busy} onChange={e=>{setEmail(e.target.value);resetReference();}}/></label>
        <label>Your mobile number<input name="phone" type="tel" autoComplete="tel" maxLength={25} value={phone} disabled={busy} onChange={e=>{setPhone(e.target.value);resetReference();}}/></label></div>
        <p className="rv-form-note">One contact method is enough. Your answers, results and financial information are not sent to RupeeValcore.</p>
        <label className="rv-consent"><input name="consent" type="checkbox" required checked={consent} disabled={busy} onChange={e=>{setConsent(e.target.checked);resetReference();}}/><span>I agree to RupeeValcore storing my contact details and learning stage for assessment registration, as described in the <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</span></label>
        <label className="rv-consent"><input name="contactConsent" type="checkbox" checked={contactConsent} disabled={busy} onChange={e=>{setContactConsent(e.target.checked);resetReference();}}/><span>Optional: contact me about this assessment and related learning programmes. Not required to register.</span></label>
        <div style={{position:"absolute",left:"-10000px"}} aria-hidden="true"><label>Website<input name="website_url" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e=>setHoneypot(e.target.value)}/></label></div>
        <button className="rv-button" type="submit" disabled={busy}>{busy?"Saving registration…":"Save details & begin assessment"} <ArrowRight size={18} aria-hidden="true"/></button>
      </>}
    </form>}
    {error&&<div role="alert" className="rv-form-error">{error}</div>}
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mt-6 pt-4 border-t" style={{borderColor:"var(--p4-line)"}}>
      <button type="button" className="rv-back py-3" disabled={busy} onClick={onBack}><ArrowLeft size={18} aria-hidden="true"/> Change stage</button>
    </div>
    <p className="rv-form-note">Registration is required. Marketing consent is optional, and no quiz answers or scores are uploaded.</p>
  </div>;
}

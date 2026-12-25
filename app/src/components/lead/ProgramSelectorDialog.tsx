"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { AnalyticsEvent } from "@/lib/lead-routing";
import { trackEvent } from "@/lib/analytics";
import PremiumEnquiry, { type Audience } from "./PremiumEnquiry";
import { BROCHURES } from "@/lib/brochures";

const paths: Record<string, Audience> = { "/schools":"school", "/colleges":"college", "/corporate-financial-wellness":"corporate", "/individual-learning":"individual", "/ai/schools":"school", "/ai/colleges":"college" };
export default function ProgramSelectorDialog() {
  const [open,setOpen]=useState(false);
  const [initial,setInitial]=useState<Audience|undefined>();
  const [interest,setInterest]=useState<"ai"|"financial-literacy">("financial-literacy");
  const [pdf,setPdf]=useState<string|undefined>();
  const pathname=usePathname();
  useEffect(()=>{
    const handler=(event:MouseEvent)=>{
      if(!(event.target instanceof Element))return;
      const analytics=event.target.closest<HTMLElement>("[data-analytics-event]")?.dataset.analyticsEvent as AnalyticsEvent|undefined;
      if(analytics)trackEvent(analytics);
      const trigger=event.target.closest<HTMLElement>("[data-program-selector]");
      if(!trigger)return;
      event.preventDefault();
      const provided=trigger.dataset.audience;
      const audience=provided&&["school","college","corporate","individual"].includes(provided)?provided as Audience:paths[pathname];
      const chosen=Object.values(BROCHURES).find(b=>b.pdfPath===trigger.dataset.pdfUrl);
      setInitial(audience || (chosen ? paths[chosen.pageRoute]:undefined));
      setInterest(pathname.startsWith("/ai")||chosen?.key.startsWith("ai-")?"ai":"financial-literacy");
      setPdf(chosen?.pdfPath);
      trackEvent("program_selector_opened");trackEvent("contact_modal_opened");
      setOpen(true);
    };
    document.addEventListener("click",handler);return()=>document.removeEventListener("click",handler);
  },[pathname]);
  return <Dialog.Root open={open} onOpenChange={value=>{setOpen(value);if(!value)trackEvent("program_selector_closed");}}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[9998] bg-black/70"/>
      <Dialog.Content className="p41-enquiry-dialog">
        <div className="p41-enquiry-dialog-header flex items-center justify-between px-5 pt-4">
          <Dialog.Title className="text-lg font-semibold text-[var(--rv-ink)]">Programme enquiry</Dialog.Title>
          <Dialog.Close className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--rv-panel)]" aria-label="Close enquiry"><X size={20}/></Dialog.Close>
        </div>
        <Dialog.Description className="sr-only">Please select your programme and provide your contact details.</Dialog.Description>
        {pdf && <p className="px-5 pt-2 text-sm text-[var(--rv-copy)]"><a className="rv-text-link" href={pdf} target="_blank" rel="noopener noreferrer">Preview the requested brochure</a></p>}
        {open && <PremiumEnquiry initialAudience={initial} initialInterest={interest}/>}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

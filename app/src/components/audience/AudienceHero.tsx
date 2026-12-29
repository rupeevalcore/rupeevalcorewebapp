import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

export type AudienceHeroConfig = {
  themeColor: "emerald" | "sapphire" | "cyan" | "orange" | "purple" | "accent";
  badge: string; title: string; subtitle: string; primaryCta: string; secondaryCta: string; iconPath: string;
  photoPosition?: "top left" | "top right" | "bottom left" | "bottom right";
  formUrl?: string; analyticsEvent?: string;
};
const photos: Record<string,string> = { emerald:"gallery-workshop-01.webp",sapphire:"gallery-workshop-05.webp",cyan:"gallery-workshop-03.webp",orange:"gallery-workshop-02.webp",purple:"gallery-workshop-05.webp",accent:"gallery-workshop-02.webp" };
export default function AudienceHero({config}: {config:AudienceHeroConfig}) {
  const {themeColor,badge,title,subtitle,primaryCta,secondaryCta,formUrl,analyticsEvent}=config;
  const audience=themeColor==="emerald"?"school":themeColor==="sapphire"?"college":themeColor==="cyan"?"corporate":themeColor==="orange"?"individual":undefined;
  return <section className="rv-premium"><div className="rv-home-container rv-audience-hero">
    <div><p className="rv-kicker">{badge}</p><h1 className="rv-section-title">{title}</h1><p className="rv-hero-copy">{subtitle}</p><div className="rv-actions">
      {formUrl ? <a href={formUrl} data-program-selector="true" data-audience={audience} data-analytics-event={analyticsEvent} className="rv-button">{primaryCta}<ArrowRight size={18}/></a> : <button type="button" data-program-selector="true" data-audience={audience} data-analytics-event={analyticsEvent} className="rv-button">{primaryCta}<ArrowRight size={18}/></button>}
      <a href={getWhatsAppUrl(badge)} target="_blank" rel="noopener noreferrer" className="rv-button rv-secondary"><MessageSquare size={17}/>{secondaryCta}</a>
    </div></div>
    <div className="rv-photo-frame"><Image quality={85} src={"/images/workshops/"+photos[themeColor]} alt="RupeeValcore institutional workshop" width={1200} height={800} priority sizes="(max-width:760px) 100vw, 42vw" className="rv-hero-photo"/><div className="rv-photo-caption">RupeeValcore · Practical education</div></div>
  </div></section>;
}

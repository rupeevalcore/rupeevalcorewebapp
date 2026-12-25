interface PageHeroProps {
  title: string;
  description: string;
  badge?: string;
  themeColor?: "emerald" | "sapphire" | "cyan" | "orange" | "purple" | "accent";
}

export default function PageHero({title, description, badge}:PageHeroProps) {
  return <section className="rv-premium"><div className="rv-home-container rv-page-hero">
    {badge && <p className="rv-kicker">{badge}</p>}
    <h1 className="rv-section-title">{title}</h1>
    <p className="rv-hero-copy">{description}</p>
  </div></section>;
}

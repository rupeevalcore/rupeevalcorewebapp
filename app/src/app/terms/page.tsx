import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/v4/Shared";
import { EDUCATION_FULL } from "@/lib/education-disclosure";
export const metadata: Metadata = { title:"Terms of Service & Educational Disclaimer | RupeeValcore",description:"Educational scope and terms of RupeeValcore programmes.",robots:{index:false,follow:false},alternates:{canonical:"https://www.rupeevalcore.in/terms"} };
export default function TermsPage() {
 return <div className="p4-page"><PageIntro label="Legal · Updated 26 December 2026" title="Terms of service & educational disclaimer." desc="Our purpose is teaching financial literacy and AI awareness. These terms explain the limits of our services."/><section className="p4-shell p4-block p44-legal">
 <article><h2>1. Acceptance of terms</h2><p>By using this website, you agree to these terms regarding the website and educational programmes.</p></article>
 <article><h2>2. Educational purpose only</h2><p>{EDUCATION_FULL}</p><p>We do not operate as an investment adviser, research analyst, securities broker, portfolio manager or financial product distributor. Our trainers do not review individual portfolios, assess investment suitability or accept money to invest on a learner&apos;s behalf.</p></article>
 <article><h2>3. No regulatory approval or return claims</h2><p>Any NISM examination qualification identifies the individual&#39;s educational credential. It does not represent registration with or endorsement by SEBI, IRDAI or another regulator. No financial outcome or return is promised or assured.</p></article>
 <article><h2>4. Learning materials and examples</h2><p>Illustrative figures, scenarios and calculators are for understanding concepts, not actual current securities recommendations, price targets or forecasts. Examples are hypothetical unless a dated historical source is clearly identified. We do not supply live trading signals. Financial and tax rules change; verify information with official sources and qualified professionals before making decisions.</p><p>Official investor education: <a href="https://investor.sebi.gov.in/" target="_blank" rel="noopener noreferrer">SEBI Investor website</a>.</p></article>
 <article><h2>5. Enquiries and programme bookings</h2><p>Enquiry submission or brochure access does not create an advisory or investment relationship. Workshops, proposals, schedules and training fees are subject to mutual agreement and availability.</p><p>Any payment schedule, cancellation, rescheduling and refund arrangements are to be confirmed in the written programme proposal or booking agreement before a paid engagement is accepted. These terms do not limit applicable statutory rights.</p></article>
 <article><h2>6. Intellectual property</h2><p>Website branding and original teaching materials belong to RupeeValcore unless otherwise stated.</p></article>
 <article><h2>7. Privacy and questions</h2><p>See our <Link href="/privacy">Privacy Policy</Link> or <Link href="/contact">contact us</Link> with questions about our programmes.</p></article>
 </section></div>
}

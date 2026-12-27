import { ArrowUpRight, Star } from "lucide-react";
import { Eyebrow } from "./Shared";

// Public Google Maps listing checked 27 December 2026.
// This is a dated snapshot, not a live feed. Short excerpts retain original wording.
export const googleReviewsUrl = "https://www.google.com/maps/place/Rupeevalcore/@13.1241507,80.1359023,17z/data=!4m8!3m7!1s0x4799ed2aae26afaf:0x92980110a36387e8!8m2!3d13.1241507!4d80.1359023!9m1!1b1!16s%2Fg%2F11n52mybmv";
const selected = [
  { name: "Gokul U", excerpt: "very informative and insightful", detail: "Found the finance session valuable for understanding money management and financial decisions." },
  { name: "aditya raja", excerpt: "very casual and fun", detail: "Enjoyed interactive sessions that made professional terminology feel accessible." },
  { name: "MichaelVasanth selvam", excerpt: "with realtime examples", detail: "Appreciated the trainer's practical examples and approachable explanations during a one-to-one session." },
  { name: "raman pattabi", excerpt: "explained complex topic in easy way", detail: "Found the individual finance session useful and easy to follow." },
  { name: "Jay Leo", excerpt: "really helpful for beginners", detail: "Highlighted how helpful the session was for someone starting out." },
];

export function GoogleReviewBadge() {
  return <a className="p45-rating-badge" href="#google-reviews">
    <Star className="p45-star" fill="currentColor" size={16} aria-hidden="true" />
    <span className="p45-badge-copy"><strong>4.7/5</strong><span>Rated on Google</span></span><span className="p45-badge-action">Read reviews <ArrowUpRight size={15} aria-hidden="true"/></span>
  </a>;
}

export default function GoogleReviews() {
  return <section id="google-reviews" className="p4-shell p4-block p45-reviews" aria-labelledby="google-reviews-title">
    <Eyebrow>Google reviews · Learner feedback</Eyebrow>
    <div className="p4-section-head p45-review-heading">
      <h2 id="google-reviews-title">Trusted by learners.<br/>Read their experiences.</h2>
      <a className="p45-rating-summary" href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
        <div><strong>4.7<span>/5</span></strong><Star className="p45-star" fill="currentColor" size={26} aria-hidden="true"/></div>
        <span>Rated on Google · Read reviews <ArrowUpRight size={15} aria-hidden="true"/></span>
        <small>Rating checked 27 Dec 2026</small>
      </a>
    </div>
    <ul className="p45-review-grid">
      {selected.map(review => <li key={review.name} className="p45-review-card">
        <div className="p45-review-stars" role="img" aria-label="5 out of 5 stars">{[1,2,3,4,5].map(i => <Star key={i} className="p45-star" fill="currentColor" size={15} aria-hidden="true"/>)}</div>
        <blockquote><p>“{review.excerpt}”</p></blockquote>
        <p className="p45-review-summary">{review.detail}</p>
        <div className="p45-review-by"><strong>{review.name}</strong><span>Google reviewer</span></div>
      </li>)}
    </ul>
    <div className="p45-review-foot"><p>Five selected review excerpts with brief summaries. Individual experiences may vary.</p><a className="p4-link" href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">Read all Google reviews <ArrowUpRight size={17} aria-hidden="true"/></a></div>
  </section>;
}

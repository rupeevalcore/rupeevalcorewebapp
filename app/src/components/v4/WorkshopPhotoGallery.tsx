import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./Shared";
import styles from "./WorkshopPhotoGallery.module.css";

export const collegeWorkshopPhotos = [
  {
    src: "/images/workshops/college-workshop-audience.webp",
    alt: "Trainer standing on stage with a microphone as college students view a financial literacy presentation",
    label: "Financial literacy in action",
    detail: "A real campus learning session.",
  },
  {
    src: "/images/workshops/college-workshop-side.webp",
    alt: "Side view of seated college students and a RupeeValcore trainer presenting on stage",
    label: "Learning in the classroom",
    detail: "An authentic side-angle view of the session.",
  },
  {
    src: "/images/workshops/college-workshop-auditorium.webp",
    alt: "Rear view of a college auditorium with students seated on both sides and the trainer presenting on stage",
    label: "A campus workshop",
    detail: "A wide-angle view of the learning environment.",
  },
] as const;

export default function WorkshopPhotoGallery({ showProgrammeLink = false }: { showProgrammeLink?: boolean }) {
  return (
    <section className="p4-shell p4-block" id="workshop-photos" aria-labelledby="workshop-photos-title">
      <Eyebrow>From the classroom</Eyebrow>
      <div className="p4-section-head">
        <h2 id="workshop-photos-title">Real moments from our work.</h2>
        <p>Photographs from a delivered college financial literacy session, showing our trainer and the actual learning environment.</p>
      </div>
      <div className={styles.gallery}>
        {collegeWorkshopPhotos.map((photo) => (
          <figure className={styles.photo} key={photo.src}>
            <div className={styles.imageWrap}>
              <Image src={photo.src} alt={photo.alt} fill loading="lazy"
                sizes="(max-width:760px) calc(100vw - 36px), (max-width:1050px) 32vw, 405px"
                quality={85}/>
            </div>
            <figcaption><strong>{photo.label}</strong><span>{photo.detail}</span></figcaption>
          </figure>
        ))}
      </div>
      <p className={styles.note}>Authentic workshop photography, retouched only for lighting, colour and clarity.</p>
      {showProgrammeLink && <Link href="/colleges" className="p4-link">Explore our college programmes <ArrowUpRight size={17} aria-hidden="true"/></Link>}
    </section>
  );
}

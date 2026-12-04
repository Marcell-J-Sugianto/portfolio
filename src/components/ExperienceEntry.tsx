import Image from "next/image";

import IconButton from "@/components/IconButton";
import styles from "@/styles/ExperienceEntry.module.css";

type ExperienceEntryProps = {
  date: string;
  title: string;
  organisation: string;
  description: string;
  image?: { src: string; alt: string };
  url?: string;
};

export default function ExperienceEntry({
  date,
  title,
  organisation,
  description,
  image,
  url,
}: ExperienceEntryProps) {
  return (
    <article className={styles.entry}>
      <div className={styles.heading}>
        <div>
          <p className={styles.date}>{date}</p>
          <h3>{title}</h3>
          <p className={styles.organisation}>{organisation}</p>
        </div>
        {url && <div className={styles.action}><IconButton href={url} maskSrc="/globe.svg" label={`More about ${title}`} /></div>}
      </div>
      <p className={styles.description}>{description}</p>
      {image && (
        <div className={styles.media}>
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
      )}
      {!image && <div className={styles.separator} aria-hidden="true" />}
    </article>
  );
}

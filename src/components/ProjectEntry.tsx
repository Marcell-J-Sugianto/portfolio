import Image from "next/image";

import IconButton from "@/components/IconButton";
import styles from "@/styles/ProjectEntry.module.css";

type ProjectEntryProps = {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  tags?: string[];
  liveSiteUrl?: string;
  githubRepoUrl?: string;
};

export default function ProjectEntry({
  title,
  description,
  image,
  tags,
  liveSiteUrl,
  githubRepoUrl,
}: ProjectEntryProps) {
  return (
    <article className={styles.entry}>
      <div className={styles.copy}>
        <h3>{title}</h3>
        <p className={styles.description}>{description}</p>
        {tags && tags.length > 0 && (
          <ul className={styles.tags} role="list" aria-label="Project tags">
            {tags.map((tag, index) => (
              <li key={`${tag}-${index}`}>{tag}</li>
            ))}
          </ul>
        )}
        {(liveSiteUrl || githubRepoUrl) && (
          <div className={styles.actions}>
            {liveSiteUrl && <IconButton href={liveSiteUrl} maskSrc="/globe.svg" label="Live site" showLabel />}
            {githubRepoUrl && <IconButton href={githubRepoUrl} maskSrc="/github.svg" label="GitHub repository" showLabel />}
          </div>
        )}
      </div>
      <div className={styles.media}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />
      </div>
    </article>
  );
}

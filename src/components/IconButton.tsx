import styles from "@/styles/IconButton.module.css";

type IconButtonProps = {
  href: string;
  maskSrc: string;
  label: string;
  showLabel?: boolean;
};

export default function IconButton({
  href,
  maskSrc,
  label,
  showLabel = false,
}: IconButtonProps) {
  return (
    <a className={styles.link} href={href} aria-label={showLabel ? undefined : label}>
      <span className={styles.circle} aria-hidden="true">
        <span className={styles.icon} style={{ maskImage: `url("${maskSrc}")` }} />
      </span>
      {showLabel && <span className={styles.label}>{label}</span>}
    </a>
  );
}

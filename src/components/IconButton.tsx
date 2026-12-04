import { useEffect, useRef } from "react";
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
  const labelRef = useRef<HTMLSpanElement>(null);
  const boldRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const normal = labelRef.current;
    const bold = boldRef.current;
    if (!normal || !bold) return;
    let active = true;
    const updateScale = () => {
      if (!active) return;
      const scale = new DOMMatrixReadOnly(getComputedStyle(bold).transform).a;
      const width = bold.getBoundingClientRect().width / scale;
      if (width) normal.style.setProperty("--bold-scale", String(normal.getBoundingClientRect().width / width));
    };
    const observer = new ResizeObserver(updateScale);
    observer.observe(normal);
    observer.observe(bold);
    document.fonts.ready.then(updateScale);
    document.fonts.addEventListener("loadingdone", updateScale);
    updateScale();
    return () => {
      active = false;
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", updateScale);
    };
  }, [label, showLabel]);

  return (
    <a className={styles.link} href={href} target={href.startsWith("#") ? undefined : "_blank"} rel={href.startsWith("#") ? undefined : "noopener noreferrer"} aria-label={showLabel ? undefined : label}>
      <span className={styles.circle} aria-hidden="true">
        <span className={styles.icon} style={{ maskImage: `url("${maskSrc}")` }} />
      </span>
      {showLabel && <span ref={labelRef} className={styles.label}>{label}<span className={styles.boldReveal} aria-hidden="true"><span ref={boldRef} className={styles.bold}>{label}</span></span></span>}
    </a>
  );
}

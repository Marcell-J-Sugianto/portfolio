import { useEffect, useRef, useState } from "react";
import ViewportTooltip from "@/components/ViewportTooltip";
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
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function showTooltip() {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setDismissed(false);
    setHovered(true);
  }

  function hideTooltip() {
    hideTimer.current = setTimeout(() => setHovered(false), 120);
  }

  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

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
    <a ref={linkRef} className={styles.link} href={href} target={href.startsWith("#") ? undefined : "_blank"} rel={href.startsWith("#") ? undefined : "noopener noreferrer"} aria-label={showLabel ? undefined : label}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") showTooltip(); }}
      onPointerLeave={hideTooltip}
      onFocus={(event) => { setFocused(event.currentTarget.matches(":focus-visible")); setDismissed(false); }}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => { if (event.key === "Escape") setDismissed(true); }}>
      <span className={styles.circle} aria-hidden="true">
        <span className={styles.icon} style={{ maskImage: `url("${maskSrc}")` }} />
      </span>
      {showLabel && <span ref={labelRef} className={styles.label}>{label}<span className={styles.boldReveal} aria-hidden="true"><span ref={boldRef} className={styles.bold}>{label}</span></span></span>}
      {!showLabel && <ViewportTooltip anchorRef={linkRef} label={label} visible={!dismissed && (hovered || focused)} onPointerEnter={showTooltip} onPointerLeave={hideTooltip} />}
    </a>
  );
}

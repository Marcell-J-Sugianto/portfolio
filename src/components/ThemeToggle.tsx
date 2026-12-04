import { useEffect, useRef, useState } from "react";
import ViewportTooltip from "@/components/ViewportTooltip";
import styles from "@/styles/ThemeToggle.module.css";
import { useTheme } from "@/theme/ThemeContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const tooltip = isDark ? "Switch to light mode" : "Switch to dark mode";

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

  return (
    <button
      ref={buttonRef}
      className={styles.button}
      type="button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") showTooltip(); }}
      onPointerLeave={hideTooltip}
      onFocus={(event) => { setFocused(event.currentTarget.matches(":focus-visible")); setDismissed(false); }}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => { if (event.key === "Escape") setDismissed(true); }}
    >
      <span className={styles.baseLayer} aria-hidden="true">
        <span className={styles.circle}>
          <span className={styles.icon} style={{ maskImage: `url("/icons/${isDark ? "light-mode" : "dark-mode"}.svg")` }} />
        </span>
      </span>
      <span className={styles.lightLayer} aria-hidden="true">
        <span className={styles.circle}>
          <span className={styles.icon} style={{ maskImage: `url("/icons/${isDark ? "light-mode" : "dark-mode"}.svg")` }} />
        </span>
      </span>
      <ViewportTooltip anchorRef={buttonRef} label={tooltip} visible={!dismissed && (hovered || focused)} onPointerEnter={showTooltip} onPointerLeave={hideTooltip} />
    </button>
  );
}

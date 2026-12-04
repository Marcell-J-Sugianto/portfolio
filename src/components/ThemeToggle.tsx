import styles from "@/styles/ThemeToggle.module.css";
import { useTheme } from "@/theme/ThemeContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      className={styles.button}
      type="button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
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
    </button>
  );
}

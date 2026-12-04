import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const themeKey = "portfolio-theme";
let sessionTheme: Theme | undefined;

function getTheme(): Theme {
  if (sessionTheme) return sessionTheme;
  try {
    return window.localStorage.getItem(themeKey) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeKey, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(themeKey, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function setTheme(theme: Theme) {
  try {
    window.localStorage.setItem(themeKey, theme);
    sessionTheme = undefined;
  } catch {
    // The switch still works for this visit when storage is unavailable.
    sessionTheme = theme;
  }
  window.dispatchEvent(new Event(themeKey));
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => "light" as const);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div data-theme={theme}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }

  return context;
}

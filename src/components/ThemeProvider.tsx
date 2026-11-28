"use client";

import { createContext, useContext, useCallback, ReactNode, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

// Module-level store for theme state
let themeStore: Theme = "light";
let initialized = false;
const themeListeners = new Set<() => void>();

function initTheme() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  const stored = localStorage.getItem("theme") as Theme | null;
  themeStore = stored ?? (
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );
  document.documentElement.setAttribute("data-theme", themeStore);
}

function subscribeToTheme(callback: () => void) {
  // Initialize on first subscribe (client-side only)
  initTheme();
  themeListeners.add(callback);
  return () => { themeListeners.delete(callback); };
}

function getThemeSnapshot(): Theme {
  return themeStore;
}

function getThemeServerSnapshot(): Theme {
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getThemeServerSnapshot);

  const toggleTheme = useCallback(() => {
    const next: Theme = themeStore === "light" ? "dark" : "light";
    themeStore = next;
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
    themeListeners.forEach((l) => l());
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

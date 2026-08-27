"use client";

import { createContext, useEffect, useSyncExternalStore } from "react";
import type { Theme } from "@/types";
import { themeStore } from "./themeStore";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    themeStore.getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme: themeStore.set, toggleTheme: themeStore.toggle }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

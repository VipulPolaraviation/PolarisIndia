import { THEME_STORAGE_KEY } from "@/lib/constants";
import type { Theme } from "@/types";

type Listener = () => void;

const listeners = new Set<Listener>();

function read(): Theme {
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "dark" ? "dark" : "light";
}

/** Theme lives in localStorage; components read it through useSyncExternalStore. */
export const themeStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  },
  getSnapshot: read,
  getServerSnapshot: (): Theme => "light",
  set(theme: Theme) {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    listeners.forEach((listener) => listener());
  },
  toggle() {
    themeStore.set(read() === "light" ? "dark" : "light");
  },
};

import { useSyncExternalStore } from "react";
import { syncThemeColor } from "./native";

export const THEME_IDS = ["lighthouse", "boys", "girls", "football", "greece", "cyprus", "uk", "spain"] as const;

export type ThemeId = (typeof THEME_IDS)[number];

const KEY = "faros.theme.v1";

function readTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(KEY);
    return THEME_IDS.includes(stored as ThemeId) ? (stored as ThemeId) : "lighthouse";
  } catch {
    return "lighthouse";
  }
}

let theme: ThemeId = readTheme();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function getTheme(): ThemeId {
  return theme;
}

export function setTheme(next: ThemeId) {
  theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* private mode */
  }
  if (typeof document !== "undefined") document.documentElement.dataset.theme = next;
  syncThemeColor();
  emit();
}

export function useTheme(): { theme: ThemeId; setTheme: (next: ThemeId) => void } {
  const current = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => theme,
    () => "lighthouse" as ThemeId,
  );
  return { theme: current, setTheme };
}

if (typeof document !== "undefined") document.documentElement.dataset.theme = theme;

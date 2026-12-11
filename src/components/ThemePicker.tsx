import { useEffect, useRef, useState } from "react";
import type { Copy } from "../lib/i18n";
import { useI18n } from "../lib/i18n";
import { THEME_IDS, useTheme, type ThemeId } from "../lib/theme";

const swatches: Record<ThemeId, [string, string, string]> = {
  lighthouse: ["#0e7c6b", "#efb325", "#f3efe4"],
  boys: ["#1d4ed8", "#38bdf8", "#dbeafe"],
  girls: ["#db2777", "#f9a8d4", "#fdf2f8"],
  football: ["#15803d", "#f8fafc", "#bbf7d0"],
  greece: ["#0c5cb8", "#ffffff", "#dbeafe"],
  cyprus: ["#c47b2b", "#3f6b32", "#f7f1e4"],
  uk: ["#1d2b6b", "#c8102e", "#f4f1ea"],
  spain: ["#c60b1e", "#f1bf00", "#fff6e0"],
};

function themeName(id: ThemeId, copy: Copy): string {
  const names: Record<ThemeId, string> = {
    lighthouse: copy.themeLighthouse,
    boys: copy.themeBoys,
    girls: copy.themeGirls,
    football: copy.themeFootball,
    greece: copy.themeGreece,
    cyprus: copy.themeCyprus,
    uk: copy.themeUk,
    spain: copy.themeSpain,
  };
  return names[id];
}

function Swatch({ id }: { id: ThemeId }) {
  return (
    <span className="swatch" aria-hidden="true">
      {swatches[id].map((color) => (
        <i key={color} style={{ background: color }} />
      ))}
    </span>
  );
}

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={open ? "theme-picker open" : "theme-picker"} ref={root}>
      <button
        type="button"
        className="theme-current"
        aria-expanded={open}
        aria-label={t.themeLabel}
        title={themeName(theme, t)}
        onClick={() => setOpen((value) => !value)}
      >
        <Swatch id={theme} />
      </button>
      {open && (
        <div className="theme-pop" role="group" aria-label={t.themeLabel}>
          {THEME_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className={theme === id ? "theme-choice on" : "theme-choice"}
              aria-pressed={theme === id}
              onClick={() => {
                setTheme(id);
                setOpen(false);
              }}
            >
              <Swatch id={id} />
              <span>{themeName(id, t)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

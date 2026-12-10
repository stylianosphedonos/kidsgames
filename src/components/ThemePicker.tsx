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

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();

  return (
    <section className="theme-picker">
      <p className="label">{t.themeLabel}</p>
      <div className="theme-row" role="group" aria-label={t.themeLabel}>
        {THEME_IDS.map((id) => (
          <button
            key={id}
            type="button"
            className={theme === id ? "theme-choice on" : "theme-choice"}
            aria-pressed={theme === id}
            ref={(node) => {
              if (node && theme === id) node.scrollIntoView({ inline: "nearest", block: "nearest" });
            }}
            onClick={() => setTheme(id)}
          >
            <span className="swatch" aria-hidden="true">
              {swatches[id].map((color) => (
                <i key={color} style={{ background: color }} />
              ))}
            </span>
            {themeName(id, t)}
          </button>
        ))}
      </div>
      <p className="fine">{t.themeNote}</p>
    </section>
  );
}

import { useRef } from "react";
import { useI18n } from "../lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemePicker } from "./ThemePicker";

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#123c38" />
      <ellipse cx="24" cy="31" rx="13.5" ry="11" fill="#fff7ea" />
      <circle cx="15.5" cy="16.5" r="8" fill="#fff7ea" />
      <circle cx="32.5" cy="16.5" r="8" fill="#fff7ea" />
      <circle cx="16.2" cy="17" r="3.4" fill="#10211f" />
      <circle cx="33.2" cy="17" r="3.4" fill="#10211f" />
      <circle cx="17.4" cy="15.7" r="1.25" fill="#fff7ea" />
      <circle cx="34.4" cy="15.7" r="1.25" fill="#fff7ea" />
      <circle cx="15.5" cy="16.5" r="8" fill="none" stroke="#efb325" strokeWidth="1.6" />
      <circle cx="32.5" cy="16.5" r="8" fill="none" stroke="#efb325" strokeWidth="1.6" />
      <path d="M23.3 16.2h1.4" stroke="#efb325" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M18 30.2c2 3.4 10 3.4 12 0" fill="none" stroke="#e15d45" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="13.2" cy="28.2" r="1.5" fill="#efb325" />
      <circle cx="34.8" cy="28.2" r="1.5" fill="#efb325" />
    </svg>
  );
}

export function Brand({ onRegister, onParents }: { onRegister?: () => void; onParents?: () => void }) {
  const { t } = useI18n();
  const presses = useRef<number[]>([]);

  function pressLogo() {
    if (!onRegister) return;
    const now = Date.now();
    const recent = presses.current.filter((time) => now - time < 600);
    recent.push(now);
    presses.current = recent;
    if (recent.length >= 3) {
      presses.current = [];
      onRegister();
    }
  }

  return (
    <div className="brand-row">
      <button type="button" className="brand brand-logo" onClick={pressLogo}>
        <Logo />
        <span className="brand-name">{t.brand}</span>
      </button>
      <div className="top-controls">
        <LanguageSwitch />
        <ThemePicker />
        {onParents && (
          <button type="button" className="ghost slim top-pill" onClick={onParents}>
            {t.parents}
          </button>
        )}
      </div>
    </div>
  );
}

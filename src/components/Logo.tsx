import { useRef } from "react";
import { useI18n } from "../lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemePicker } from "./ThemePicker";

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#123c38" />
      <circle cx="36" cy="11" r="3.5" fill="#efb325" />
      <path d="M17 40V23h14v17H17z" fill="#fff7ea" />
      <path d="M15 23h18l-2.2-6H17.2L15 23z" fill="#fff7ea" />
      <path d="M20.5 17h7L24 11.5 20.5 17z" fill="#10211f" />
      <rect x="22.2" y="18.2" width="3.6" height="3.4" rx="0.4" fill="#ffe08a" />
      <path d="M20 29.5h8v2.4h-8z" fill="#e15d45" />
      <rect x="22.4" y="33.2" width="3.2" height="6.8" rx="1" fill="#123c38" />
      <path d="M31 21.5h8.5M8.5 21.5H17" stroke="#efb325" strokeWidth="2" strokeLinecap="round" />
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

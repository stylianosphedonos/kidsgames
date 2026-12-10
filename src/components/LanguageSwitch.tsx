import { useI18n, type Locale } from "../lib/i18n";

const options: { id: Locale; label: string }[] = [
  { id: "el", label: "ΕΛ" },
  { id: "en", label: "EN" },
];

export function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label={t.languageLabel}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={locale === option.id}
          className={locale === option.id ? "on" : ""}
          onClick={() => setLocale(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

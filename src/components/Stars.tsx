import { fill, useI18n } from "../lib/i18n";

export function Stars({ value, max = 3 }: { value: number; max?: number }) {
  const { t } = useI18n();
  return (
    <span className="stars" aria-label={fill(t.starsOf, { total: value, max })}>
      {Array.from({ length: max }, (_, index) => (
        <span key={index} className={index < value ? "star on" : "star"} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

import type { GradeId } from "../data/types";
import { fill, getLocale, t } from "./i18n";

export function todayKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Nicosia",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function previousKey(key: string): string {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

export function greekDate(date = new Date()): string {
  const locale = getLocale();
  const formatted = new Intl.DateTimeFormat(locale === "el" ? "el-CY" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Europe/Nicosia",
  }).format(date);
  return formatted.charAt(0).toLocaleUpperCase(locale) + formatted.slice(1);
}

export function starWord(count: number): string {
  const copy = t();
  return count === 1 ? copy.oneStar : fill(copy.manyStars, { count });
}

export function streakLabel(count: number): string {
  const copy = t();
  if (count === 0) return copy.noStreak;
  if (count === 1) return copy.oneDay;
  return fill(copy.manyDays, { count });
}

export const STREAK_REWARDS = [
  { days: 1, emoji: "✨" },
  { days: 3, emoji: "🌟" },
  { days: 7, emoji: "🏅" },
  { days: 14, emoji: "🏆" },
  { days: 30, emoji: "🌈" },
] as const;

export function meterStars(got: number, max: number): number {
  if (got <= 0 || max <= 0) return 0;
  const ratio = got / max;
  if (ratio >= 0.85) return 3;
  if (ratio >= 0.45) return 2;
  return 1;
}

export function starThresholds(max: number): { three: number; two: number } {
  if (max <= 0) return { three: 0, two: 0 };
  return {
    three: Math.ceil(max * 0.85 - 1e-9),
    two: Math.ceil(max * 0.45 - 1e-9),
  };
}

export function canon(value: string): string {
  const compact = value
    .trim()
    .toLocaleLowerCase("el")
    .replace(/ς/g, "σ")
    .replace(/\s+/g, "");
  if (!/^[+-]?\d+(?:[.,]\d+)?$/.test(compact)) return compact;
  const numeric = Number(compact.replace(",", "."));
  return Number.isFinite(numeric) ? String(numeric) : compact;
}

export function matchesAnswer(input: string, answers: readonly string[]): boolean {
  const left = canon(input);
  if (!left) return false;
  return answers.some((answer) => canon(answer) === left);
}

export function resultCopy(grade: GradeId, total: number, max: number): { title: string; text: string } {
  const ratio = max === 0 ? 0 : total / max;
  const copy = t();
  if (grade === "a" || grade === "b") {
    if (ratio >= 0.85) return { title: copy.resultYoungHighTitle, text: copy.resultYoungHigh };
    if (ratio >= 0.5) return { title: copy.resultYoungMidTitle, text: copy.resultYoungMid };
    return { title: copy.resultYoungLowTitle, text: copy.resultYoungLow };
  }
  if (ratio >= 0.85) return { title: copy.resultHighTitle, text: copy.resultHigh };
  if (ratio >= 0.5) return { title: copy.resultMidTitle, text: copy.resultMid };
  return { title: copy.resultLowTitle, text: copy.resultLow };
}

export function praise(grade: GradeId, earned: number): string {
  const copy = t();
  if (earned <= 0) return copy.praiseAnswer;
  if (grade === "a" || grade === "b") return earned === 3 ? copy.praiseGreat : copy.praiseYes;
  return earned === 3 ? copy.praiseYesDot : copy.praiseSecond;
}

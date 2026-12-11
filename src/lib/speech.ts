import type { Question } from "../data/types";
import { fill, getLocale, t } from "./i18n";

export function speak(text: string, rate = 0.94) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getLocale() === "en" ? "en-GB" : "el-GR";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeak() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
}

export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function questionSpeech(question: Question): string {
  const parts: string[] = [];
  if ("passage" in question && question.passage) parts.push(question.passage);
  parts.push(question.prompt);
  if (question.kind === "choice" || question.kind === "multi") {
    parts.push(question.options.join(". "));
  }
  if (question.kind === "bonds") parts.push(fill(t().bondsSpeech, { target: question.target }));
  if (question.kind === "order") parts.push(question.parts.join(", "));
  return parts.join(". ");
}

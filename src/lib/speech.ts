import type { Question } from "../data/types";
import { fill, getLocale, t } from "./i18n";

const QUALITY_HINTS: [RegExp, number][] = [
  [/natural|neural/i, 50],
  [/premium/i, 40],
  [/enhanced|βελτιωμένη/i, 30],
  [/online/i, 20],
  [/google/i, 15],
  [/compact/i, -20],
];

function voiceScore(voice: SpeechSynthesisVoice, lang: string): number {
  const voiceLang = voice.lang.replace("_", "-").toLowerCase();
  const wanted = lang.toLowerCase();
  let score = voiceLang === wanted ? 100 : voiceLang.startsWith(wanted.slice(0, 2)) ? 80 : -1000;
  for (const [pattern, bonus] of QUALITY_HINTS) {
    if (pattern.test(voice.name)) score += bonus;
  }
  return score;
}

function bestVoice(lang: string): SpeechSynthesisVoice | undefined {
  let best: SpeechSynthesisVoice | undefined;
  let bestScore = 0;
  for (const voice of window.speechSynthesis.getVoices()) {
    const score = voiceScore(voice, lang);
    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
  }
  return best;
}

export function speak(text: string, rate = 0.94) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getLocale() === "en" ? "en-GB" : "el-GR";
  const voice = bestVoice(utterance.lang);
  if (voice) utterance.voice = voice;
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

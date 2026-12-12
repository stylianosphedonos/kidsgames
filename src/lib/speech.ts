import { Capacitor } from "@capacitor/core";
import { TextToSpeech } from "@capacitor-community/text-to-speech";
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

let voicesWatching = false;
let keepAlive = 0;
let nativeVoice: number | undefined;
let nativeReady = false;

function speechLang(): string {
  return getLocale() === "en" ? "en-GB" : "el-GR";
}

function voiceScore(voiceLang: string, name: string, lang: string): number {
  const normalized = voiceLang.replace("_", "-").toLowerCase();
  const wanted = lang.toLowerCase();
  let score = normalized === wanted ? 100 : normalized.startsWith(wanted.slice(0, 2)) ? 80 : -1000;
  for (const [pattern, bonus] of QUALITY_HINTS) {
    if (pattern.test(name)) score += bonus;
  }
  return score;
}

function bestVoice(lang: string): SpeechSynthesisVoice | undefined {
  let best: SpeechSynthesisVoice | undefined;
  let bestScore = 0;
  for (const voice of window.speechSynthesis.getVoices()) {
    const score = voiceScore(voice.lang, voice.name, lang);
    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
  }
  return best;
}

function isAppleTouch(): boolean {
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}

function clearKeepAlive() {
  if (!keepAlive) return;
  window.clearInterval(keepAlive);
  keepAlive = 0;
}

function armKeepAlive() {
  clearKeepAlive();
  if (!isAppleTouch()) return;
  keepAlive = window.setInterval(() => {
    const synth = window.speechSynthesis;
    if (!synth?.speaking) {
      clearKeepAlive();
      return;
    }
    synth.pause();
    synth.resume();
  }, 10000);
}

function watchVoices() {
  if (voicesWatching || typeof window === "undefined" || !window.speechSynthesis) return;
  voicesWatching = true;
  const synth = window.speechSynthesis;
  synth.addEventListener("voiceschanged", () => {
    synth.getVoices();
  });
  synth.getVoices();
}

async function prepareNativeVoice() {
  const lang = speechLang();
  const { supported } = await TextToSpeech.isLanguageSupported({ lang });
  nativeReady = supported;
  nativeVoice = undefined;
  if (!supported) return;
  const { voices } = await TextToSpeech.getSupportedVoices();
  let best = -1;
  let bestScore = 0;
  voices.forEach((voice, index) => {
    const score = voiceScore(voice.lang, voice.name, lang);
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  });
  if (best >= 0) nativeVoice = best;
}

export async function prepareSpeech() {
  if (Capacitor.isNativePlatform()) {
    try {
      await prepareNativeVoice();
    } catch {
      nativeReady = false;
    }
    return;
  }
  watchVoices();
}

function speakWeb(text: string, rate: number) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const synth = window.speechSynthesis;
  if (isAppleTouch() && (synth.speaking || synth.pending)) synth.pause();
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = speechLang();
  const voice = bestVoice(utterance.lang);
  if (voice) utterance.voice = voice;
  utterance.rate = rate;
  utterance.onend = clearKeepAlive;
  utterance.onerror = clearKeepAlive;
  synth.resume();
  synth.speak(utterance);
  armKeepAlive();
}

async function speakNative(text: string, rate: number) {
  if (!nativeReady) await prepareNativeVoice();
  if (!nativeReady) return;
  await TextToSpeech.stop();
  await TextToSpeech.speak({
    text,
    lang: speechLang(),
    rate,
    pitch: 1,
    volume: 1,
    category: "playback",
    ...(nativeVoice === undefined ? {} : { voice: nativeVoice }),
  });
}

export function speak(text: string, rate = 0.94) {
  const trimmed = text.trim();
  if (!trimmed) return;
  if (Capacitor.isNativePlatform()) {
    void speakNative(trimmed, rate).catch(() => undefined);
    return;
  }
  speakWeb(trimmed, rate);
}

export function stopSpeak() {
  clearKeepAlive();
  if (Capacitor.isNativePlatform()) {
    void TextToSpeech.stop().catch(() => undefined);
    return;
  }
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
}

export function canSpeak(): boolean {
  if (Capacitor.isNativePlatform()) return nativeReady;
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

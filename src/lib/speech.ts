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
let nativeVoices = new Map<string, number | undefined>();
let nativeReady = false;
let speechRun = 0;

const GREEK_LANG = "el-GR";
const WORD = /[\u0370-\u03FF\u1F00-\u1FFF]+|[A-Za-z]+/g;
const GREEK_WORD = /^[\u0370-\u03FF\u1F00-\u1FFF]/;

type Segment = { text: string; lang: string };

function speechLang(): string {
  return getLocale() === "en" ? "en-GB" : GREEK_LANG;
}

function speechSegments(text: string): Segment[] {
  const base = speechLang();
  if (base === GREEK_LANG) return [{ text, lang: base }];
  const segments: Segment[] = [];
  let start = 0;
  let lang = base;
  for (const match of text.matchAll(WORD)) {
    const next = GREEK_WORD.test(match[0]) ? GREEK_LANG : base;
    if (next !== lang && match.index > start) {
      segments.push({ text: text.slice(start, match.index), lang });
      start = match.index;
    }
    lang = next;
  }
  segments.push({ text: text.slice(start), lang });
  return segments.filter((segment) => /[\p{L}\p{N}]/u.test(segment.text));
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

async function nativeVoiceFor(lang: string): Promise<{ supported: boolean; voice?: number }> {
  if (nativeVoices.has(lang)) return { supported: true, voice: nativeVoices.get(lang) };
  const { supported } = await TextToSpeech.isLanguageSupported({ lang });
  if (!supported) return { supported };
  const { voices } = await TextToSpeech.getSupportedVoices();
  let best: number | undefined;
  let bestScore = 0;
  voices.forEach((voice, index) => {
    const score = voiceScore(voice.lang, voice.name, lang);
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  });
  nativeVoices.set(lang, best);
  return { supported, voice: best };
}

async function prepareNativeVoice() {
  nativeVoices = new Map();
  nativeReady = (await nativeVoiceFor(speechLang())).supported;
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
  const segments = speechSegments(text);
  synth.resume();
  segments.forEach((segment, index) => {
    const utterance = new SpeechSynthesisUtterance(segment.text);
    const voice = bestVoice(segment.lang) ?? bestVoice(speechLang());
    utterance.lang = voice?.lang ?? segment.lang;
    if (voice) utterance.voice = voice;
    utterance.rate = rate;
    if (index === segments.length - 1) {
      utterance.onend = clearKeepAlive;
      utterance.onerror = clearKeepAlive;
    }
    synth.speak(utterance);
  });
  armKeepAlive();
}

async function speakNative(text: string, rate: number) {
  const run = ++speechRun;
  if (!nativeReady) await prepareNativeVoice();
  if (!nativeReady) return;
  await TextToSpeech.stop();
  for (const segment of speechSegments(text)) {
    if (run !== speechRun) return;
    let lang = segment.lang;
    let found = await nativeVoiceFor(lang);
    if (!found.supported) {
      lang = speechLang();
      found = await nativeVoiceFor(lang);
    }
    if (run !== speechRun) return;
    await TextToSpeech.speak({
      text: segment.text,
      lang,
      rate,
      pitch: 1,
      volume: 1,
      category: "playback",
      ...(found.voice === undefined ? {} : { voice: found.voice }),
    });
  }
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
  speechRun++;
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

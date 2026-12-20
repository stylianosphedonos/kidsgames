import { useSyncExternalStore } from "react";
import { GRADES, SUBJECTS } from "../data/grades";
import { fill, t, type Locale } from "./i18n";
import { bundledTopics } from "../data/bundled";
import type { EnglishCopy, Grade, GradeId, Question, SavedContent, Topic } from "../data/types";

type Focuses = Partial<Record<GradeId, string>>;

let topics: Topic[] | undefined;
let focuses: Focuses = {};
let focusesEn: Focuses = {};
let savedTopics: Topic[] | undefined;
let savedFocuses: Focuses = {};
let savedFocusesEn: Focuses = {};
let savedKey: string | undefined;
let version = 0;
const listeners = new Set<() => void>();
const PACK_KEY = "faros.pack.v1";

function ensure() {
  if (topics && savedTopics) return;
  topics = bundledTopics;
  savedTopics = bundledTopics;
  savedKey = snapshot({ topics: bundledTopics, focuses: {} });
}

function ordered(map: Focuses | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  for (const key of Object.keys(map ?? {}).sort()) {
    const value = map?.[key as GradeId];
    if (value) result[key] = value;
  }
  return result;
}

function snapshot(content: SavedContent): string {
  return JSON.stringify({
    topics: content.topics,
    focuses: ordered(content.focuses),
    focusesEn: ordered(content.focusesEn),
  });
}

function emit() {
  version += 1;
  listeners.forEach((listener) => listener());
}

export function getTopics(): Topic[] {
  ensure();
  return topics ?? bundledTopics;
}

export function getFocuses(locale: Locale = "el"): Focuses {
  ensure();
  return locale === "en" ? focusesEn : focuses;
}

export function useContentVersion(): number {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => version,
    () => 0,
  );
}

export function useGrades(): Grade[] {
  useContentVersion();
  return GRADES.map((grade) => ({
    ...grade,
    focus: focuses[grade.id] ?? grade.focus,
  }));
}

export function publishContent(content: SavedContent, markSaved: boolean) {
  topics = content.topics;
  focuses = content.focuses ?? {};
  focusesEn = content.focusesEn ?? {};
  if (markSaved) {
    savedTopics = content.topics;
    savedFocuses = focuses;
    savedFocusesEn = focusesEn;
    savedKey = snapshot({ topics, focuses, focusesEn });
  }
  emit();
}

export function revertContent() {
  ensure();
  topics = savedTopics ?? bundledTopics;
  focuses = savedFocuses;
  focusesEn = savedFocusesEn;
  emit();
}

export function isSaved(content: SavedContent): boolean {
  ensure();
  return snapshot(content) === savedKey;
}

function looksLikeContent(data: SavedContent | null | undefined): data is SavedContent {
  if (!data || !Array.isArray(data.topics) || data.topics.length === 0 || data.topics.length > 400) return false;
  return data.topics.every((topic) => {
    if (!topic || typeof topic !== "object") return false;
    if (typeof topic.id !== "string" || topic.id.length > 80) return false;
    if (!GRADES.some((grade) => grade.id === topic.grade)) return false;
    if (!SUBJECTS.some((subject) => subject.id === topic.subject) && topic.subject !== "mixed") return false;
    if (typeof topic.title !== "string" || typeof topic.skill !== "string" || typeof topic.lesson !== "string") return false;
    if (topic.title.length > 120 || topic.lesson.length > 4000) return false;
    return Array.isArray(topic.questions) && topic.questions.length > 0 && topic.questions.length <= 40;
  });
}

function asContent(data: SavedContent | null | undefined): SavedContent | null {
  if (!looksLikeContent(data)) return null;
  const content = { topics: data.topics, focuses: data.focuses ?? {}, focusesEn: data.focusesEn ?? {} };
  if (validateContent(cleanContent(content)).length > 0) return null;
  return content;
}

function readPack(): SavedContent | null {
  if (typeof localStorage === "undefined") return null;
  try {
    return asContent(JSON.parse(localStorage.getItem(PACK_KEY) ?? "null") as SavedContent);
  } catch {
    return null;
  }
}

export function currentContent(): SavedContent {
  ensure();
  return { topics: getTopics(), focuses, focusesEn };
}

export function downloadPack() {
  const blob = new Blob([JSON.stringify(currentContent(), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "smartfrog-games.json";
  link.click();
  URL.revokeObjectURL(url);
}

export async function importPack(file: File) {
  let data: SavedContent;
  try {
    data = JSON.parse(await file.text()) as SavedContent;
  } catch {
    throw new Error("pack.bad");
  }
  const content = asContent(data);
  if (!content) throw new Error("pack.bad");
  try {
    localStorage.setItem(PACK_KEY, JSON.stringify(content));
  } catch {
    /* private mode or full storage */
  }
  publishContent(content, true);
}

export async function loadContent() {
  const packed = readPack();
  if (packed) {
    publishContent(packed, true);
    return;
  }
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}content.json`, { cache: "no-store" });
    if (!response.ok) return;
    const content = asContent((await response.json()) as SavedContent);
    if (!content) return;
    publishContent(content, true);
  } catch {
    /* keep the built-in curriculum */
  }
}

function devHeaders(): HeadersInit {
  const token = import.meta.env.FAROS_DEV_TOKEN;
  return token ? { "Content-Type": "application/json", "X-Faros-Dev": token } : { "Content-Type": "application/json" };
}

export async function saveContent(content: SavedContent) {
  const response = await fetch("/api/content", {
    method: "PUT",
    headers: devHeaders(),
    body: JSON.stringify(content),
  });
  if (!response.ok) {
    throw new Error(t().saveNeedsDev);
  }
  publishContent(content, true);
}

export async function resetContent() {
  const response = await fetch("/api/content", { method: "DELETE", headers: devHeaders() });
  if (!response.ok) {
    throw new Error(t().restoreNeedsDev);
  }
  publishContent({ topics: structuredClone(bundledTopics), focuses: {}, focusesEn: {} }, true);
}

export function blankQuestion(kind: Question["kind"]): Question {
  switch (kind) {
    case "choice":
      return { kind: "choice", prompt: "", options: ["", ""], answer: 0, why: "" };
    case "multi":
      return { kind: "multi", prompt: "", options: ["", ""], answers: [0], why: "" };
    case "match":
      return { kind: "match", prompt: "", pairs: [["", ""], ["", ""]], why: "" };
    case "bonds":
      return { kind: "bonds", prompt: "", target: 10, pairs: [[1, 9], [2, 8]], why: "" };
    case "order":
      return { kind: "order", prompt: "", parts: ["", ""], why: "", join: "word" };
    case "input":
      return { kind: "input", prompt: "", answers: [""], why: "", placeholder: t().numberPlaceholder };
  }
}

export function changeKind(question: Question, kind: Question["kind"]): Question {
  if (question.kind === kind) return question;
  const next = blankQuestion(kind);
  const passage = "passage" in question ? question.passage : undefined;
  if (passage && (next.kind === "choice" || next.kind === "multi" || next.kind === "input")) {
    return { ...next, prompt: question.prompt, why: question.why, passage };
  }
  return { ...next, prompt: question.prompt, why: question.why };
}

function cleanQuestion(question: Question): Question {
  const why = question.why.trim();
  const prompt = question.prompt.trim();
  if (question.kind === "choice" || question.kind === "multi") {
    return { ...question, prompt, why, options: question.options.map((option) => option.trim()) };
  }
  if (question.kind === "input") {
    return {
      ...question,
      prompt,
      why,
      answers: question.answers.map((answer) => answer.trim()).filter(Boolean),
    };
  }
  if (question.kind === "match") {
    return {
      ...question,
      prompt,
      why,
      pairs: question.pairs.map(([left, right]) => [left.trim(), right.trim()] as [string, string]),
    };
  }
  if (question.kind === "order") {
    return { ...question, prompt, why, parts: question.parts.map((part) => part.trim()) };
  }
  return { ...question, prompt, why };
}

function cleanEnglish(en: EnglishCopy): EnglishCopy {
  return {
    title: en.title.trim(),
    skill: en.skill.trim(),
    lesson: en.lesson.trim(),
    questions: en.questions.map(cleanQuestion),
  };
}

function isBlank(question: Question | undefined): boolean {
  return !question || (!question.prompt && !question.why);
}

function fillFrom(own: Question[], other: Question[]): Question[] {
  return Array.from({ length: Math.max(own.length, other.length) }, (_, index) =>
    isBlank(own[index]) && !isBlank(other[index]) ? structuredClone(other[index]) : (own[index] ?? structuredClone(other[index])),
  );
}

// Whatever is written in only one language shows in the other too, until someone translates it.
function cleanTopic(topic: Topic): Topic {
  const base: Topic = {
    ...topic,
    title: topic.title.trim(),
    skill: topic.skill.trim(),
    emoji: topic.emoji.trim() || "✨",
    lesson: topic.lesson.trim(),
    questions: topic.questions.map(cleanQuestion),
  };
  if (!topic.en) return base;
  const en = cleanEnglish(topic.en);
  return {
    ...base,
    title: base.title || en.title,
    skill: base.skill || en.skill,
    lesson: base.lesson || en.lesson,
    questions: fillFrom(base.questions, en.questions),
    en: {
      title: en.title || base.title,
      skill: en.skill || base.skill,
      lesson: en.lesson || base.lesson,
      questions: fillFrom(en.questions, base.questions),
    },
  };
}

export function cleanContent(content: SavedContent): SavedContent {
  return {
    focuses: content.focuses,
    focusesEn: content.focusesEn,
    topics: content.topics.map(cleanTopic),
  };
}

export function validateContent(content: SavedContent): string[] {
  const issues: string[] = [];
  const ids = new Set<string>();
  for (const topic of content.topics) {
    if (ids.has(topic.id)) issues.push(fill(t().errDupId, { id: topic.id }));
    ids.add(topic.id);
    validateTopic(topic, issues);
    if (topic.en) validateTopic({ ...topic, ...topic.en }, issues);
  }
  return issues;
}

function validateTopic(topic: Topic, issues: string[]) {
  const copy = t();
  const name = topic.title.trim() || topic.id;
  if (!topic.title.trim()) issues.push(fill(copy.errNoTitle, { id: topic.id }));
  if (!SUBJECTS.some((item) => item.id === topic.subject)) {
    issues.push(fill(copy.errSubject, { name }));
  }
  if (topic.questions.length === 0) issues.push(fill(copy.errNoQuestions, { name }));
  topic.questions.forEach((question, index) => {
    const where = fill(copy.errWhere, { name, n: index + 1 });
    if (!question.prompt.trim()) issues.push(fill(copy.errPrompt, { where }));
    if (!question.why.trim()) issues.push(fill(copy.errWhy, { where }));
    if (question.kind === "choice") {
      if (question.options.length < 2 || question.options.some((option) => !option.trim())) {
        issues.push(fill(copy.errOptions, { where }));
      }
      if (question.answer < 0 || question.answer >= question.options.length) {
        issues.push(fill(copy.errAnswer, { where }));
      }
    }
    if (question.kind === "multi") {
      if (question.options.length < 2 || question.options.some((option) => !option.trim())) {
        issues.push(fill(copy.errFillOptions, { where }));
      }
      if (question.answers.length < 1) issues.push(fill(copy.errMulti, { where }));
    }
    if (question.kind === "match") {
      if (question.pairs.length < 2 || question.pairs.some(([left, right]) => !left.trim() || !right.trim())) {
        issues.push(fill(copy.errPairs, { where }));
      }
    }
    if (question.kind === "bonds") {
      if (question.pairs.length < 1) issues.push(fill(copy.errBonds, { where }));
      for (const [left, right] of question.pairs) {
        if (left + right !== question.target) {
          issues.push(fill(copy.errSum, { where, left, right, target: question.target }));
        }
      }
    }
    if (question.kind === "order" && (question.parts.length < 2 || question.parts.some((part) => !part.trim()))) {
      issues.push(fill(copy.errOrder, { where }));
    }
    if (question.kind === "input" && question.answers.every((answer) => !answer.trim())) {
      issues.push(fill(copy.errInput, { where }));
    }
  });
}

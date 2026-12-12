import { useSyncExternalStore } from "react";
import { GRADES, SUBJECTS } from "../data/grades";
import { fill, t } from "./i18n";
import { bundledTopics } from "../data/bundled";
import type { Grade, GradeId, Question, SavedContent, Topic } from "../data/types";

let topics: Topic[] | undefined;
let focuses: Partial<Record<GradeId, string>> = {};
let savedTopics: Topic[] | undefined;
let savedFocuses: Partial<Record<GradeId, string>> = {};
let savedKey: string | undefined;
let version = 0;
const listeners = new Set<() => void>();

function ensure() {
  if (topics && savedTopics) return;
  topics = bundledTopics;
  savedTopics = bundledTopics;
  savedKey = snapshot({ topics: bundledTopics, focuses: {} });
}

function snapshot(content: SavedContent): string {
  const ordered: Record<string, string> = {};
  for (const key of Object.keys(content.focuses ?? {}).sort()) {
    const value = content.focuses?.[key as GradeId];
    if (value) ordered[key] = value;
  }
  return JSON.stringify({ topics: content.topics, focuses: ordered });
}

function emit() {
  version += 1;
  listeners.forEach((listener) => listener());
}

export function getTopics(): Topic[] {
  ensure();
  return topics ?? bundledTopics;
}

export function getFocuses(): Partial<Record<GradeId, string>> {
  ensure();
  return focuses;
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
  if (markSaved) {
    savedTopics = content.topics;
    savedFocuses = focuses;
    savedKey = snapshot({ topics, focuses });
  }
  emit();
}

export function revertContent() {
  ensure();
  topics = savedTopics ?? bundledTopics;
  focuses = savedFocuses;
  emit();
}

export function isSaved(content: SavedContent): boolean {
  ensure();
  return snapshot(content) === savedKey;
}

export async function loadContent() {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}content.json`, { cache: "no-store" });
    if (!response.ok) return;
    const data = (await response.json()) as SavedContent;
    if (!data || !Array.isArray(data.topics)) return;
    publishContent({ topics: data.topics, focuses: data.focuses ?? {} }, true);
  } catch {
    /* keep the built-in curriculum */
  }
}

export async function saveContent(content: SavedContent) {
  const response = await fetch("/api/content", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(content),
  });
  if (!response.ok) {
    throw new Error(t().saveNeedsDev);
  }
  publishContent(content, true);
}

export async function resetContent() {
  const response = await fetch("/api/content", { method: "DELETE" });
  if (!response.ok) {
    throw new Error(t().restoreNeedsDev);
  }
  publishContent({ topics: structuredClone(bundledTopics), focuses: {} }, true);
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
      return { kind: "input", prompt: "", answers: [""], why: "", placeholder: "Αριθμός" };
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

export function cleanContent(content: SavedContent): SavedContent {
  return {
    focuses: content.focuses,
    topics: content.topics.map((topic) => ({
      ...topic,
      title: topic.title.trim(),
      skill: topic.skill.trim(),
      emoji: topic.emoji.trim() || "✨",
      lesson: topic.lesson.trim(),
      questions: topic.questions.map((question) => {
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
      }),
    })),
  };
}

export function validateContent(content: SavedContent): string[] {
  const copy = t();
  const issues: string[] = [];
  const ids = new Set<string>();
  for (const topic of content.topics) {
    const name = topic.title.trim() || topic.id;
    if (!topic.title.trim()) issues.push(fill(copy.errNoTitle, { id: topic.id }));
    if (ids.has(topic.id)) issues.push(fill(copy.errDupId, { id: topic.id }));
    ids.add(topic.id);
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
  return issues;
}

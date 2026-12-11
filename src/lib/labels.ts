import type { GradeId, SubjectId } from "../data/types";
import { AVATARS, GRADES } from "../data/grades";
import { getFocuses } from "./content";
import { t, type Copy } from "./i18n";

const gradeKey = {
  a: "gradeA",
  b: "gradeB",
  c: "gradeC",
  d: "gradeD",
  e: "gradeE",
  st: "gradeSt",
} as const;

export function gradeCopy(id: GradeId, copy: Copy = t()) {
  const base = GRADES.find((grade) => grade.id === id);
  const [label, title, focus] = copy[gradeKey[id]];
  const stored = getFocuses()[id];
  return {
    id,
    label,
    title,
    ages: base?.ages ?? "",
    focus: stored && stored !== base?.focus ? stored : focus,
  };
}

const subjectKey: Record<SubjectId, "language" | "maths" | "world" | "history"> = {
  language: "language",
  maths: "maths",
  world: "world",
  history: "history",
};

export function subjectLabel(id: SubjectId, copy: Copy = t()): string {
  return copy[subjectKey[id]];
}

export function avatarLabel(emoji: string, copy: Copy = t()): string {
  const index = AVATARS.findIndex((item) => item.emoji === emoji);
  return copy.avatars[index] ?? "";
}

import type {
  BondsQ,
  ChoiceQ,
  InputQ,
  MatchQ,
  MultiQ,
  OrderQ,
} from "./types";

export function pick(
  prompt: string,
  options: string[],
  answer: number,
  why: string,
  passage?: string,
): ChoiceQ {
  return passage
    ? { kind: "choice", prompt, passage, options, answer, why }
    : { kind: "choice", prompt, options, answer, why };
}

export function multi(
  prompt: string,
  options: string[],
  answers: number[],
  why: string,
  passage?: string,
): MultiQ {
  return passage
    ? { kind: "multi", prompt, passage, options, answers, why }
    : { kind: "multi", prompt, options, answers, why };
}

export function match(prompt: string, pairs: [string, string][], why: string): MatchQ {
  return { kind: "match", prompt, pairs, why };
}

export function bonds(
  prompt: string,
  target: number,
  pairs: [number, number][],
  why: string,
): BondsQ {
  return { kind: "bonds", prompt, target, pairs, why };
}

export function order(
  prompt: string,
  parts: string[],
  why: string,
  join: "word" | "syllable" = "word",
): OrderQ {
  return { kind: "order", prompt, parts, why, join };
}

export function input(prompt: string, answers: string[], why: string, passage?: string): InputQ {
  return {
    kind: "input",
    prompt,
    answers,
    why,
    placeholder: "Αριθμός",
    ...(passage ? { passage } : {}),
  };
}

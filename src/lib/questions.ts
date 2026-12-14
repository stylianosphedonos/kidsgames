import type { Question } from "../data/types";
import { t } from "./i18n";
import { seededShuffle } from "./random";

export function prepareQuestion(question: Question, seed: string): Question {
  if (question.kind === "choice") {
    const tagged = seededShuffle(
      question.options.map((text, index) => ({ text, index })),
      seed,
    );
    return {
      ...question,
      options: tagged.map((item) => item.text),
      answer: tagged.findIndex((item) => item.index === question.answer),
    };
  }
  if (question.kind === "multi") {
    const tagged = seededShuffle(
      question.options.map((text, index) => ({ text, index })),
      seed,
    );
    return {
      ...question,
      options: tagged.map((item) => item.text),
      answers: question.answers
        .map((answer) => tagged.findIndex((item) => item.index === answer))
        .sort((left, right) => left - right),
    };
  }
  return question;
}

export function joinedParts(parts: readonly string[], join: "word" | "syllable"): string {
  return join === "syllable" ? parts.join("") : parts.join(" ");
}

export function revealText(question: Question): string {
  switch (question.kind) {
    case "choice":
      return question.options[question.answer];
    case "multi":
      return question.answers.map((index) => question.options[index]).join(", ");
    case "order":
      return joinedParts(question.parts, question.join);
    case "input":
      return question.answers.length > 1 ? question.answers.join(` ${t().or} `) : question.answers[0];
    case "match":
      return question.pairs.map(([left, right]) => `${left} – ${right}`).join(", ");
    case "bonds":
      return question.pairs.map(([left, right]) => `${left} + ${right}`).join(", ");
  }
}

export function maxStars(questionCount: number): number {
  return questionCount * 3;
}

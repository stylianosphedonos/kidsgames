import { bundledTopics } from "../data/bundled";
import type { Question, Topic } from "../data/types";
import { extraEnTopics } from "../i18n/topics.more.en";
import { enTopics as writtenTopics, type QuestionCopy } from "../i18n/topics.en";
import { waveEnTopics } from "../i18n/topics.wave.en";
import { wave2EnTopics } from "../i18n/topics.wave2.en";
import { wave3EnTopics } from "../i18n/topics.wave3.en";
import { wave4EnTopics } from "../i18n/topics.wave4.en";
import { wave5EnTopics } from "../i18n/topics.wave5.en";
import { wave6EnTopics } from "../i18n/topics.wave6.en";
import { wave7EnTopics } from "../i18n/topics.wave7.en";
import { catalog, getLocale, type Locale } from "./i18n";

const enTopics = {
  ...writtenTopics,
  ...extraEnTopics,
  ...waveEnTopics,
  ...wave2EnTopics,
  ...wave3EnTopics,
  ...wave4EnTopics,
  ...wave5EnTopics,
  ...wave6EnTopics,
  ...wave7EnTopics,
};

const byGreek = new Map<string, QuestionCopy>();

for (const topic of bundledTopics) {
  const patch = enTopics[topic.id];
  topic.questions.forEach((question, index) => {
    const item = patch?.questions?.[index];
    if (item) byGreek.set(`${question.prompt}\n${question.why}`, item);
  });
}

function sameLength<T>(next: T[] | undefined, current: T[]): T[] {
  return next && next.length === current.length ? next : current;
}

function apply(question: Question, patch: QuestionCopy | undefined): Question {
  const englishNumber = question.kind === "input" && question.placeholder === "Αριθμός" ? catalog("en").numberPlaceholder : undefined;
  if (!patch) {
    return englishNumber && question.kind === "input" ? { ...question, placeholder: englishNumber } : question;
  }
  const prompt = patch.prompt ?? question.prompt;
  const why = patch.why ?? question.why;
  if (question.kind === "choice" || question.kind === "multi") {
    return {
      ...question,
      prompt,
      why,
      passage: patch.passage ?? question.passage,
      options: sameLength(patch.options, question.options),
    };
  }
  if (question.kind === "match") {
    return { ...question, prompt, why, pairs: sameLength(patch.pairs, question.pairs) };
  }
  if (question.kind === "order") {
    return { ...question, prompt, why, parts: sameLength(patch.parts, question.parts) };
  }
  if (question.kind === "input") {
    return {
      ...question,
      prompt,
      why,
      placeholder: patch.placeholder ?? englishNumber ?? question.placeholder,
      passage: patch.passage ?? question.passage,
    };
  }
  return { ...question, prompt, why };
}

export function localizeQuestion(question: Question, locale: Locale = getLocale()): Question {
  if (locale === "el") return question;
  return apply(question, byGreek.get(`${question.prompt}\n${question.why}`));
}

export function localizeTopic(topic: Topic, locale: Locale = getLocale()): Topic {
  if (locale === "el") return topic;
  if (topic.en) return { ...topic, ...topic.en };
  if (topic.id.startsWith("daily-")) {
    const copy = catalog(locale);
    return {
      ...topic,
      title: copy.dailyTitle,
      skill: copy.dailySkill,
      lesson: copy.dailyLesson,
      questions: topic.questions.map((question) => localizeQuestion(question, locale)),
    };
  }
  const patch = enTopics[topic.id];
  if (!patch) {
    return { ...topic, questions: topic.questions.map((question) => localizeQuestion(question, locale)) };
  }
  return {
    ...topic,
    title: patch.title,
    skill: patch.skill,
    lesson: patch.lesson,
    questions: topic.questions.map((question, index) => apply(question, patch.questions?.[index] ?? byGreek.get(`${question.prompt}\n${question.why}`))),
  };
}

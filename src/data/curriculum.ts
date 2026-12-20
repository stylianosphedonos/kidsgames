import type { GradeId, Question, SubjectId, Topic } from "./types";
import { bundledTopics } from "./bundled";
import { englishTopics } from "./english";
import { SUBJECTS } from "./grades";
import { extraEnTopics } from "../i18n/topics.more.en";
import { enTopics } from "../i18n/topics.en";
import { waveEnTopics } from "../i18n/topics.wave.en";
import { wave2EnTopics } from "../i18n/topics.wave2.en";
import { wave3EnTopics } from "../i18n/topics.wave3.en";
import { wave4EnTopics } from "../i18n/topics.wave4.en";
import { wave5EnTopics } from "../i18n/topics.wave5.en";
import { wave6EnTopics } from "../i18n/topics.wave6.en";
import { wave7EnTopics } from "../i18n/topics.wave7.en";
import { getTopics } from "../lib/content";
import { getLocale } from "../lib/i18n";
import { localizeTopic } from "../lib/localize";
import { seededShuffle } from "../lib/random";

// Original exercises for Cyprus primary school. Language and maths come
// first. World and history use familiar Cypriot places, plants, animals
// and dates. Passages are not copied from the textbooks.

function assertCurriculum(list: Topic[]) {
  const ids = new Set<string>();
  for (const topic of list) {
    if (ids.has(topic.id)) throw new Error(`Duplicate topic ${topic.id}`);
    ids.add(topic.id);
    if (!SUBJECTS.some((item) => item.id === topic.subject)) {
      throw new Error(`${topic.id} has subject ${topic.subject}`);
    }
    if (topic.questions.length !== 5) {
      throw new Error(`${topic.id} has ${topic.questions.length} questions`);
    }
    topic.questions.forEach((question, index) => checkQuestion(topic.id, index, question));
  }
}

function checkQuestion(topicId: string, index: number, question: Question) {
  const where = `${topicId}#${index}`;
  if (!question.prompt.trim() || !question.why.trim()) throw new Error(`${where} missing copy`);
  if (question.kind === "choice") {
    if (question.options.length < 2) throw new Error(`${where} options`);
    if (question.answer < 0 || question.answer >= question.options.length) throw new Error(`${where} answer`);
    if (new Set(question.options).size !== question.options.length) throw new Error(`${where} duplicate options`);
  }
  if (question.kind === "multi") {
    if (question.answers.length < 2) throw new Error(`${where} multi`);
    if (new Set(question.answers).size !== question.answers.length) throw new Error(`${where} duplicate answers`);
    for (const answer of question.answers) {
      if (answer < 0 || answer >= question.options.length) throw new Error(`${where} multi range`);
    }
  }
  if (question.kind === "match" && question.pairs.length < 2) throw new Error(`${where} match`);
  if (question.kind === "bonds") {
    if (question.pairs.length < 1) throw new Error(`${where} bonds`);
    for (const [left, right] of question.pairs) {
      if (left + right !== question.target) throw new Error(`${where} ${left}+${right}!=${question.target}`);
    }
  }
  if (question.kind === "order" && question.parts.length < 2) throw new Error(`${where} order`);
  if (question.kind === "input" && question.answers.length < 1) throw new Error(`${where} input`);
}

function questionKey(question: Question): string {
  const { why: _why, ...rest } = question;
  return JSON.stringify({ ...rest, prompt: rest.prompt.replace(/\s+/g, " ").trim().toLocaleLowerCase("el") });
}

// A repeated topic title, or the same question twice in one class, means a game was added twice.
function assertNoDuplicates(list: Topic[], english: Record<string, { title: string }>) {
  const titles = new Map<string, string>();
  const englishTitles = new Map<string, string>();
  const questions = new Map<string, string>();
  for (const topic of list) {
    const title = topic.title.trim().toLocaleLowerCase("el");
    const sameTitle = titles.get(title);
    if (sameTitle) throw new Error(`${topic.id} repeats the title of ${sameTitle}`);
    titles.set(title, topic.id);
    const englishTitle = english[topic.id]?.title.trim().toLowerCase();
    if (englishTitle) {
      const sameEnglish = englishTitles.get(englishTitle);
      if (sameEnglish) throw new Error(`${topic.id} repeats the English title of ${sameEnglish}`);
      englishTitles.set(englishTitle, topic.id);
    }
    topic.questions.forEach((question, index) => {
      const key = `${topic.grade}\n${questionKey(question)}`;
      const sameQuestion = questions.get(key);
      if (sameQuestion) throw new Error(`${topic.id}#${index} repeats a question from ${sameQuestion}`);
      questions.set(key, `${topic.id}#${index}`);
    });
  }
}

const englishCopy = { ...enTopics, ...extraEnTopics, ...waveEnTopics, ...wave2EnTopics, ...wave3EnTopics, ...wave4EnTopics, ...wave5EnTopics, ...wave6EnTopics, ...wave7EnTopics };

function assertEnglish(list: Topic[]) {
  for (const topic of list) {
    const patch = englishCopy[topic.id];
    if (!patch?.title?.trim() || !patch.skill?.trim() || !patch.lesson?.trim()) {
      throw new Error(`Missing English for ${topic.id}`);
    }
    if (!patch.questions || patch.questions.length !== topic.questions.length) {
      throw new Error(`English question count for ${topic.id}`);
    }
    patch.questions.forEach((item, index) => {
      const question = topic.questions[index];
      if (item.options && "options" in question && item.options.length !== question.options.length) {
        throw new Error(`${topic.id}#${index} English options`);
      }
      if (item.pairs && question.kind === "match" && item.pairs.length !== question.pairs.length) {
        throw new Error(`${topic.id}#${index} English pairs`);
      }
      if (item.parts && question.kind === "order" && item.parts.length !== question.parts.length) {
        throw new Error(`${topic.id}#${index} English parts`);
      }
    });
  }
}

assertCurriculum([...bundledTopics, ...englishTopics]);
assertEnglish(bundledTopics);
assertNoDuplicates(bundledTopics, englishCopy);
assertNoDuplicates(englishTopics, {});

// English mode swaps the built-in Greek language games for English ones, but keeps every topic made in admin.
function playable(): Topic[] {
  const topics = getTopics();
  if (getLocale() !== "en") return topics;
  return [
    ...topics.filter((topic) => topic.subject !== "language" || !bundledIds.has(topic.id)),
    ...englishTopics,
  ];
}

const bundledIds = new Set(bundledTopics.map((topic) => topic.id));

export function topicsFor(grade: GradeId, subject: SubjectId): Topic[] {
  return playable().filter((topic) => topic.grade === grade && topic.subject === subject);
}

export function dailyTopic(grade: GradeId, date: string): Topic {
  const language = playable()
    .filter((topic) => topic.grade === grade && topic.subject === "language")
    .flatMap((topic) => localizeTopic(topic).questions);
  const maths = playable()
    .filter((topic) => topic.grade === grade && topic.subject === "maths")
    .flatMap((topic) => localizeTopic(topic).questions);
  const languageCount = Math.min(Number(date.slice(-1)) % 2 === 0 ? 3 : 2, language.length);
  const mathCount = Math.min(5 - languageCount, maths.length);
  const picked = [
    ...seededShuffle(language, `${date}:${grade}:language`).slice(0, languageCount),
    ...seededShuffle(maths, `${date}:${grade}:maths`).slice(0, mathCount),
  ];
  return {
    id: `daily-${grade}-${date}`,
    grade,
    subject: "mixed",
    title: "Η εξάσκηση της ημέρας",
    skill: "Λίγη γλώσσα, λίγα μαθηματικά",
    emoji: "☀️",
    lesson: "Πέντε σύντομες ερωτήσεις από την τάξη σου. Ό,τι τελειώσεις σήμερα μετράει στον στόχο της ημέρας.",
    questions: seededShuffle(picked, `${date}:${grade}:mix`),
  };
}

export function getTopic(id: string, grade: GradeId): Topic | undefined {
  const prefix = `daily-${grade}-`;
  if (id.startsWith(prefix)) {
    const date = id.slice(prefix.length);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return undefined;
    return dailyTopic(grade, date);
  }
  return [...getTopics(), ...englishTopics].find((topic) => topic.id === id && topic.grade === grade);
}

export function suggestedTopic(grade: GradeId, progress: Record<string, { stars: number } | undefined>): Topic | undefined {
  const list = playable().filter((topic) => topic.grade === grade);
  if (list.length === 0) return undefined;
  const open = list.find((topic) => {
    const stars = progress[topic.id]?.stars ?? 0;
    return stars > 0 && stars < topic.questions.length * 3;
  });
  if (open) return open;
  return list.find((topic) => (progress[topic.id]?.stars ?? 0) === 0) ?? list[0];
}

export function nextTopic(topic: Topic): Topic | undefined {
  if (topic.subject === "mixed") return undefined;
  const list = topicsFor(topic.grade, topic.subject);
  const index = list.findIndex((item) => item.id === topic.id);
  if (index < 0) return undefined;
  return list[index + 1];
}

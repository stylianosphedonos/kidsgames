export type GradeId = "a" | "b" | "c" | "d" | "e" | "st";

export type SubjectId = "language" | "maths" | "world" | "history";

export type TopicSubject = SubjectId | "mixed";

export type ChoiceQ = {
  kind: "choice";
  prompt: string;
  passage?: string;
  options: string[];
  answer: number;
  why: string;
};

export type MultiQ = {
  kind: "multi";
  prompt: string;
  passage?: string;
  options: string[];
  answers: number[];
  why: string;
};

export type MatchQ = {
  kind: "match";
  prompt: string;
  pairs: [string, string][];
  why: string;
};

export type BondsQ = {
  kind: "bonds";
  prompt: string;
  target: number;
  pairs: [number, number][];
  why: string;
};

export type OrderQ = {
  kind: "order";
  prompt: string;
  parts: string[];
  why: string;
  join: "word" | "syllable";
};

export type InputQ = {
  kind: "input";
  prompt: string;
  passage?: string;
  answers: string[];
  why: string;
  placeholder: string;
};

export type Question = ChoiceQ | MultiQ | MatchQ | BondsQ | OrderQ | InputQ;

export type Topic = {
  id: string;
  grade: GradeId;
  subject: TopicSubject;
  title: string;
  skill: string;
  emoji: string;
  lesson: string;
  questions: Question[];
  en?: EnglishCopy;
};

export type EnglishCopy = {
  title: string;
  skill: string;
  lesson: string;
  questions: Question[];
};

export type Grade = {
  id: GradeId;
  label: string;
  title: string;
  ages: string;
  focus: string;
};

export type SavedContent = {
  topics: Topic[];
  focuses?: Partial<Record<GradeId, string>>;
  focusesEn?: Partial<Record<GradeId, string>>;
};

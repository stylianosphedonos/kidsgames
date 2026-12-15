import { bundledTopics } from "../data/bundled";
import { englishTopics } from "../data/english";
import type { GradeId } from "../data/types";

// The code itself is the lesson. Tablets do not ask a server.
// 50 bits, 10 characters: version, grade, minutes, up to 4 topics, checksum.

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const VERSION = 1;
const INDEX_BITS = 7;
const MAX_TOPICS = 4;
const CODE_CHARS = 10;

export const LESSON_MINUTES = [5, 10, 15, 20] as const;
export const LESSON_TOPIC_MAX = MAX_TOPICS;

const GRADES: GradeId[] = ["a", "b", "c", "d", "e", "st"];

export type LessonPlan = {
  grade: GradeId;
  ids: string[];
  minutes: number;
};

function catalog(): Record<GradeId, string[]> {
  const buckets: Record<GradeId, string[]> = { a: [], b: [], c: [], d: [], e: [], st: [] };
  for (const topic of [...bundledTopics, ...englishTopics]) buckets[topic.grade].push(topic.id);
  for (const grade of GRADES) {
    const ids = [...new Set(buckets[grade])].sort((left, right) => (left < right ? -1 : left > right ? 1 : 0));
    if (ids.length > 2 ** INDEX_BITS) throw new Error(`Too many topics in ${grade}`);
    buckets[grade] = ids;
  }
  return buckets;
}

const topicsByGrade = catalog();

function pushBits(target: number[], value: number, width: number) {
  for (let shift = width - 1; shift >= 0; shift -= 1) target.push((value >> shift) & 1);
}

function readBits(bits: number[], cursor: { at: number }, width: number): number {
  let value = 0;
  for (let index = 0; index < width; index += 1) value = (value << 1) | (bits[cursor.at++] ?? 0);
  return value;
}

function checksum(bits: number[]): number {
  let sum = 0;
  for (let index = 0; index < bits.length; index += 1) sum = (sum + bits[index] * ((index % 13) + 1)) & 255;
  return sum;
}

function toChars(bits: number[]): string {
  let text = "";
  for (let index = 0; index < bits.length; index += 5) {
    let value = 0;
    for (let shift = 0; shift < 5; shift += 1) value = (value << 1) | bits[index + shift];
    text += ALPHABET[value];
  }
  return text;
}

function fromChars(text: string): number[] | null {
  if (text.length !== CODE_CHARS) return null;
  const bits: number[] = [];
  for (const char of text) {
    const value = ALPHABET.indexOf(char);
    if (value < 0) return null;
    pushBits(bits, value, 5);
  }
  return bits;
}

export function normalizeCode(input: string): string {
  return input
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/[IL]/g, "1")
    .replace(/O/g, "0")
    .replace(/U/g, "V")
    .slice(0, CODE_CHARS);
}

export function formatCode(input: string): string {
  const raw = normalizeCode(input);
  return raw.replace(/(.{5})(?=.)/g, "$1-");
}

export function encodeLesson(plan: LessonPlan): string | null {
  const list = topicsByGrade[plan.grade];
  if (!list || plan.ids.length < 1 || plan.ids.length > MAX_TOPICS) return null;
  const minuteIndex = LESSON_MINUTES.indexOf(plan.minutes as (typeof LESSON_MINUTES)[number]);
  if (minuteIndex < 0) return null;
  const indexes = plan.ids.map((id) => list.indexOf(id));
  if (indexes.some((index) => index < 0)) return null;
  if (new Set(indexes).size !== indexes.length) return null;
  const payload: number[] = [];
  pushBits(payload, VERSION, 3);
  pushBits(payload, GRADES.indexOf(plan.grade), 3);
  pushBits(payload, minuteIndex, 2);
  pushBits(payload, plan.ids.length - 1, 2);
  for (let slot = 0; slot < MAX_TOPICS; slot += 1) pushBits(payload, indexes[slot] ?? 0, INDEX_BITS);
  pushBits(payload, 0, 4);
  const bits = payload.slice();
  pushBits(bits, checksum(payload), 8);
  const code = toChars(bits);
  return code.length === CODE_CHARS ? code : null;
}

export function decodeLesson(input: string): LessonPlan | null {
  const bits = fromChars(normalizeCode(input));
  if (!bits || bits.length !== 50) return null;
  const payload = bits.slice(0, 42);
  if (checksum(payload) !== readBits(bits, { at: 42 }, 8)) return null;
  const cursor = { at: 0 };
  if (readBits(payload, cursor, 3) !== VERSION) return null;
  const grade = GRADES[readBits(payload, cursor, 3)];
  const minutes = LESSON_MINUTES[readBits(payload, cursor, 2)];
  const count = readBits(payload, cursor, 2) + 1;
  if (!grade || !minutes) return null;
  const indexes: number[] = [];
  for (let slot = 0; slot < MAX_TOPICS; slot += 1) indexes.push(readBits(payload, cursor, INDEX_BITS));
  if (readBits(payload, cursor, 4) !== 0) return null;
  const list = topicsByGrade[grade];
  const used = indexes.slice(0, count);
  if (used.some((index, place) => index >= list.length || used.indexOf(index) !== place)) return null;
  if (indexes.slice(count).some((index) => index !== 0)) return null;
  return { grade, minutes, ids: used.map((index) => list[index]) };
}

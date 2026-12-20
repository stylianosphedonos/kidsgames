import { useSyncExternalStore } from "react";
import { getTopic } from "../data/curriculum";
import { decodeLesson, formatCode, normalizeCode, type LessonPlan } from "./lessonCode";
import type { Profile } from "./progress";

// Homework codes a child typed in, kept per child on this device.
// A game counts as done once it is played after the code was added.

export type Assigned = {
  code: string;
  added: string;
  base: Record<string, number>;
};

type Store = Record<string, Assigned[]>;

const KEY = "faros.inbox.v1";
const LIMIT = 20;
const none: Assigned[] = [];

function read(): Store {
  if (typeof localStorage === "undefined") return {};
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "null") as unknown;
    if (typeof data !== "object" || data === null || Array.isArray(data)) return {};
    const out: Store = {};
    for (const [childId, rows] of Object.entries(data as Record<string, unknown>)) {
      if (!Array.isArray(rows)) continue;
      out[childId] = rows.filter(
        (row): row is Assigned => typeof row?.code === "string" && typeof row?.added === "string" && typeof row?.base === "object" && row.base !== null,
      );
    }
    return out;
  } catch {
    return {};
  }
}

let store = read();
const listeners = new Set<() => void>();

function emit(next: Store) {
  store = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* private mode or full storage */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useInbox(childId: string): Assigned[] {
  return useSyncExternalStore(subscribe, () => store[childId] ?? none, () => none);
}

export function planOf(row: Assigned): LessonPlan | null {
  const plan = decodeLesson(row.code);
  if (!plan || plan.ids.some((id) => !getTopic(id, plan.grade))) return null;
  return plan;
}

export function addAssigned(child: Profile, input: string): "ok" | "bad" | "have" {
  const code = normalizeCode(input);
  const plan = decodeLesson(code);
  if (!plan || plan.ids.some((id) => !getTopic(id, plan.grade))) return "bad";
  const list = store[child.id] ?? [];
  if (list.some((row) => normalizeCode(row.code) === code)) return "have";
  const base = Object.fromEntries(plan.ids.map((id) => [id, child.topics[id]?.sessions ?? 0]));
  const row: Assigned = { code: formatCode(code), added: new Date().toISOString(), base };
  emit({ ...store, [child.id]: [row, ...list].slice(0, LIMIT) });
  return "ok";
}

export function removeAssigned(childId: string, code: string) {
  emit({ ...store, [childId]: (store[childId] ?? []).filter((row) => row.code !== code) });
}

export function playedSince(row: Assigned, child: Profile, topicId: string): boolean {
  return (child.topics[topicId]?.sessions ?? 0) > (row.base[topicId] ?? 0);
}

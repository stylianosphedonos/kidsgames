import { useSyncExternalStore } from "react";
import type { GradeId } from "../data/types";
import { getTopics } from "./content";
import { previousKey, todayKey } from "./format";

export type TopicProgress = {
  stars: number;
  sessions: number;
};

export type Profile = {
  id: string;
  name: string;
  avatar: string;
  grade: GradeId;
  topics: Record<string, TopicProgress>;
  days: Record<string, number>;
};

type Store = {
  activeId: string | null;
  children: Profile[];
};

const KEY = "faros.profiles.v1";
const LEGACY = "faros.profile.v1";
const emptyChildren: Profile[] = [];

function newId(): string {
  return `child-${crypto.randomUUID()}`;
}

function isGrade(value: unknown): value is GradeId {
  return value === "a" || value === "b" || value === "c" || value === "d" || value === "e" || value === "st";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asProfile(value: unknown): Profile | null {
  if (!isRecord(value)) return null;
  if (!isGrade(value.grade) || typeof value.avatar !== "string" || !isRecord(value.topics) || !isRecord(value.days)) return null;
  return {
    id: typeof value.id === "string" && value.id ? value.id : newId(),
    name: typeof value.name === "string" ? value.name : "",
    avatar: value.avatar,
    grade: value.grade,
    topics: value.topics as Profile["topics"],
    days: value.days as Profile["days"],
  };
}

function settle(next: Store): Store {
  const children = next.children;
  const activeId = children.some((child) => child.id === next.activeId) ? next.activeId : (children[0]?.id ?? null);
  return { activeId, children };
}

function readStore(): Store {
  if (typeof localStorage === "undefined") return { activeId: null, children: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw) as Partial<Store>;
      const rows = Array.isArray(data.children) ? data.children : [];
      const children = rows.map(asProfile).filter((child) => child !== null);
      const next = settle({ activeId: typeof data.activeId === "string" ? data.activeId : null, children });
      const missingId = rows.some((item) => !isRecord(item) || typeof item.id !== "string" || !item.id);
      if (missingId || next.activeId !== data.activeId) {
        localStorage.setItem(KEY, JSON.stringify(next));
      }
      return next;
    }
  } catch {
    /* fall through to the single-profile key */
  }
  try {
    const legacy = asProfile(JSON.parse(localStorage.getItem(LEGACY) ?? "null"));
    if (!legacy) return { activeId: null, children: [] };
    const migrated = { activeId: legacy.id, children: [legacy] };
    localStorage.setItem(KEY, JSON.stringify(migrated));
    localStorage.removeItem(LEGACY);
    return migrated;
  } catch {
    return { activeId: null, children: [] };
  }
}

let store = readStore();
const listeners = new Set<() => void>();

function emit(next: Store) {
  store = settle(next);
  try {
    if (store.children.length === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* private mode or full storage */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function activeProfile(): Profile | null {
  return store.children.find((child) => child.id === store.activeId) ?? null;
}

export function useProfile(): Profile | null {
  return useSyncExternalStore(subscribe, activeProfile, () => null);
}

export function useChildren(): Profile[] {
  return useSyncExternalStore(subscribe, () => store.children, () => emptyChildren);
}

export function createProfile(input: { name: string; avatar: string; grade: GradeId }) {
  const child: Profile = {
    id: newId(),
    name: input.name.trim().slice(0, 20),
    avatar: input.avatar,
    grade: input.grade,
    topics: {},
    days: {},
  };
  emit({ activeId: child.id, children: [...store.children, child] });
}

export function switchProfile(id: string) {
  if (!store.children.some((child) => child.id === id) || store.activeId === id) return;
  emit({ ...store, activeId: id });
}

export function updateProfile(patch: Partial<Pick<Profile, "name" | "avatar" | "grade">>) {
  const current = activeProfile();
  if (!current) return;
  const next: Profile = {
    ...current,
    ...patch,
    name: patch.name === undefined ? current.name : patch.name.trim().slice(0, 20),
  };
  emit({
    ...store,
    children: store.children.map((child) => (child.id === current.id ? next : child)),
  });
}

export function resetProgress() {
  const current = activeProfile();
  if (!current) return;
  emit({
    ...store,
    children: store.children.map((child) => (child.id === current.id ? { ...child, topics: {}, days: {} } : child)),
  });
}

export function clearProfile() {
  const current = activeProfile();
  if (!current) return;
  emit({ ...store, children: store.children.filter((child) => child.id !== current.id) });
}

export function recordSession(topicId: string, stars: number) {
  const current = activeProfile();
  if (!current) return;
  const key = todayKey();
  const previous = current.topics[topicId];
  const next: Profile = {
    ...current,
    topics: {
      ...current.topics,
      [topicId]: {
        stars: Math.max(previous?.stars ?? 0, stars),
        sessions: (previous?.sessions ?? 0) + 1,
      },
    },
    days: {
      ...current.days,
      [key]: (current.days[key] ?? 0) + 1,
    },
  };
  emit({
    ...store,
    children: store.children.map((child) => (child.id === current.id ? next : child)),
  });
}

export function streakCount(days: Record<string, number>, today = todayKey()): number {
  let cursor = (days[today] ?? 0) > 0 ? today : previousKey(today);
  let count = 0;
  while ((days[cursor] ?? 0) > 0 && count < 400) {
    count += 1;
    cursor = previousKey(cursor);
  }
  return count;
}

export function gradeStars(current: Profile): number {
  const ids = new Set(getTopics().filter((topic) => topic.grade === current.grade).map((topic) => topic.id));
  return Object.entries(current.topics).reduce((sum, [id, row]) => {
    if (ids.has(id) || id.startsWith(`daily-${current.grade}-`)) return sum + row.stars;
    return sum;
  }, 0);
}

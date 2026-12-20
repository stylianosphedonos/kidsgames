import { useSyncExternalStore } from "react";
import type { GradeId } from "../data/types";
import { isImageAvatar } from "./avatar";
import { knownParentIds, parentKidLimit, signedInParentId, subscribeAuth } from "./auth";
import { englishTopics } from "../data/english";
import { getTopics } from "./content";
import { previousKey, todayKey } from "./format";

export type TopicProgress = {
  stars: number;
  sessions: number;
};

export type Profile = {
  id: string;
  ownerId: string;
  name: string;
  avatar: string;
  grade: GradeId;
  hints: boolean;
  topics: Record<string, TopicProgress>;
  days: Record<string, number>;
};

type Store = {
  activeId: string | null;
  boardOwnerId: string | null;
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
    ownerId: typeof value.ownerId === "string" ? value.ownerId : "",
    name: typeof value.name === "string" ? value.name : "",
    avatar: isImageAvatar(value.avatar) || !value.avatar.startsWith("data:") ? value.avatar : "",
    grade: value.grade,
    hints: value.hints === true,
    topics: value.topics as Profile["topics"],
    days: value.days as Profile["days"],
  };
}

function household(children: Profile[], ownerId: string | null): Profile[] {
  if (!ownerId) return children.filter((child) => child.ownerId === "");
  return children.filter((child) => child.ownerId === ownerId);
}

function readStore(): Store {
  if (typeof localStorage === "undefined") return { activeId: null, boardOwnerId: null, children: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw) as Partial<Store>;
      const rows = Array.isArray(data.children) ? data.children : [];
      const children = rows.map(asProfile).filter((child) => child !== null);
      return {
        activeId: typeof data.activeId === "string" ? data.activeId : null,
        boardOwnerId: typeof data.boardOwnerId === "string" ? data.boardOwnerId : null,
        children,
      };
    }
  } catch {
    /* fall through to the single-profile key */
  }
  try {
    const legacy = asProfile(JSON.parse(localStorage.getItem(LEGACY) ?? "null"));
    if (!legacy) return { activeId: null, boardOwnerId: null, children: [] };
    const migrated = { activeId: legacy.id, boardOwnerId: null, children: [legacy] };
    localStorage.setItem(KEY, JSON.stringify(migrated));
    localStorage.removeItem(LEGACY);
    return migrated;
  } catch {
    return { activeId: null, boardOwnerId: null, children: [] };
  }
}

let store = readStore();
let visible: Profile[] = emptyChildren;
const listeners = new Set<() => void>();

function showHousehold() {
  const parentId = signedInParentId();
  const ownerId = parentId ?? store.boardOwnerId;
  const list = household(store.children, ownerId);
  if (visible.length === list.length && visible.every((child, index) => child === list[index])) return;
  visible = list.length === 0 ? emptyChildren : list;
}

function emit(next: Store) {
  const activeId = next.children.some((child) => child.id === next.activeId) ? next.activeId : null;
  store = { ...next, activeId };
  showHousehold();
  if (store.activeId && !visible.some((child) => child.id === store.activeId)) {
    store = { ...store, activeId: visible[0]?.id ?? null };
  } else if (!store.activeId && visible[0]) {
    store = { ...store, activeId: visible[0].id };
  }
  try {
    if (store.children.length === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* private mode or full storage */
  }
  listeners.forEach((listener) => listener());
}

function sameChildren(left: Profile[], right: Profile[]): boolean {
  return left.length === right.length && left.every((child, index) => child === right[index]);
}

function applyScope() {
  const parentId = signedInParentId();
  let children = store.children;
  if (parentId && children.length > 0 && children.every((child) => child.ownerId === "")) {
    children = children.map((child) => ({ ...child, ownerId: parentId }));
  }
  const ids = knownParentIds();
  const kept = children.filter((child) => child.ownerId === "" || ids.has(child.ownerId));
  const boardOwnerId = parentId ?? (store.boardOwnerId && ids.has(store.boardOwnerId) ? store.boardOwnerId : null);
  if (!sameChildren(kept, store.children) || boardOwnerId !== store.boardOwnerId) {
    emit({ ...store, boardOwnerId, children: kept });
    return;
  }
  showHousehold();
  if (store.activeId && !visible.some((child) => child.id === store.activeId)) {
    emit({ ...store, activeId: visible[0]?.id ?? null });
  } else if (!store.activeId && visible[0]) {
    emit({ ...store, activeId: visible[0].id });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function activeProfile(): Profile | null {
  return visible.find((child) => child.id === store.activeId) ?? null;
}

export function useProfile(): Profile | null {
  return useSyncExternalStore(subscribe, activeProfile, () => null);
}

export function useChildren(): Profile[] {
  return useSyncExternalStore(subscribe, () => visible, () => emptyChildren);
}

export function useAllChildren(): Profile[] {
  return useSyncExternalStore(subscribe, () => store.children, () => emptyChildren);
}

let counted: Profile[] | null = null;
let counts: Record<string, number> = {};

function childCounts(): Record<string, number> {
  if (counted === store.children) return counts;
  counted = store.children;
  counts = {};
  for (const child of store.children) {
    if (child.ownerId) counts[child.ownerId] = (counts[child.ownerId] ?? 0) + 1;
  }
  return counts;
}

export function useChildCounts(): Record<string, number> {
  return useSyncExternalStore(subscribe, childCounts, () => counts);
}

export function createProfile(input: { name: string; avatar: string; grade: GradeId }): boolean {
  const ownerId = signedInParentId();
  if (!ownerId) return false;
  if (household(store.children, ownerId).length >= parentKidLimit(ownerId)) return false;
  const child: Profile = {
    id: newId(),
    ownerId,
    name: input.name.trim().slice(0, 20),
    avatar: input.avatar,
    grade: input.grade,
    hints: false,
    topics: {},
    days: {},
  };
  emit({ activeId: child.id, boardOwnerId: ownerId, children: [...store.children, child] });
  return true;
}

export function switchProfile(id: string) {
  if (!visible.some((child) => child.id === id) || store.activeId === id) return;
  emit({ ...store, activeId: id });
}

subscribeAuth(applyScope);
applyScope();

export function updateProfile(patch: Partial<Pick<Profile, "name" | "avatar" | "grade" | "hints">>) {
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
  const ids = new Set([...getTopics(), ...englishTopics].filter((topic) => topic.grade === current.grade).map((topic) => topic.id));
  return Object.entries(current.topics).reduce((sum, [id, row]) => {
    if (ids.has(id) || id.startsWith(`daily-${current.grade}-`)) return sum + row.stars;
    return sum;
  }, 0);
}

import { useSyncExternalStore } from "react";
import type { GradeId } from "../data/types";
import { getTopics } from "./content";
import { previousKey, todayKey } from "./format";

export type TopicProgress = {
  stars: number;
  sessions: number;
};

export type Profile = {
  name: string;
  avatar: string;
  grade: GradeId;
  topics: Record<string, TopicProgress>;
  days: Record<string, number>;
};

const KEY = "faros.profile.v1";

function read(): Profile | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Profile;
    if (!data.grade || !data.avatar || !data.topics || !data.days) return null;
    return data;
  } catch {
    return null;
  }
}

let profile = read();
const listeners = new Set<() => void>();

function emit(next: Profile | null) {
  profile = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    /* private mode or full storage */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useProfile(): Profile | null {
  return useSyncExternalStore(subscribe, () => profile, () => null);
}

export function createProfile(input: { name: string; avatar: string; grade: GradeId }) {
  emit({
    name: input.name.trim().slice(0, 20),
    avatar: input.avatar,
    grade: input.grade,
    topics: {},
    days: {},
  });
}

export function updateProfile(patch: Partial<Pick<Profile, "name" | "avatar" | "grade">>) {
  if (!profile) return;
  emit({
    ...profile,
    ...patch,
    name: patch.name === undefined ? profile.name : patch.name.trim().slice(0, 20),
  });
}

export function resetProgress() {
  if (!profile) return;
  emit({ ...profile, topics: {}, days: {} });
}

export function clearProfile() {
  emit(null);
}

export function recordSession(topicId: string, stars: number) {
  if (!profile) return;
  const key = todayKey();
  const previous = profile.topics[topicId];
  emit({
    ...profile,
    topics: {
      ...profile.topics,
      [topicId]: {
        stars: Math.max(previous?.stars ?? 0, stars),
        sessions: (previous?.sessions ?? 0) + 1,
      },
    },
    days: {
      ...profile.days,
      [key]: (profile.days[key] ?? 0) + 1,
    },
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

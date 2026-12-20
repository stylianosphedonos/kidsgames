import { useSyncExternalStore } from "react";
import { readGuard, waitMs, writeGuard } from "./guard";
import { hashSecret, randomToken, sameText } from "./secret";

// A school tablet keeps its teacher code on the device. Nothing is sent.

const KEY = "faros.school.v1";
const ITERATIONS = 600_000;
const FREE_TRIES = 5;
export const PIN_MIN = 6;
export const PIN_MAX = 8;

type Saved = {
  salt: string;
  hash: string;
  iterations: number;
};

function read(): Saved | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Saved> | null;
    if (!data || typeof data.salt !== "string" || typeof data.hash !== "string") return null;
    return {
      salt: data.salt,
      hash: data.hash,
      iterations: typeof data.iterations === "number" ? data.iterations : ITERATIONS,
    };
  } catch {
    return null;
  }
}

let saved = read();
let teacherReady = false;
const listeners = new Set<() => void>();

function write(next: Saved | null) {
  saved = next;
  if (!next) teacherReady = false;
  try {
    if (!next) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode or full storage */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function schoolOn(): boolean {
  return saved !== null;
}

export function useSchoolOn(): boolean {
  return useSyncExternalStore(subscribe, schoolOn, () => false);
}

export function pinShape(pin: string): boolean {
  return new RegExp(`^\\d{${PIN_MIN},${PIN_MAX}}$`).test(pin);
}

export function pinCheckShape(pin: string): boolean {
  return /^\d{4,8}$/.test(pin);
}

export async function setSchoolPin(pin: string): Promise<void> {
  if (!pinShape(pin)) throw new Error("school.pin");
  const salt = randomToken(16);
  write({ salt, hash: await hashSecret(pin, salt, ITERATIONS), iterations: ITERATIONS });
  teacherReady = true;
}

export async function checkSchoolPin(pin: string): Promise<"ok" | "wrong" | "locked"> {
  if (!saved) return "wrong";
  const lock = await readGuard();
  if (lock.pinUntil > Date.now()) return "locked";
  if (!pinCheckShape(pin)) return "wrong";
  const hash = await hashSecret(pin, saved.salt, saved.iterations);
  if (!sameText(hash, saved.hash)) {
    const fails = lock.pinFails + 1;
    const wait = waitMs(fails, FREE_TRIES);
    await writeGuard({ pinFails: fails, pinUntil: wait ? Date.now() + wait : 0 });
    return wait ? "locked" : "wrong";
  }
  await writeGuard({ pinFails: 0, pinUntil: 0 });
  teacherReady = true;
  return "ok";
}

export function clearSchool() {
  if (!teacherReady) throw new Error("school.pin");
  write(null);
}

export function schoolTeacherReady(): boolean {
  return teacherReady;
}

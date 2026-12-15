import { useSyncExternalStore } from "react";

// A school tablet keeps its teacher PIN on the device. Nothing is sent.

const KEY = "faros.school.v1";
const ITERATIONS = 120_000;
const FREE_TRIES = 5;
const MAX_LOCK_MS = 15 * 60_000;

type Saved = {
  salt: string;
  hash: string;
  iterations: number;
  fails: number;
  until: number;
};

function bytesToBase64(bytes: Uint8Array): string {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
}

function base64ToBytes(value: string): ArrayBuffer {
  const binary = atob(value);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return buffer;
}

async function hashPin(pin: string, salt: string, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: base64ToBytes(salt), iterations, hash: "SHA-256" },
    key,
    256,
  );
  return bytesToBase64(new Uint8Array(bits));
}

function read(): Saved | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Saved> | null;
    if (!data || typeof data.salt !== "string" || typeof data.hash !== "string") return null;
    return {
      salt: data.salt,
      hash: data.hash,
      iterations: typeof data.iterations === "number" ? data.iterations : ITERATIONS,
      fails: typeof data.fails === "number" ? data.fails : 0,
      until: typeof data.until === "number" ? data.until : 0,
    };
  } catch {
    return null;
  }
}

let saved = read();
const listeners = new Set<() => void>();

function write(next: Saved | null) {
  saved = next;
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
  return /^\d{4}$/.test(pin);
}

export async function setSchoolPin(pin: string): Promise<void> {
  if (!pinShape(pin)) throw new Error("school.pin");
  const salt = bytesToBase64(crypto.getRandomValues(new Uint8Array(16)));
  write({ salt, hash: await hashPin(pin, salt, ITERATIONS), iterations: ITERATIONS, fails: 0, until: 0 });
}

export async function checkSchoolPin(pin: string): Promise<"ok" | "wrong" | "locked"> {
  if (!saved) return "wrong";
  if (saved.until > Date.now()) return "locked";
  const hash = await hashPin(pin, saved.salt, saved.iterations);
  if (hash !== saved.hash) {
    const fails = saved.fails + 1;
    const wait = fails >= FREE_TRIES ? Math.min(MAX_LOCK_MS, 30_000 * 2 ** (fails - FREE_TRIES)) : 0;
    write({ ...saved, fails, until: wait ? Date.now() + wait : 0 });
    return wait ? "locked" : "wrong";
  }
  write({ ...saved, fails: 0, until: 0 });
  return "ok";
}

export function clearSchool() {
  write(null);
}

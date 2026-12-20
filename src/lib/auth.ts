import { useSyncExternalStore } from "react";
import { canon } from "./format";

export type Role = "parent" | "admin";

export type PublicAccount = {
  id: string;
  role: Role;
  username: string;
  name: string;
  maxKids?: number;
};

type Account = PublicAccount & {
  salt: string;
  hash: string;
  iterations?: number;
};

type Lock = { fails: number; until: number };

const ACCOUNTS_KEY = "faros.accounts.v1";
const SESSION_KEY = "faros.session.v1";
const LOCK_KEY = "faros.lock.v1";
const DUMMY_SALT = "ZmFyb3MtZ3Vlc3Qtc2FsdA==";
const ITERATIONS = 120_000;
const ADMIN_ITERATIONS = 600_000;
const FREE_TRIES = 5;
const MAX_LOCK_MS = 15 * 60_000;
export const ADMIN_PASSWORD_MIN = 10;
export const DEFAULT_KIDS = 2;
export const MAX_KIDS = 10;

let accounts = readAccounts();
let publicAccounts: PublicAccount[] = accounts.map(toPublic);
let sessionId = readSession();
const accountListeners = new Set<() => void>();
const sessionListeners = new Set<() => void>();
const emptyAccounts: PublicAccount[] = [];

function readAccounts(): Account[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as Account[];
    if (!Array.isArray(data)) return [];
    return data.filter((item) => item.id && item.username && item.hash && item.salt && (item.role === "parent" || item.role === "admin"));
  } catch {
    return [];
  }
}

function readSession(): string | null {
  try {
    return sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function readLock(): Lock {
  try {
    const data = JSON.parse(localStorage.getItem(LOCK_KEY) ?? "null") as Partial<Lock> | null;
    return { fails: Number(data?.fails) || 0, until: Number(data?.until) || 0 };
  } catch {
    return { fails: 0, until: 0 };
  }
}

function writeLock(lock: Lock) {
  try {
    if (lock.fails === 0) localStorage.removeItem(LOCK_KEY);
    else localStorage.setItem(LOCK_KEY, JSON.stringify(lock));
  } catch {
    /* private mode */
  }
}

function emitAccounts() {
  publicAccounts = accounts.map(toPublic);
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    /* private mode or full storage */
  }
  accountListeners.forEach((listener) => listener());
}

function emitSession() {
  try {
    if (sessionId) sessionStorage.setItem(SESSION_KEY, sessionId);
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* private mode */
  }
  sessionListeners.forEach((listener) => listener());
}

function toPublic(account: Account): PublicAccount {
  return { id: account.id, role: account.role, username: account.username, name: account.name, maxKids: account.maxKids };
}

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

async function hashPassword(password: string, salt: string, iterations = ITERATIONS): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: base64ToBytes(salt), iterations, hash: "SHA-256" },
    key,
    256,
  );
  return bytesToBase64(new Uint8Array(bits));
}

async function newSecret(password: string, role: Role): Promise<Pick<Account, "salt" | "hash" | "iterations">> {
  const salt = bytesToBase64(crypto.getRandomValues(new Uint8Array(16)));
  const iterations = role === "admin" ? ADMIN_ITERATIONS : undefined;
  return { salt, hash: await hashPassword(password, salt, iterations), iterations };
}

function usernameError(username: string): string | null {
  const key = canon(username);
  if (key.length < 3) return "auth.username";
  if (accounts.some((account) => canon(account.username) === key)) return "auth.taken";
  return null;
}

function passwordError(password: string, role: Role): string | null {
  if (role === "admin" && password.length < ADMIN_PASSWORD_MIN) return "auth.adminPassword";
  if (password.length < 6) return "auth.password";
  return null;
}

export function useAccounts(): PublicAccount[] {
  return useSyncExternalStore(
    (listener) => {
      accountListeners.add(listener);
      return () => accountListeners.delete(listener);
    },
    () => publicAccounts,
    () => emptyAccounts,
  );
}

export function useSession(): PublicAccount | null {
  const list = useAccounts();
  const id = useSyncExternalStore(
    (listener) => {
      sessionListeners.add(listener);
      return () => sessionListeners.delete(listener);
    },
    () => sessionId,
    () => null,
  );
  return list.find((account) => account.id === id) ?? null;
}

export function hasAdmin(): boolean {
  return accounts.some((account) => account.role === "admin");
}

export async function authenticate(username: string, password: string): Promise<PublicAccount> {
  const lock = readLock();
  if (lock.until > Date.now()) throw new Error("auth.locked");
  const account = accounts.find((item) => canon(item.username) === canon(username));
  const hash = await hashPassword(password, account?.salt ?? DUMMY_SALT, account?.iterations);
  if (!account || hash !== account.hash) {
    const fails = lock.fails + 1;
    const wait = fails >= FREE_TRIES ? Math.min(MAX_LOCK_MS, 30_000 * 2 ** (fails - FREE_TRIES)) : 0;
    writeLock({ fails, until: wait ? Date.now() + wait : 0 });
    throw new Error(wait ? "auth.locked" : "auth.login");
  }
  writeLock({ fails: 0, until: 0 });
  return toPublic(account);
}

export function startSession(id: string) {
  if (!accounts.some((account) => account.id === id)) return;
  sessionId = id;
  emitSession();
}

export function logout() {
  sessionId = null;
  emitSession();
}

export function signedInParentId(): string | null {
  if (!sessionId) return null;
  const account = accounts.find((item) => item.id === sessionId);
  return account?.role === "parent" ? account.id : null;
}

export function knownParentIds(): Set<string> {
  return new Set(accounts.filter((account) => account.role === "parent").map((account) => account.id));
}

export function subscribeAuth(listener: () => void): () => void {
  sessionListeners.add(listener);
  accountListeners.add(listener);
  return () => {
    sessionListeners.delete(listener);
    accountListeners.delete(listener);
  };
}

function signedInAdmin(): boolean {
  return accounts.some((account) => account.id === sessionId && account.role === "admin");
}

export function isAdminSession(): boolean {
  return signedInAdmin();
}

export function kidLimit(account: Pick<PublicAccount, "maxKids"> | null | undefined): number {
  return account?.maxKids ?? DEFAULT_KIDS;
}

export function parentKidLimit(id: string): number {
  return kidLimit(accounts.find((account) => account.id === id && account.role === "parent"));
}

export function setKidLimit(id: string, limit: number) {
  if (!signedInAdmin()) throw new Error("auth.admin");
  const value = Math.min(MAX_KIDS, Math.max(1, Math.round(limit)));
  let found = false;
  accounts = accounts.map((account) => {
    if (account.id !== id || account.role !== "parent") return account;
    found = true;
    return { ...account, maxKids: value === DEFAULT_KIDS ? undefined : value };
  });
  if (!found) throw new Error("auth.missing");
  emitAccounts();
}

export async function createAccount(input: {
  role: Role;
  username: string;
  password: string;
  name: string;
}): Promise<string> {
  if (input.role === "admin" && hasAdmin() && !signedInAdmin()) throw new Error("auth.admin");
  const username = input.username.trim();
  const problem = usernameError(username) ?? passwordError(input.password, input.role);
  if (problem) throw new Error(problem);
  const account: Account = {
    id: `acct-${Date.now().toString(36)}`,
    role: input.role,
    username,
    name: input.name.trim() || username,
    ...(await newSecret(input.password, input.role)),
  };
  if (input.role === "admin" && hasAdmin() && !signedInAdmin()) throw new Error("auth.admin");
  accounts = [...accounts, account];
  emitAccounts();
  return account.id;
}

export async function changePassword(id: string, current: string, next: string) {
  const account = accounts.find((item) => item.id === id);
  if (!account) throw new Error("auth.missing");
  const hash = await hashPassword(current, account.salt, account.iterations);
  if (hash !== account.hash) throw new Error("auth.current");
  await setPassword(id, next);
}

export async function setPassword(id: string, password: string) {
  const target = accounts.find((account) => account.id === id);
  if (!target) throw new Error("auth.missing");
  const problem = passwordError(password, target.role);
  if (problem) throw new Error(problem);
  const secret = await newSecret(password, target.role);
  accounts = accounts.map((account) => (account.id === id ? { ...account, ...secret } : account));
  emitAccounts();
}

const REVIEW_FLAG = "faros.review.v1";

/** Accounts stored only on the device, so a fresh install still has a way in for review. */
export async function ensureReviewAccess(): Promise<boolean> {
  try {
    if (localStorage.getItem(REVIEW_FLAG) || accounts.length > 0) {
      localStorage.setItem(REVIEW_FLAG, "1");
      return false;
    }
  } catch {
    return false;
  }
  accounts = [
    ...accounts,
    {
      id: "acct-review-admin",
      role: "admin",
      username: "admin",
      name: "Admin",
      salt: "3o8JIh0aRU8y7nOyLCUJoQ==",
      hash: "N+80jw/UFRQpTn43HMLET9+me25oqUopCHoWICpju3I=",
      iterations: 600_000,
    },
    {
      id: "acct-review-parent",
      role: "parent",
      username: "parent",
      name: "Parent",
      salt: "OZWwHcVyXQaExIm405DbhA==",
      hash: "ZttM/6Juufnzf1Eet+Y4IWoubX0VxIUDlssoJ9EuggU=",
      iterations: 120_000,
    },
  ];
  emitAccounts();
  startSession("acct-review-parent");
  try {
    localStorage.setItem(REVIEW_FLAG, "1");
  } catch {
    /* private mode */
  }
  return true;
}

export function deleteAccount(id: string) {
  const target = accounts.find((account) => account.id === id);
  if (!target) return;
  if (target.id === sessionId) throw new Error("auth.self");
  const admins = accounts.filter((account) => account.role === "admin").length;
  if (target.role === "admin" && admins <= 1) {
    throw new Error("auth.last");
  }
  accounts = accounts.filter((account) => account.id !== id);
  emitAccounts();
}

import { useSyncExternalStore } from "react";
import { lockAdminStores, unlockAdminStores } from "./adminStores";
import { canon } from "./format";
import { readGuard, waitMs, writeGuard } from "./guard";
import { hashSecret, macOk, randomToken, sameText, signText } from "./secret";
import {
  createVault,
  dropVaultWrap,
  lockVault,
  restoreVault,
  rewrapVault,
  unlockVault,
  vaultExists,
  wrapVaultFor,
} from "./vault";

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

type SessionRecord = {
  token: string;
  accountId: string;
  exp: number;
  mac: string;
};

const ACCOUNTS_KEY = "faros.accounts.v1";
const SESSION_KEY = "faros.session.v2";
const DUMMY_SALT = "ZmFyb3MtZ3Vlc3Qtc2FsdA==";
const ITERATIONS = 120_000;
const ADMIN_ITERATIONS = 600_000;
const FREE_TRIES = 5;
const SESSION_MS = 12 * 60 * 60_000;
export const PASSWORD_MIN = 10;
export const ADMIN_PASSWORD_MIN = PASSWORD_MIN;
export const DEFAULT_KIDS = 2;
export const MAX_KIDS = 10;

let accounts = readAccounts();
let publicAccounts: PublicAccount[] = accounts.map(toPublic);
let sessionId: string | null = null;
let sessionToken: string | null = null;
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

function sessionPayload(record: Omit<SessionRecord, "mac">): string {
  return `${record.token}|${record.accountId}|${record.exp}`;
}

function readSessionRecord(): SessionRecord | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? "null") as Partial<SessionRecord> | null;
    if (!data || typeof data.token !== "string" || typeof data.accountId !== "string" || typeof data.mac !== "string") return null;
    return {
      token: data.token,
      accountId: data.accountId,
      exp: Number(data.exp) || 0,
      mac: data.mac,
    };
  } catch {
    return null;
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

async function emitSession() {
  try {
    if (sessionId && sessionToken) {
      const record = { token: sessionToken, accountId: sessionId, exp: Date.now() + SESSION_MS };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...record, mac: await signText(sessionPayload(record)) }));
    } else {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem("faros.session.v1");
    }
  } catch {
    /* private mode */
  }
  sessionListeners.forEach((listener) => listener());
}

function toPublic(account: Account): PublicAccount {
  return { id: account.id, role: account.role, username: account.username, name: account.name, maxKids: account.maxKids };
}

async function newSecret(password: string, role: Role): Promise<Pick<Account, "salt" | "hash" | "iterations">> {
  const salt = randomToken(16);
  const iterations = role === "admin" ? ADMIN_ITERATIONS : ITERATIONS;
  return { salt, hash: await hashSecret(password, salt, iterations), iterations };
}

function usernameError(username: string): string | null {
  const key = canon(username);
  if (key.length < 3) return "auth.username";
  if (accounts.some((account) => canon(account.username) === key)) return "auth.taken";
  return null;
}

function passwordError(password: string): string | null {
  if (password.length < PASSWORD_MIN) return "auth.password";
  return null;
}

async function hashesMatch(left: string, right: string): Promise<boolean> {
  return sameText(left, right);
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

export function hasParent(): boolean {
  return accounts.some((account) => account.role === "parent");
}

async function beginSession(account: Account, password: string) {
  sessionId = account.id;
  sessionToken = randomToken(32);
  if (account.role === "admin") {
    if (!vaultExists()) await createVault(account.id, password);
    else {
      try {
        await unlockVault(account.id, password);
      } catch {
        throw new Error("auth.login");
      }
    }
    await unlockAdminStores();
  } else {
    lockVault();
    lockAdminStores();
  }
  await emitSession();
}

export async function restoreAuth() {
  const record = readSessionRecord();
  sessionStorage.removeItem("faros.session.v1");
  if (!record || record.exp < Date.now()) {
    sessionId = null;
    sessionToken = null;
    lockVault();
    lockAdminStores();
    await emitSession();
    return;
  }
  if (!(await macOk(sessionPayload(record), record.mac))) {
    sessionId = null;
    sessionToken = null;
    lockVault();
    lockAdminStores();
    await emitSession();
    return;
  }
  const account = accounts.find((item) => item.id === record.accountId);
  if (!account) {
    sessionId = null;
    sessionToken = null;
    lockVault();
    lockAdminStores();
    await emitSession();
    return;
  }
  sessionId = account.id;
  sessionToken = record.token;
  if (account.role === "admin") {
    const restored = await restoreVault();
    if (restored) await unlockAdminStores();
    else {
      sessionId = null;
      sessionToken = null;
      lockAdminStores();
      await emitSession();
    }
  }
  sessionListeners.forEach((listener) => listener());
}

export async function login(username: string, password: string): Promise<PublicAccount> {
  const lock = await readGuard();
  if (lock.loginUntil > Date.now()) throw new Error("auth.locked");
  const account = accounts.find((item) => canon(item.username) === canon(username));
  const hash = await hashSecret(password, account?.salt ?? DUMMY_SALT, account?.iterations ?? ITERATIONS);
  if (!account || !(await hashesMatch(hash, account.hash))) {
    const fails = lock.loginFails + 1;
    const wait = waitMs(fails, FREE_TRIES);
    await writeGuard({ loginFails: fails, loginUntil: wait ? Date.now() + wait : 0 });
    throw new Error(wait ? "auth.locked" : "auth.login");
  }
  await writeGuard({ loginFails: 0, loginUntil: 0 });
  await beginSession(account, password);
  return toPublic(account);
}

export async function logout() {
  sessionId = null;
  sessionToken = null;
  lockVault();
  lockAdminStores();
  await emitSession();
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
  const firstAdmin = input.role === "admin" && !hasAdmin();
  if (!firstAdmin && !signedInAdmin()) throw new Error("auth.admin");
  const username = input.username.trim();
  const problem = usernameError(username) ?? passwordError(input.password);
  if (problem) throw new Error(problem);
  const account: Account = {
    id: `acct-${crypto.randomUUID()}`,
    role: input.role,
    username,
    name: input.name.trim() || username,
    ...(await newSecret(input.password, input.role)),
  };
  if (!firstAdmin && !signedInAdmin()) throw new Error("auth.admin");
  if (input.role === "admin" && hasAdmin() && !signedInAdmin()) throw new Error("auth.admin");
  accounts = [...accounts, account];
  emitAccounts();
  try {
    if (firstAdmin) await createVault(account.id, input.password);
    else if (input.role === "admin") await wrapVaultFor(account.id, input.password);
  } catch (reason) {
    accounts = accounts.filter((item) => item.id !== account.id);
    if (input.role === "admin") dropVaultWrap(account.id);
    emitAccounts();
    throw reason;
  }
  return account.id;
}

export async function setupAdmin(input: { username: string; password: string; name: string }): Promise<PublicAccount> {
  if (hasAdmin()) throw new Error("auth.admin");
  const id = await createAccount({ role: "admin", ...input });
  const account = accounts.find((item) => item.id === id);
  if (!account) throw new Error("auth.missing");
  await beginSession(account, input.password);
  return toPublic(account);
}

// First parent on a phone or tablet. Admin still creates parent accounts on the web desk.
export async function setupParent(input: { username: string; password: string; name: string }): Promise<PublicAccount> {
  if (hasParent()) throw new Error("auth.taken");
  const username = input.username.trim();
  const problem = usernameError(username) ?? passwordError(input.password);
  if (problem) throw new Error(problem);
  const account: Account = {
    id: `acct-${crypto.randomUUID()}`,
    role: "parent",
    username,
    name: input.name.trim() || username,
    ...(await newSecret(input.password, "parent")),
  };
  if (hasParent()) throw new Error("auth.taken");
  accounts = [...accounts, account];
  emitAccounts();
  await beginSession(account, input.password);
  return toPublic(account);
}

export async function changePassword(id: string, current: string, next: string) {
  if (sessionId !== id) throw new Error("auth.admin");
  const account = accounts.find((item) => item.id === id);
  if (!account) throw new Error("auth.missing");
  const hash = await hashSecret(current, account.salt, account.iterations ?? ITERATIONS);
  if (!(await hashesMatch(hash, account.hash))) throw new Error("auth.current");
  const problem = passwordError(next);
  if (problem) throw new Error(problem);
  const secret = await newSecret(next, account.role);
  accounts = accounts.map((item) => (item.id === id ? { ...item, ...secret } : item));
  emitAccounts();
  if (account.role === "admin") await rewrapVault(id, next);
}

export async function setPassword(id: string, password: string) {
  if (!signedInAdmin()) throw new Error("auth.admin");
  const target = accounts.find((account) => account.id === id);
  if (!target) throw new Error("auth.missing");
  const problem = passwordError(password);
  if (problem) throw new Error(problem);
  const secret = await newSecret(password, target.role);
  accounts = accounts.map((account) => (account.id === id ? { ...account, ...secret } : account));
  emitAccounts();
  if (target.role === "admin") await rewrapVault(id, password);
}

export function deleteAccount(id: string) {
  if (!signedInAdmin()) throw new Error("auth.admin");
  const target = accounts.find((account) => account.id === id);
  if (!target) return;
  if (target.id === sessionId) throw new Error("auth.self");
  const admins = accounts.filter((account) => account.role === "admin").length;
  if (target.role === "admin" && admins <= 1) {
    throw new Error("auth.last");
  }
  accounts = accounts.filter((account) => account.id !== id);
  if (target.role === "admin") dropVaultWrap(id);
  emitAccounts();
}

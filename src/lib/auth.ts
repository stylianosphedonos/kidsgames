import { useSyncExternalStore } from "react";
import { canon } from "./format";

export type Role = "parent" | "admin";

export type PublicAccount = {
  id: string;
  role: Role;
  username: string;
  name: string;
};

type Account = PublicAccount & {
  salt: string;
  hash: string;
};

const ACCOUNTS_KEY = "faros.accounts.v1";
const SESSION_KEY = "faros.session.v1";
const DUMMY_SALT = "ZmFyb3MtZ3Vlc3Qtc2FsdA==";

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
  if (typeof sessionStorage === "undefined") return null;
  return sessionStorage.getItem(SESSION_KEY);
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
  return { id: account.id, role: account.role, username: account.username, name: account.name };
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

async function hashPassword(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: base64ToBytes(salt), iterations: 120_000, hash: "SHA-256" },
    key,
    256,
  );
  return bytesToBase64(new Uint8Array(bits));
}

function usernameError(username: string): string | null {
  const key = canon(username);
  if (key.length < 3) return "auth.username";
  if (accounts.some((account) => canon(account.username) === key)) return "auth.taken";
  return null;
}

function passwordError(password: string): string | null {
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
  const account = accounts.find((item) => canon(item.username) === canon(username));
  const hash = await hashPassword(password, account?.salt ?? DUMMY_SALT);
  if (!account || hash !== account.hash) {
    throw new Error("auth.login");
  }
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

export async function claimAdminSetup(code: string): Promise<void> {
  let response: Response;
  try {
    response = await fetch("/api/admin-setup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
  } catch {
    throw new Error("auth.setupLocked");
  }
  if (response.status === 403) throw new Error("auth.setup");
  if (!response.ok) throw new Error("auth.setupLocked");
}

export async function createAccount(input: {
  role: Role;
  username: string;
  password: string;
  name: string;
  setupCode?: string;
}): Promise<string> {
  if (input.role === "admin" && !hasAdmin()) {
    await claimAdminSetup(input.setupCode ?? "");
  }
  const username = input.username.trim();
  const problem = usernameError(username) ?? passwordError(input.password);
  if (problem) throw new Error(problem);
  const salt = bytesToBase64(crypto.getRandomValues(new Uint8Array(16)));
  const account: Account = {
    id: `acct-${Date.now().toString(36)}`,
    role: input.role,
    username,
    name: input.name.trim() || username,
    salt,
    hash: await hashPassword(input.password, salt),
  };
  accounts = [...accounts, account];
  emitAccounts();
  return account.id;
}

export async function changePassword(id: string, current: string, next: string) {
  const account = accounts.find((item) => item.id === id);
  if (!account) throw new Error("auth.missing");
  const hash = await hashPassword(current, account.salt);
  if (hash !== account.hash) throw new Error("auth.current");
  await setPassword(id, next);
}

export async function setPassword(id: string, password: string) {
  const problem = passwordError(password);
  if (problem) throw new Error(problem);
  const salt = bytesToBase64(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(password, salt);
  let found = false;
  accounts = accounts.map((account) => {
    if (account.id !== id) return account;
    found = true;
    return { ...account, salt, hash };
  });
  if (!found) throw new Error("auth.missing");
  emitAccounts();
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

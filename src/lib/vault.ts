import {
  asBuffer,
  bytesToBase64,
  exportAesKey,
  importAesKey,
  openJson,
  randomBytes,
  randomToken,
  sealJson,
  unwrapAesKey,
  wrapAesKey,
  base64ToBytes,
} from "./secret";

const VAULT_KEY = "faros.vault.v1";
const SESSION_VAULT = "faros.vault.session.v1";
const ITERATIONS = 600_000;

type Wrap = { salt: string; iv: string; wrapped: string; iterations: number };
type VaultFile = { wraps: Record<string, Wrap> };

let vaultKey: CryptoKey | null = null;
const listeners = new Set<() => void>();

function readFile(): VaultFile {
  try {
    const data = JSON.parse(localStorage.getItem(VAULT_KEY) ?? "null") as VaultFile | null;
    if (!data || typeof data.wraps !== "object" || data.wraps === null) return { wraps: {} };
    return { wraps: data.wraps };
  } catch {
    return { wraps: {} };
  }
}

function writeFile(file: VaultFile) {
  localStorage.setItem(VAULT_KEY, JSON.stringify(file));
}

function emit() {
  listeners.forEach((listener) => listener());
}

function rememberSessionKey(raw: ArrayBuffer | null) {
  try {
    if (!raw) sessionStorage.removeItem(SESSION_VAULT);
    else sessionStorage.setItem(SESSION_VAULT, bytesToBase64(new Uint8Array(raw)));
  } catch {
    /* private mode */
  }
}

export function vaultUnlocked(): boolean {
  return vaultKey !== null;
}

export function subscribeVault(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function vaultExists(): boolean {
  return Object.keys(readFile().wraps).length > 0;
}

export async function createVault(adminId: string, password: string): Promise<void> {
  const raw = randomBytes(32);
  const keyBytes = asBuffer(raw);
  const key = await importAesKey(keyBytes);
  const salt = randomToken(16);
  const wrap = await wrapAesKey(key, password, salt, ITERATIONS);
  writeFile({ wraps: { [adminId]: { salt, iterations: ITERATIONS, ...wrap } } });
  vaultKey = key;
  rememberSessionKey(keyBytes);
  emit();
}

export async function unlockVault(adminId: string, password: string): Promise<void> {
  const wrap = readFile().wraps[adminId];
  if (!wrap) throw new Error("auth.login");
  const key = await unwrapAesKey(wrap.wrapped, wrap.iv, password, wrap.salt, wrap.iterations);
  vaultKey = key;
  rememberSessionKey(await exportAesKey(key));
  emit();
}

export async function restoreVault(): Promise<boolean> {
  try {
    const stored = sessionStorage.getItem(SESSION_VAULT);
    if (!stored) return false;
    vaultKey = await importAesKey(base64ToBytes(stored));
    emit();
    return true;
  } catch {
    vaultKey = null;
    rememberSessionKey(null);
    return false;
  }
}

export async function wrapVaultFor(adminId: string, password: string): Promise<void> {
  if (!vaultKey) throw new Error("auth.admin");
  const salt = randomToken(16);
  const wrap = await wrapAesKey(vaultKey, password, salt, ITERATIONS);
  const file = readFile();
  file.wraps[adminId] = { salt, iterations: ITERATIONS, ...wrap };
  writeFile(file);
}

export async function rewrapVault(adminId: string, password: string): Promise<void> {
  await wrapVaultFor(adminId, password);
}

export function dropVaultWrap(adminId: string) {
  const file = readFile();
  delete file.wraps[adminId];
  writeFile(file);
}

export function lockVault() {
  vaultKey = null;
  rememberSessionKey(null);
  emit();
}

export async function sealStore(value: unknown): Promise<string> {
  if (!vaultKey) throw new Error("auth.admin");
  return sealJson(vaultKey, value);
}

export async function openStore<T>(raw: string): Promise<T> {
  if (!vaultKey) throw new Error("auth.admin");
  return openJson<T>(vaultKey, raw);
}

export function currentVaultKey(): CryptoKey | null {
  return vaultKey;
}

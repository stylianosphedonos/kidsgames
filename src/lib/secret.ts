const DEVICE_KEY = "faros.device.v1";

export function bytesToBase64(bytes: Uint8Array): string {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
}

export function base64ToBytes(value: string): ArrayBuffer {
  const binary = atob(value);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return buffer;
}

export function randomBytes(length: number): Uint8Array<ArrayBuffer> {
  return crypto.getRandomValues(new Uint8Array(length));
}

export function asBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

export function randomToken(length = 32): string {
  return bytesToBase64(randomBytes(length));
}

export function sameText(left: string, right: string): boolean {
  const a = new TextEncoder().encode(left);
  const b = new TextEncoder().encode(right);
  const length = Math.max(a.length, b.length);
  let diff = a.length === b.length ? 0 : 1;
  for (let index = 0; index < length; index += 1) {
    diff |= (a[index] ?? 0) ^ (b[index] ?? 0);
  }
  return diff === 0;
}

function deviceSecret(): Uint8Array {
  try {
    const stored = localStorage.getItem(DEVICE_KEY);
    if (stored) return new Uint8Array(base64ToBytes(stored));
  } catch {
    /* private mode */
  }
  const next = randomBytes(32);
  try {
    localStorage.setItem(DEVICE_KEY, bytesToBase64(next));
  } catch {
    /* private mode */
  }
  return next;
}

async function hmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", asBuffer(deviceSecret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function signText(value: string): Promise<string> {
  const mac = await crypto.subtle.sign("HMAC", await hmacKey(), new TextEncoder().encode(value));
  return bytesToBase64(new Uint8Array(mac));
}

export async function macOk(value: string, mac: string): Promise<boolean> {
  try {
    return sameText(await signText(value), mac);
  } catch {
    return false;
  }
}

export async function hashSecret(secret: string, salt: string, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: base64ToBytes(salt), iterations, hash: "SHA-256" },
    key,
    256,
  );
  return bytesToBase64(new Uint8Array(bits));
}

async function passwordKey(password: string, salt: string, iterations: number): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: base64ToBytes(salt), iterations, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt", "wrapKey", "unwrapKey"],
  );
}

export async function importAesKey(raw: ArrayBuffer): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", raw, "AES-GCM", true, ["encrypt", "decrypt"]);
}

export async function exportAesKey(key: CryptoKey): Promise<ArrayBuffer> {
  return crypto.subtle.exportKey("raw", key);
}

export async function wrapAesKey(key: CryptoKey, password: string, salt: string, iterations: number): Promise<{ iv: string; wrapped: string }> {
  const iv = randomBytes(12);
  const wrapping = await passwordKey(password, salt, iterations);
  const wrapped = await crypto.subtle.wrapKey("raw", key, wrapping, { name: "AES-GCM", iv: asBuffer(iv) });
  return { iv: bytesToBase64(iv), wrapped: bytesToBase64(new Uint8Array(wrapped)) };
}

export async function unwrapAesKey(
  wrapped: string,
  iv: string,
  password: string,
  salt: string,
  iterations: number,
): Promise<CryptoKey> {
  const wrapping = await passwordKey(password, salt, iterations);
  return crypto.subtle.unwrapKey(
    "raw",
    base64ToBytes(wrapped),
    wrapping,
    { name: "AES-GCM", iv: new Uint8Array(base64ToBytes(iv)) },
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"],
  );
}

export type SealedBlob = { v: 1; iv: string; data: string };

export function isSealedBlob(value: unknown): value is SealedBlob {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as SealedBlob).v === 1 &&
    typeof (value as SealedBlob).iv === "string" &&
    typeof (value as SealedBlob).data === "string"
  );
}

export async function sealJson(key: CryptoKey, value: unknown): Promise<string> {
  const iv = randomBytes(12);
  const encoded = new TextEncoder().encode(JSON.stringify(value));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv: asBuffer(iv) }, key, encoded);
  return JSON.stringify({ v: 1, iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(data)) } satisfies SealedBlob);
}

export async function openJson<T>(key: CryptoKey, raw: string): Promise<T> {
  const blob = JSON.parse(raw) as unknown;
  if (!isSealedBlob(blob)) throw new Error("sealed");
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(base64ToBytes(blob.iv)) },
    key,
    base64ToBytes(blob.data),
  );
  return JSON.parse(new TextDecoder().decode(plain)) as T;
}

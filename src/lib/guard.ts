import { macOk, signText } from "./secret";

export type GuardState = {
  loginFails: number;
  loginUntil: number;
  pinFails: number;
  pinUntil: number;
  grownFails: number;
  grownUntil: number;
};

const KEY = "faros.guard.v1";
const MIRROR = "faros.guard.v1.mirror";
const MAX_LOCK_MS = 15 * 60_000;

const empty: GuardState = {
  loginFails: 0,
  loginUntil: 0,
  pinFails: 0,
  pinUntil: 0,
  grownFails: 0,
  grownUntil: 0,
};

let memory: GuardState = { ...empty };

function lockedNow(): GuardState {
  const until = Date.now() + MAX_LOCK_MS;
  return { loginFails: 5, loginUntil: until, pinFails: 5, pinUntil: until, grownFails: 3, grownUntil: until };
}

function parse(raw: string | null): (GuardState & { mac: string }) | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<GuardState> & { mac?: string };
    if (!data || typeof data.mac !== "string") return null;
    return {
      loginFails: Number(data.loginFails) || 0,
      loginUntil: Number(data.loginUntil) || 0,
      pinFails: Number(data.pinFails) || 0,
      pinUntil: Number(data.pinUntil) || 0,
      grownFails: Number(data.grownFails) || 0,
      grownUntil: Number(data.grownUntil) || 0,
      mac: data.mac,
    };
  } catch {
    return null;
  }
}

function payload(state: GuardState): string {
  return JSON.stringify({
    loginFails: state.loginFails,
    loginUntil: state.loginUntil,
    pinFails: state.pinFails,
    pinUntil: state.pinUntil,
    grownFails: state.grownFails,
    grownUntil: state.grownUntil,
  });
}

async function readStored(): Promise<GuardState> {
  if (typeof localStorage === "undefined") return { ...empty };
  try {
    const left = localStorage.getItem(KEY);
    const right = localStorage.getItem(MIRROR);
    if (!left && !right) return { ...empty };
    if (!left || !right || left !== right) return lockedNow();
    const parsed = parse(left);
    if (!parsed) return lockedNow();
    const { mac, ...state } = parsed;
    if (!(await macOk(payload(state), mac))) return lockedNow();
    return state;
  } catch {
    return lockedNow();
  }
}

async function writeStored(state: GuardState) {
  memory = { ...state };
  try {
    const mac = await signText(payload(state));
    const raw = JSON.stringify({ ...state, mac });
    localStorage.setItem(KEY, raw);
    localStorage.setItem(MIRROR, raw);
  } catch {
    /* private mode */
  }
}

export async function readGuard(): Promise<GuardState> {
  const stored = await readStored();
  memory = {
    loginFails: Math.max(memory.loginFails, stored.loginFails),
    loginUntil: Math.max(memory.loginUntil, stored.loginUntil),
    pinFails: Math.max(memory.pinFails, stored.pinFails),
    pinUntil: Math.max(memory.pinUntil, stored.pinUntil),
    grownFails: Math.max(memory.grownFails, stored.grownFails),
    grownUntil: Math.max(memory.grownUntil, stored.grownUntil),
  };
  return { ...memory };
}

export async function writeGuard(patch: Partial<GuardState>) {
  const current = await readGuard();
  await writeStored({ ...current, ...patch });
}

export function waitMs(fails: number, freeTries: number): number {
  if (fails < freeTries) return 0;
  return Math.min(MAX_LOCK_MS, 30_000 * 2 ** (fails - freeTries));
}

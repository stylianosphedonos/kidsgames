import { useSyncExternalStore } from "react";
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { financeState, paidOn, subscribeFinance, type FinanceState, type Invoice } from "./finance";
import { isSealedBlob } from "./secret";
import { openStore, sealStore, vaultUnlocked } from "./vault";
import { todayKey } from "./format";
import type { Message, Student } from "./homework";
import { fill, t, type Copy, type Locale } from "./i18n";

// Invoice notices and payment reminders to parents. Like homework, the app never
// sends on its own: it works out what is due each day, and on a phone or tablet it
// raises a local alert so the admin can send them with one tap each.

export type Schedule = {
  on: boolean;
  before: number;
  every: number;
  max: number;
  alert: boolean;
  hour: number;
};

export type Notice = { sent: string; reminders: string[] };

export type Due = { invoice: Invoice; kind: "invoice" | "reminder"; left: number; overdue: boolean; count: number };

type Store = { schedule: Schedule; links: Record<string, string>; notices: Record<string, Notice> };

const KEY = "faros.reminders.v1";
const ALERT_FIRST_ID = 7100;
const ALERT_SLOTS = 20;
const ALERT_HORIZON_DAYS = 90;

export const DEFAULT_SCHEDULE: Schedule = { on: true, before: 3, every: 7, max: 3, alert: false, hour: 9 };
const empty: Store = { schedule: DEFAULT_SCHEDULE, links: {}, notices: {} };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function int(value: unknown, min: number, max: number, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback;
}

function isDay(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function asSchedule(value: unknown): Schedule {
  if (!isRecord(value)) return DEFAULT_SCHEDULE;
  return {
    on: value.on !== false,
    before: int(value.before, 0, 30, DEFAULT_SCHEDULE.before),
    every: int(value.every, 0, 60, DEFAULT_SCHEDULE.every),
    max: int(value.max, 1, 10, DEFAULT_SCHEDULE.max),
    alert: value.alert === true,
    hour: int(value.hour, 6, 21, DEFAULT_SCHEDULE.hour),
  };
}

function parseStore(data: unknown): Store {
  if (!isRecord(data) || isSealedBlob(data)) return empty;
  try {
    if (!isRecord(data)) return empty;
    const links: Record<string, string> = {};
    if (isRecord(data.links)) {
      for (const [childId, studentId] of Object.entries(data.links)) if (typeof studentId === "string") links[childId] = studentId;
    }
    const notices: Record<string, Notice> = {};
    if (isRecord(data.notices)) {
      for (const [invoiceId, row] of Object.entries(data.notices)) {
        if (!isRecord(row)) continue;
        notices[invoiceId] = {
          sent: isDay(row.sent) ? row.sent : "",
          reminders: Array.isArray(row.reminders) ? row.reminders.filter(isDay) : [],
        };
      }
    }
    return { schedule: asSchedule(data.schedule), links, notices };
  } catch {
    return empty;
  }
}

let store = empty;
const listeners = new Set<() => void>();

async function persist() {
  if (!vaultUnlocked()) throw new Error("auth.admin");
  localStorage.setItem(KEY, await sealStore(store));
}

function emit(next: Store) {
  store = next;
  void persist().catch(() => {
    /* private mode or full storage */
  });
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function guard() {
  if (!vaultUnlocked()) throw new Error("auth.admin");
}

export async function unlockReminders() {
  if (typeof localStorage === "undefined" || !vaultUnlocked()) {
    store = empty;
    listeners.forEach((listener) => listener());
    return;
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) store = empty;
    else {
      const data = JSON.parse(raw) as unknown;
      store = isSealedBlob(data) ? parseStore(await openStore(raw)) : parseStore(data);
      if (!isSealedBlob(data)) await persist();
    }
  } catch {
    store = empty;
  }
  listeners.forEach((listener) => listener());
}

export function lockReminders() {
  store = empty;
  listeners.forEach((listener) => listener());
}

export function useReminders(): Store {
  return useSyncExternalStore(subscribe, () => store, () => empty);
}

export function saveSchedule(patch: Partial<Schedule>) {
  guard();
  emit({ ...store, schedule: asSchedule({ ...store.schedule, ...patch }) });
}

export function linkContact(childId: string, studentId: string) {
  guard();
  const { [childId]: _old, ...rest } = store.links;
  emit({ ...store, links: studentId ? { ...rest, [childId]: studentId } : rest });
}

export function markSent(invoiceId: string, kind: Due["kind"], day = todayKey()) {
  guard();
  const live = new Set(financeState().invoices.map((row) => row.id));
  const notices = Object.fromEntries(Object.entries(store.notices).filter(([id]) => live.has(id)));
  const current = notices[invoiceId] ?? { sent: "", reminders: [] };
  notices[invoiceId] =
    kind === "invoice" || !current.sent ? { ...current, sent: current.sent || day } : { ...current, reminders: [...current.reminders, day] };
  emit({ ...store, notices });
}

function nameKey(value: string): string {
  return value.trim().toLocaleLowerCase().replace(/\s+/g, " ");
}

// An explicit link wins; otherwise a contact card with the same name, if there is exactly one.
export function contactFor(childId: string, childName: string, students: Student[], links = store.links): Student | undefined {
  const linked = links[childId];
  if (linked) return students.find((row) => row.id === linked);
  const key = nameKey(childName);
  if (!key) return undefined;
  const matches = students.filter((row) => nameKey(row.name) === key);
  return matches.length === 1 ? matches[0] : undefined;
}

function addDays(day: string, count: number): string {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, date + count)).toISOString().slice(0, 10);
}

export function reminderDates(invoice: Invoice, schedule: Schedule): string[] {
  if (!schedule.on || !isDay(invoice.due)) return [];
  const dates: string[] = [];
  if (schedule.before > 0) dates.push(addDays(invoice.due, -schedule.before));
  dates.push(invoice.due);
  if (schedule.every > 0) {
    for (let step = 1; step <= schedule.max; step += 1) dates.push(addDays(invoice.due, step * schedule.every));
  }
  return dates;
}

function lastContact(notice: Notice): string {
  return [notice.sent, ...notice.reminders].reduce((latest, day) => (day > latest ? day : latest), "");
}

// The next day a reminder falls due for an invoice that was already sent, or "" when none is left.
function nextReminder(invoice: Invoice, notice: Notice, schedule: Schedule): string {
  if (!notice.sent || notice.reminders.length >= schedule.max) return "";
  const last = lastContact(notice);
  return reminderDates(invoice, schedule).find((day) => day > last) ?? "";
}

export function dueList(state: FinanceState, reminders: Store, today = todayKey()): Due[] {
  const out: Due[] = [];
  for (const invoice of state.invoices) {
    const left = invoice.amount - paidOn(state, invoice);
    if (left <= 0) continue;
    const notice = reminders.notices[invoice.id] ?? { sent: "", reminders: [] };
    const overdue = invoice.due < today;
    if (!notice.sent) {
      out.push({ invoice, kind: "invoice", left, overdue, count: 0 });
      continue;
    }
    const next = nextReminder(invoice, notice, reminders.schedule);
    if (next && next <= today) out.push({ invoice, kind: "reminder", left, overdue, count: notice.reminders.length + 1 });
  }
  return out.sort((left, right) => left.invoice.due.localeCompare(right.invoice.due) || left.invoice.number.localeCompare(right.invoice.number));
}

export function nextReminderOf(state: FinanceState, invoice: Invoice, reminders: Store): string {
  if (invoice.amount - paidOn(state, invoice) <= 0) return "";
  return nextReminder(invoice, reminders.notices[invoice.id] ?? { sent: "", reminders: [] }, reminders.schedule);
}

export type Brand = Pick<FinanceState, "school" | "bank" | "phone" | "email">;

export function composeInvoiceMessage(
  due: Due,
  contact: Student | undefined,
  child: string,
  copy: Copy,
  locale: Locale,
  brand: Brand,
  fmt: (value: number) => string,
): Message {
  const { invoice, left } = due;
  const date = new Intl.DateTimeFormat(locale === "el" ? "el-CY" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${invoice.due}T00:00:00Z`),
  );
  const values = { kid: child, number: invoice.number, description: invoice.description, date, amount: fmt(invoice.amount), left: fmt(left) };
  const lines: string[] = [contact?.parent ? fill(copy.hwMsgHello, { parent: contact.parent }) : copy.hwMsgHelloPlain, ""];
  if (due.kind === "invoice") {
    lines.push(fill(copy.remMsgNew, values), "", fill(copy.remMsgNumber, values), fill(copy.remMsgAmount, values));
    if (left < invoice.amount) lines.push(fill(copy.remMsgLeft, values));
    lines.push(fill(due.overdue ? copy.remMsgWasDue : copy.remMsgDue, values));
  } else {
    lines.push(fill(due.overdue ? copy.remMsgOverdue : copy.remMsgSoon, values), "", fill(copy.remMsgNumber, values), fill(copy.remMsgLeft, values));
    lines.push("", copy.remMsgIgnore);
  }
  if (brand.bank) lines.push("", copy.remMsgBank, brand.bank);
  const sign = [brand.school, brand.phone, brand.email].filter(Boolean);
  if (sign.length > 0) lines.push("", ...sign);
  const subject = due.kind === "invoice" ? copy.remMsgSubjectNew : copy.remMsgSubjectReminder;
  return { subject: fill(subject, values), body: lines.join("\n") };
}

export function alertsSupported(): boolean {
  return Capacitor.isNativePlatform();
}

export async function enableAlerts(): Promise<boolean> {
  if (!alertsSupported()) return false;
  const status = await LocalNotifications.checkPermissions();
  if (status.display === "granted") return true;
  const asked = await LocalNotifications.requestPermissions();
  return asked.display === "granted";
}

// Days ahead on which at least one reminder falls due, with how many.
function upcoming(state: FinanceState, reminders: Store, today: string): Map<string, number> {
  const horizon = addDays(today, ALERT_HORIZON_DAYS);
  const days = new Map<string, number>();
  const pendingToday = dueList(state, reminders, today).filter((row) => row.kind === "reminder").length;
  if (pendingToday > 0) days.set(today, pendingToday);
  for (const invoice of state.invoices) {
    const next = nextReminderOf(state, invoice, reminders);
    if (!next || next <= today || next > horizon) continue;
    days.set(next, (days.get(next) ?? 0) + 1);
  }
  return days;
}

async function scheduleAlerts() {
  const ids = Array.from({ length: ALERT_SLOTS }, (_, index) => ({ id: ALERT_FIRST_ID + index }));
  await LocalNotifications.cancel({ notifications: ids });
  const { schedule } = store;
  if (!schedule.on || !schedule.alert) return;
  if ((await LocalNotifications.checkPermissions()).display !== "granted") return;
  const now = new Date();
  const copy = t();
  const notifications = [...upcoming(financeState(), store, todayKey(now)).entries()]
    .map(([day, count]) => {
      const [year, month, date] = day.split("-").map(Number);
      return { day, count, at: new Date(year, month - 1, date, schedule.hour) };
    })
    .filter((row) => row.at > now)
    .sort((left, right) => left.at.getTime() - right.at.getTime())
    .slice(0, ALERT_SLOTS)
    .map((row, index) => ({
      id: ALERT_FIRST_ID + index,
      title: copy.remAlertTitle,
      body: fill(row.count === 1 ? copy.remAlertOne : copy.remAlertMany, { count: row.count }),
      schedule: { at: row.at, allowWhileIdle: true },
    }));
  if (notifications.length > 0) await LocalNotifications.schedule({ notifications });
}

let timer: ReturnType<typeof setTimeout> | undefined;

function queueAlerts() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    scheduleAlerts().catch(() => {
      /* notifications are a convenience; the in-app list still shows what is due */
    });
  }, 500);
}

export function startReminderAlerts() {
  if (!alertsSupported()) return;
  subscribeFinance(queueAlerts);
  subscribe(queueAlerts);
  queueAlerts();
}

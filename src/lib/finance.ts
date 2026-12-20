import { useSyncExternalStore } from "react";
import { todayKey } from "./format";
import type { Copy } from "./i18n";
import { isSealedBlob } from "./secret";
import { openStore, sealStore, vaultUnlocked } from "./vault";

// School fees ledger. Amounts are whole cents so totals never drift.

export type Method = "cash" | "card" | "bank" | "cheque";
export type InvoiceKind = "tuition" | "other";
export type InvoiceStatus = "paid" | "partial" | "unpaid" | "overdue";

export type Invoice = {
  id: string;
  number: string;
  childId: string;
  childName: string;
  kind: InvoiceKind;
  period: string;
  issued: string;
  due: string;
  description: string;
  amount: number;
};

export type Payment = {
  id: string;
  receipt: string;
  childId: string;
  childName: string;
  date: string;
  amount: number;
  method: Method;
  invoiceId?: string;
  note: string;
};

export type Branding = {
  logo: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  taxId: string;
  bank: string;
  footer: string;
  accent: string;
};

export type FinanceSettings = Branding & {
  school: string;
  currency: string;
  monthlyFee: number;
  dueDay: number;
};

type Store = FinanceSettings & {
  nextInvoice: number;
  nextReceipt: number;
  invoices: Invoice[];
  payments: Payment[];
};

export type Totals = { invoiced: number; paid: number; unpaid: number; collected: number; overdue: number };

export type Period = { year: number; month: number | null };

export type LedgerRow = {
  date: string;
  ref: string;
  description: string;
  method?: Method;
  debit: number;
  credit: number;
  balance: number;
};

const KEY = "faros.finance.v1";
const METHODS: Method[] = ["cash", "card", "bank", "cheque"];
export const LOGO_LIMIT = 400_000;
export const DEFAULT_ACCENT = "#0e7c6b";

const BRAND_LIMITS: Record<Exclude<keyof Branding, "logo" | "accent">, number> = {
  address: 200,
  phone: 40,
  email: 80,
  website: 80,
  taxId: 40,
  bank: 200,
  footer: 300,
};

const empty: Store = {
  logo: "",
  address: "",
  phone: "",
  email: "",
  website: "",
  taxId: "",
  bank: "",
  footer: "",
  accent: DEFAULT_ACCENT,
  school: "",
  currency: "EUR",
  monthlyFee: 0,
  dueDay: 10,
  nextInvoice: 1,
  nextReceipt: 1,
  invoices: [],
  payments: [],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cents(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? Math.round(value) : 0;
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asLogo(value: unknown): string {
  const raw = text(value);
  return /^data:image\/(png|jpeg|webp);base64,/.test(raw) && raw.length <= LOGO_LIMIT ? raw : "";
}

function asAccent(value: unknown): string {
  const raw = text(value);
  return /^#[0-9a-f]{6}$/i.test(raw) ? raw.toLowerCase() : DEFAULT_ACCENT;
}

function readBranding(data: Record<string, unknown>): Branding {
  const fields = Object.fromEntries(
    Object.entries(BRAND_LIMITS).map(([key, limit]) => [key, text(data[key]).slice(0, limit)]),
  ) as Omit<Branding, "logo" | "accent">;
  return { ...fields, logo: asLogo(data.logo), accent: asAccent(data.accent) };
}

function asInvoice(value: unknown): Invoice | null {
  if (!isRecord(value) || !text(value.id) || !text(value.childId) || !/^\d{4}-\d{2}$/.test(text(value.period))) return null;
  return {
    id: text(value.id),
    number: text(value.number),
    childId: text(value.childId),
    childName: text(value.childName),
    kind: value.kind === "other" ? "other" : "tuition",
    period: text(value.period),
    issued: text(value.issued) || `${text(value.period)}-01`,
    due: text(value.due) || `${text(value.period)}-01`,
    description: text(value.description),
    amount: cents(value.amount),
  };
}

function asPayment(value: unknown): Payment | null {
  if (!isRecord(value) || !text(value.id) || !text(value.childId) || !/^\d{4}-\d{2}-\d{2}$/.test(text(value.date))) return null;
  return {
    id: text(value.id),
    receipt: text(value.receipt),
    childId: text(value.childId),
    childName: text(value.childName),
    date: text(value.date),
    amount: cents(value.amount),
    method: METHODS.includes(value.method as Method) ? (value.method as Method) : "cash",
    invoiceId: text(value.invoiceId) || undefined,
    note: text(value.note),
  };
}

function parseStore(data: unknown): Store {
  if (!isRecord(data)) return empty;
  try {
    const invoices = Array.isArray(data.invoices) ? data.invoices.map(asInvoice).filter((row) => row !== null) : [];
    const payments = Array.isArray(data.payments) ? data.payments.map(asPayment).filter((row) => row !== null) : [];
    return {
      ...readBranding(data),
      school: text(data.school),
      currency: /^[A-Z]{3}$/.test(text(data.currency)) ? text(data.currency) : "EUR",
      monthlyFee: Math.max(0, cents(data.monthlyFee)),
      dueDay: Math.min(28, Math.max(1, cents(data.dueDay) || 10)),
      nextInvoice: Math.max(invoices.length + 1, cents(data.nextInvoice) || 1),
      nextReceipt: Math.max(payments.length + 1, cents(data.nextReceipt) || 1),
      invoices,
      payments,
    };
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

export async function unlockFinance() {
  if (typeof localStorage === "undefined" || !vaultUnlocked()) {
    store = empty;
    listeners.forEach((listener) => listener());
    return;
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      store = empty;
    } else {
      const data = JSON.parse(raw) as unknown;
      store = isSealedBlob(data) ? parseStore(await openStore(raw)) : parseStore(data);
      if (!isSealedBlob(data)) await persist();
    }
  } catch {
    store = empty;
  }
  listeners.forEach((listener) => listener());
}

export function lockFinance() {
  store = empty;
  listeners.forEach((listener) => listener());
}

function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`;
}

function serial(prefix: string, date: string, count: number): string {
  return `${prefix}-${date.slice(0, 4)}-${String(count).padStart(4, "0")}`;
}

export type FinanceState = Store;

export function useFinance(): Store {
  return useSyncExternalStore(subscribe, () => store, () => empty);
}

export function financeState(): Store {
  return store;
}

export function subscribeFinance(listener: () => void): () => void {
  return subscribe(listener);
}

export function parseAmount(value: string): number | null {
  const clean = value.trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  return Math.round(Number(clean) * 100);
}

export function amountInput(value: number): string {
  return value ? (value / 100).toFixed(2) : "";
}

export function dueFor(period: string, dueDay = store.dueDay): string {
  return `${period}-${String(dueDay).padStart(2, "0")}`;
}

export function methodLabel(method: Method, t: Copy): string {
  return { cash: t.finCash, card: t.finCard, bank: t.finBank, cheque: t.finCheque }[method];
}

export function saveSettings(patch: Partial<FinanceSettings>) {
  guard();
  if (patch.logo && !asLogo(patch.logo)) throw new Error("fin.logo");
  const branding = readBranding({ ...store, ...patch });
  emit({
    ...store,
    ...Object.fromEntries(Object.entries(branding).map(([key, value]) => [key, typeof value === "string" ? value.trim() : value])),
    school: patch.school === undefined ? store.school : patch.school.trim().slice(0, 80),
    currency: patch.currency && /^[A-Z]{3}$/.test(patch.currency) ? patch.currency : store.currency,
    monthlyFee: patch.monthlyFee === undefined ? store.monthlyFee : Math.max(0, Math.round(patch.monthlyFee)),
    dueDay: patch.dueDay === undefined ? store.dueDay : Math.min(28, Math.max(1, Math.round(patch.dueDay))),
  });
}

type InvoiceInput = Pick<Invoice, "childId" | "childName" | "kind" | "period" | "due" | "description" | "amount">;

// Invoices for a past month are dated to that month so statements read in order.
function issueDate(period: string): string {
  const today = todayKey();
  const start = `${period}-01`;
  return start < today ? start : today;
}

function checkInvoice(input: InvoiceInput) {
  if (!input.childId) throw new Error("fin.child");
  if (!/^\d{4}-\d{2}$/.test(input.period)) throw new Error("fin.period");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.due)) throw new Error("fin.date");
  if (!Number.isInteger(input.amount) || input.amount <= 0) throw new Error("fin.amount");
}

export function addInvoice(input: InvoiceInput): Invoice {
  guard();
  checkInvoice(input);
  const issued = issueDate(input.period);
  const invoice: Invoice = {
    ...input,
    id: newId("inv"),
    number: serial("INV", issued, store.nextInvoice),
    issued,
    description: input.description.trim().slice(0, 120),
  };
  emit({ ...store, nextInvoice: store.nextInvoice + 1, invoices: [...store.invoices, invoice] });
  return invoice;
}

export function billTuition(
  children: { id: string; name: string }[],
  input: Pick<Invoice, "period" | "due" | "description" | "amount">,
): number {
  guard();
  const billed = new Set(store.invoices.filter((row) => row.kind === "tuition" && row.period === input.period).map((row) => row.childId));
  const issued = issueDate(input.period);
  let next = store.nextInvoice;
  const added: Invoice[] = [];
  for (const child of children) {
    if (billed.has(child.id)) continue;
    const row: InvoiceInput = { ...input, childId: child.id, childName: child.name, kind: "tuition" };
    checkInvoice(row);
    added.push({ ...row, id: newId("inv"), number: serial("INV", issued, next), issued, description: input.description.trim().slice(0, 120) });
    next += 1;
  }
  if (added.length > 0) emit({ ...store, nextInvoice: next, invoices: [...store.invoices, ...added] });
  return added.length;
}

export function deleteInvoice(id: string) {
  guard();
  emit({
    ...store,
    invoices: store.invoices.filter((row) => row.id !== id),
    payments: store.payments.map((row) => (row.invoiceId === id ? { ...row, invoiceId: undefined } : row)),
  });
}

export function addPayment(input: Omit<Payment, "id" | "receipt">): Payment {
  guard();
  if (!input.childId) throw new Error("fin.child");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) throw new Error("fin.date");
  if (!Number.isInteger(input.amount) || input.amount <= 0) throw new Error("fin.amount");
  const invoice = input.invoiceId ? store.invoices.find((row) => row.id === input.invoiceId) : undefined;
  if (input.invoiceId && invoice?.childId !== input.childId) throw new Error("fin.invoice");
  const payment: Payment = {
    ...input,
    id: newId("pay"),
    receipt: serial("RC", input.date, store.nextReceipt),
    note: input.note.trim().slice(0, 120),
  };
  emit({ ...store, nextReceipt: store.nextReceipt + 1, payments: [...store.payments, payment] });
  return payment;
}

export function deletePayment(id: string) {
  guard();
  emit({ ...store, payments: store.payments.filter((row) => row.id !== id) });
}

let allocatedFor: Store | null = null;
let allocation = new Map<string, number>();
let credits = new Map<string, number>();

function byDue(left: Invoice, right: Invoice): number {
  return left.due.localeCompare(right.due) || left.number.localeCompare(right.number);
}

// Linked payments settle their own invoice; the rest settles the oldest open invoices first.
function allocate(state: Store) {
  if (allocatedFor === state) return;
  allocatedFor = state;
  allocation = new Map();
  credits = new Map();
  const childIds = new Set([...state.invoices.map((row) => row.childId), ...state.payments.map((row) => row.childId)]);
  for (const childId of childIds) {
    const invoices = state.invoices.filter((row) => row.childId === childId).sort(byDue);
    const open = new Map(invoices.map((row) => [row.id, row.amount]));
    let pool = 0;
    const payments = state.payments.filter((row) => row.childId === childId).sort((left, right) => left.date.localeCompare(right.date));
    for (const payment of payments) {
      const left = payment.invoiceId ? open.get(payment.invoiceId) : undefined;
      if (left === undefined) {
        pool += payment.amount;
        continue;
      }
      const used = Math.min(left, payment.amount);
      open.set(payment.invoiceId!, left - used);
      pool += payment.amount - used;
    }
    for (const invoice of invoices) {
      const left = open.get(invoice.id) ?? 0;
      const used = Math.min(left, pool);
      open.set(invoice.id, left - used);
      pool -= used;
      allocation.set(invoice.id, invoice.amount - (left - used));
    }
    credits.set(childId, pool);
  }
}

export function paidOn(state: Store, invoice: Invoice): number {
  allocate(state);
  return allocation.get(invoice.id) ?? 0;
}

export function creditOf(state: Store, childId: string): number {
  allocate(state);
  return credits.get(childId) ?? 0;
}

export function statusOf(state: Store, invoice: Invoice, today = todayKey()): InvoiceStatus {
  const paid = paidOn(state, invoice);
  if (paid >= invoice.amount) return "paid";
  if (invoice.due < today) return "overdue";
  return paid > 0 ? "partial" : "unpaid";
}

export function inPeriod(key: string, period: Period): boolean {
  const prefix = period.month === null ? String(period.year) : `${period.year}-${String(period.month).padStart(2, "0")}`;
  return key.startsWith(prefix);
}

export function periodStart(period: Period): string {
  return `${period.year}-${String(period.month ?? 1).padStart(2, "0")}-01`;
}

export function totals(state: Store, period: Period, childId?: string, today = todayKey()): Totals {
  const result: Totals = { invoiced: 0, paid: 0, unpaid: 0, collected: 0, overdue: 0 };
  for (const invoice of state.invoices) {
    if (childId && invoice.childId !== childId) continue;
    if (!inPeriod(invoice.period, period)) continue;
    const paid = paidOn(state, invoice);
    result.invoiced += invoice.amount;
    result.paid += paid;
    result.unpaid += invoice.amount - paid;
    if (paid < invoice.amount && invoice.due < today) result.overdue += invoice.amount - paid;
  }
  for (const payment of state.payments) {
    if (childId && payment.childId !== childId) continue;
    if (inPeriod(payment.date, period)) result.collected += payment.amount;
  }
  return result;
}

export function monthly(state: Store, year: number, childId?: string): Totals[] {
  return Array.from({ length: 12 }, (_, index) => totals(state, { year, month: index + 1 }, childId));
}

export function ledger(state: Store, childId: string, period: Period | null): { opening: number; rows: LedgerRow[]; closing: number } {
  const entries: Omit<LedgerRow, "balance">[] = [
    ...state.invoices
      .filter((row) => row.childId === childId)
      .map((row) => ({ date: row.issued, ref: row.number, description: row.description, debit: row.amount, credit: 0 })),
    ...state.payments
      .filter((row) => row.childId === childId)
      .map((row) => ({ date: row.date, ref: row.receipt, description: row.note, method: row.method, debit: 0, credit: row.amount })),
  ].sort((left, right) => left.date.localeCompare(right.date) || right.debit - left.debit);
  const start = period ? periodStart(period) : "";
  let opening = 0;
  let balance = 0;
  const rows: LedgerRow[] = [];
  for (const entry of entries) {
    balance += entry.debit - entry.credit;
    if (period && entry.date < start) {
      opening = balance;
      continue;
    }
    if (period && !inPeriod(entry.date, period)) continue;
    rows.push({ ...entry, balance });
  }
  const closing = rows.length > 0 ? rows[rows.length - 1].balance : opening;
  return { opening, rows, closing };
}

export function balanceOf(state: Store, childId: string): number {
  return ledger(state, childId, null).closing;
}

function csvCell(value: string | number): string {
  let raw = String(value);
  if (/^[=+\-@]/.test(raw)) raw = `'${raw}`;
  return /[",\n;]/.test(raw) ? `"${raw.replace(/"/g, '""')}"` : raw;
}

export function downloadCsv(name: string, rows: (string | number)[][]) {
  const body = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob([`\ufeff${body}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

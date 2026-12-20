import { useCallback, useMemo, useState } from "react";
import { useAccounts } from "../lib/auth";
import {
  addInvoice,
  addPayment,
  amountInput,
  balanceOf,
  billTuition,
  creditOf,
  DEFAULT_ACCENT,
  deleteInvoice,
  deletePayment,
  downloadCsv,
  dueFor,
  inPeriod,
  methodLabel,
  ledger,
  LOGO_LIMIT,
  monthly,
  paidOn,
  parseAmount,
  saveSettings,
  statusOf,
  totals,
  useFinance,
  type Invoice,
  type InvoiceKind,
  type InvoiceStatus,
  type LedgerRow,
  type Method,
  type Period,
  type Totals,
} from "../lib/finance";
import { todayKey } from "../lib/format";
import { channelLabel, contactOf, sendMessage, shareMessage, useClasses, type SendResult, type Student as Contact } from "../lib/homework";
import { explain, fill, useI18n, type Copy } from "../lib/i18n";
import { useAllChildren } from "../lib/progress";
import {
  alertsSupported,
  composeInvoiceMessage,
  contactFor,
  dueList,
  enableAlerts,
  linkContact,
  markSent,
  nextReminderOf,
  saveSchedule,
  useReminders,
  type Due,
  type Schedule,
} from "../lib/reminders";
import { shrinkImage } from "../lib/avatar";
import { FinanceDoc, type Brand, type DocContent } from "./FinanceDoc";

type View = "overview" | "statement" | "invoices" | "payments" | "notices" | "settings";
type DocRef = { kind: "invoice" | "receipt"; id: string };
type Student = { id: string; name: string; parent: string; active: boolean };
type ChildStatus = InvoiceStatus | "none";

const CURRENCIES = ["EUR", "GBP", "USD"];

function statusLabel(status: ChildStatus, t: Copy): string {
  return { paid: t.finIsPaid, partial: t.finPartial, unpaid: t.finIsUnpaid, overdue: t.finIsOverdue, none: "—" }[status];
}

function childStatus(row: Totals): ChildStatus {
  if (row.invoiced === 0) return "none";
  if (row.unpaid === 0) return "paid";
  if (row.overdue > 0) return "overdue";
  return row.paid > 0 ? "partial" : "unpaid";
}

function periodKey(period: Period): string {
  return period.month === null ? String(period.year) : `${period.year}-${String(period.month).padStart(2, "0")}`;
}

function fileSafe(value: string): string {
  return value.trim().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "child";
}

export function Finance() {
  const state = useFinance();
  const profiles = useAllChildren();
  const accounts = useAccounts();
  const { t, locale } = useI18n();
  const today = todayKey();
  const [view, setView] = useState<View>("overview");
  const [year, setYear] = useState(Number(today.slice(0, 4)));
  const [month, setMonth] = useState<number | null>(Number(today.slice(5, 7)));
  const [childId, setChildId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [doc, setDoc] = useState<DocRef | null>(null);
  const closeDoc = useCallback(() => setDoc(null), []);
  const reminders = useReminders();
  const dueCount = dueList(state, reminders, today).length;
  const period: Period = { year, month };

  const tag = locale === "el" ? "el-CY" : "en-GB";
  const money = useMemo(() => new Intl.NumberFormat(tag, { style: "currency", currency: state.currency }), [tag, state.currency]);
  const monthNames = useMemo(() => {
    // With a year present Greek uses the nominative month name (Μάιος, not Μαΐου).
    const format = new Intl.DateTimeFormat(tag, { month: "long", year: "numeric", timeZone: "UTC" });
    return Array.from({ length: 12 }, (_, index) => {
      const name = format.formatToParts(new Date(Date.UTC(2000, index, 1))).find((part) => part.type === "month")?.value ?? "";
      return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
    });
  }, [tag, locale]);
  const fmt = (value: number) => money.format(value / 100);
  const monthOf = (key: string) => `${monthNames[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`;
  const periodLabel = month === null ? String(year) : `${monthNames[month - 1]} ${year}`;

  const students = useMemo<Student[]>(() => {
    const parents = new Map(accounts.map((account) => [account.id, account.name]));
    const list = new Map<string, Student>();
    for (const child of profiles) {
      list.set(child.id, { id: child.id, name: child.name || "—", parent: parents.get(child.ownerId) ?? "", active: true });
    }
    for (const row of [...state.invoices, ...state.payments]) {
      if (!list.has(row.childId)) list.set(row.childId, { id: row.childId, name: row.childName || "—", parent: "", active: false });
    }
    return [...list.values()].sort((left, right) => left.name.localeCompare(right.name, locale));
  }, [profiles, accounts, state.invoices, state.payments, locale]);
  const studentName = (id: string) => {
    const student = students.find((row) => row.id === id);
    if (!student) return "—";
    return student.active ? student.name : `${student.name} ${t.finRemoved}`;
  };

  const years = useMemo(() => {
    const seen = [...state.invoices.map((row) => row.period), ...state.payments.map((row) => row.date)].map((key) => Number(key.slice(0, 4)));
    const current = Number(today.slice(0, 4));
    const first = Math.min(current, ...seen);
    const last = Math.max(current + 1, ...seen);
    return Array.from({ length: last - first + 1 }, (_, index) => first + index);
  }, [state.invoices, state.payments, today]);

  function run(action: () => string) {
    try {
      setMessage(action());
      setError("");
    } catch (reason) {
      setError(explain(reason));
      setMessage("");
    }
  }

  function openStatement(id: string) {
    setChildId(id);
    setView("statement");
    setMessage("");
    setError("");
  }

  const docView = (() => {
    if (!doc) return null;
    let content: DocContent | null = null;
    let childId = "";
    if (doc.kind === "invoice") {
      const invoice = state.invoices.find((row) => row.id === doc.id);
      if (invoice) {
        content = { kind: "invoice", invoice, paid: paidOn(state, invoice) };
        childId = invoice.childId;
      }
    } else {
      const payment = state.payments.find((row) => row.id === doc.id);
      if (payment) {
        const invoiceNumber = state.invoices.find((row) => row.id === payment.invoiceId)?.number ?? "";
        content = { kind: "receipt", payment, invoiceNumber, balance: balanceOf(state, payment.childId) };
        childId = payment.childId;
      }
    }
    if (!content) return null;
    const student = students.find((row) => row.id === childId);
    return (
      <FinanceDoc
        brand={state}
        content={content}
        child={student?.name ?? "—"}
        parent={student?.parent ?? ""}
        fmt={fmt}
        monthOf={monthOf}
        onClose={closeDoc}
      />
    );
  })();

  const views: [View, string][] = [
    ["overview", t.finOverview],
    ["statement", t.finStatement],
    ["invoices", t.finInvoices],
    ["payments", t.finPayments],
    ["notices", dueCount > 0 ? `${t.remTab} · ${dueCount}` : t.remTab],
    ["settings", t.finSettings],
  ];

  return (
    <div className="admin-editor finance">
      <section className="panel no-print">
        <h2>{t.finance}</h2>
        <p className="fine">{t.finNote}</p>
        <div className="fin-chips" role="tablist" aria-label={t.finance}>
          {views.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={view === id}
              className={view === id ? "pill on" : "pill"}
              onClick={() => {
                setView(id);
                setMessage("");
                setError("");
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {view !== "settings" && view !== "notices" && (
          <div className="admin-filters">
            <label className="field">
              <span className="label">{t.finYear}</span>
              <select className="text-input" value={year} onChange={(event) => setYear(Number(event.target.value))}>
                {years.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="label">{t.finMonth}</span>
              <select
                className="text-input"
                value={month ?? ""}
                onChange={(event) => setMonth(event.target.value ? Number(event.target.value) : null)}
              >
                <option value="">{t.finWholeYear}</option>
                {monthNames.map((name, index) => (
                  <option key={name} value={index + 1}>{name}</option>
                ))}
              </select>
            </label>
          </div>
        )}
      </section>

      {error && <p className="feedback bad no-print">{error}</p>}
      {message && <p className="feedback good no-print">{message}</p>}

      {view === "overview" && (
        <Overview
          period={period}
          periodLabel={periodLabel}
          students={students}
          fmt={fmt}
          monthNames={monthNames}
          onOpen={openStatement}
        />
      )}
      {view === "statement" && (
        <Statement
          period={period}
          periodLabel={periodLabel}
          students={students}
          childId={childId}
          onChild={setChildId}
          fmt={fmt}
          monthNames={monthNames}
          monthOf={monthOf}
          onPay={() => setView("payments")}
          onDoc={setDoc}
        />
      )}
      {view === "invoices" && (
        <Invoices
          period={period}
          students={students}
          childId={childId}
          onChild={setChildId}
          fmt={fmt}
          monthOf={monthOf}
          studentName={studentName}
          run={run}
          onDoc={setDoc}
        />
      )}
      {view === "payments" && (
        <Payments
          period={period}
          students={students}
          childId={childId}
          onChild={setChildId}
          fmt={fmt}
          monthOf={monthOf}
          studentName={studentName}
          run={run}
          onDoc={setDoc}
        />
      )}
      {view === "notices" && <Notices students={students} fmt={fmt} studentName={studentName} run={run} onDoc={setDoc} />}
      {view === "settings" && <Settings run={run} fmt={fmt} monthOf={monthOf} />}
      {docView}
    </div>
  );
}

function PrintHead({ title, periodLabel }: { title: string; periodLabel: string }) {
  const state = useFinance();
  const { t } = useI18n();
  return (
    <div className="print-only fin-print-head">
      {state.school && <h1>{state.school}</h1>}
      <h2>{title} · {periodLabel}</h2>
      <p className="fine">{fill(t.finGenerated, { date: todayKey() })}</p>
    </div>
  );
}

function StatCards({ row, fmt }: { row: Totals; fmt: (value: number) => string }) {
  const { t } = useI18n();
  const cards: [string, number, string][] = [
    [t.finInvoiced, row.invoiced, ""],
    [t.finPaid, row.paid, "good"],
    [t.finUnpaid, row.unpaid, row.unpaid > 0 ? "bad" : ""],
    [t.finOverdue, row.overdue, row.overdue > 0 ? "bad" : ""],
    [t.finCollected, row.collected, ""],
  ];
  return (
    <div className="fin-stats">
      {cards.map(([label, value, tone]) => (
        <div key={label} className={`fin-stat ${tone}`}>
          <span className="fine">{label}</span>
          <strong>{fmt(value)}</strong>
        </div>
      ))}
    </div>
  );
}

function MonthTable({
  rows,
  fmt,
  monthNames,
}: {
  rows: Totals[];
  fmt: (value: number) => string;
  monthNames: string[];
}) {
  const { t } = useI18n();
  const sum = rows.reduce<Totals>(
    (acc, row) => ({
      invoiced: acc.invoiced + row.invoiced,
      paid: acc.paid + row.paid,
      unpaid: acc.unpaid + row.unpaid,
      collected: acc.collected + row.collected,
      overdue: acc.overdue + row.overdue,
    }),
    { invoiced: 0, paid: 0, unpaid: 0, collected: 0, overdue: 0 },
  );
  return (
    <div className="fin-scroll">
      <table className="fin-table">
        <thead>
          <tr>
            <th>{t.finMonth}</th>
            <th className="num">{t.finInvoiced}</th>
            <th className="num">{t.finPaid}</th>
            <th className="num">{t.finUnpaid}</th>
            <th className="num">{t.finCollected}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={monthNames[index]}>
              <td>{monthNames[index]}</td>
              <td className="num">{fmt(row.invoiced)}</td>
              <td className="num">{fmt(row.paid)}</td>
              <td className={row.unpaid > 0 ? "num bad" : "num"}>{fmt(row.unpaid)}</td>
              <td className="num">{fmt(row.collected)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>{t.finTotal}</th>
            <th className="num">{fmt(sum.invoiced)}</th>
            <th className="num">{fmt(sum.paid)}</th>
            <th className="num">{fmt(sum.unpaid)}</th>
            <th className="num">{fmt(sum.collected)}</th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function StatusPill({ status }: { status: ChildStatus }) {
  const { t } = useI18n();
  return <span className="fin-status" data-status={status}>{statusLabel(status, t)}</span>;
}

function Overview({
  period,
  periodLabel,
  students,
  fmt,
  monthNames,
  onOpen,
}: {
  period: Period;
  periodLabel: string;
  students: Student[];
  fmt: (value: number) => string;
  monthNames: string[];
  onOpen: (id: string) => void;
}) {
  const state = useFinance();
  const { t } = useI18n();
  const [filter, setFilter] = useState<"all" | "paid" | "unpaid">("all");
  const overall = totals(state, period);
  const months = period.month === null ? monthly(state, period.year) : null;
  const rows = students
    .map((student) => ({ student, row: totals(state, period, student.id) }))
    .filter(({ student, row }) => student.active || row.invoiced > 0 || row.collected > 0)
    .filter(({ row }) => {
      if (filter === "paid") return row.invoiced > 0 && row.unpaid === 0;
      if (filter === "unpaid") return row.unpaid > 0;
      return true;
    });

  function exportCsv() {
    const lines: (string | number)[][] = [
      [state.school, t.finReportGeneral, periodLabel],
      [],
      [t.finChild, t.finParent, t.finInvoiced, t.finPaid, t.finUnpaid, t.finOverdue, t.finCollected, t.finStatus],
      ...rows.map(({ student, row }) => [
        student.name,
        student.parent,
        (row.invoiced / 100).toFixed(2),
        (row.paid / 100).toFixed(2),
        (row.unpaid / 100).toFixed(2),
        (row.overdue / 100).toFixed(2),
        (row.collected / 100).toFixed(2),
        statusLabel(childStatus(row), t),
      ]),
      [
        t.finTotal,
        "",
        (overall.invoiced / 100).toFixed(2),
        (overall.paid / 100).toFixed(2),
        (overall.unpaid / 100).toFixed(2),
        (overall.overdue / 100).toFixed(2),
        (overall.collected / 100).toFixed(2),
        "",
      ],
    ];
    if (months) {
      lines.push([], [t.finMonth, t.finInvoiced, t.finPaid, t.finUnpaid, t.finCollected]);
      months.forEach((row, index) =>
        lines.push([monthNames[index], (row.invoiced / 100).toFixed(2), (row.paid / 100).toFixed(2), (row.unpaid / 100).toFixed(2), (row.collected / 100).toFixed(2)]),
      );
    }
    downloadCsv(`general-${periodKey(period)}.csv`, lines);
  }

  return (
    <>
      <section className="panel">
        <PrintHead title={t.finReportGeneral} periodLabel={periodLabel} />
        <div className="admin-row no-print">
          <h2 className="grow">{t.finReportGeneral} · {periodLabel}</h2>
          <button type="button" className="ghost slim" onClick={exportCsv}>{t.finExport}</button>
          <button type="button" className="ghost slim" onClick={() => window.print()}>{t.finPrint}</button>
        </div>
        <StatCards row={overall} fmt={fmt} />
        <p className="fine">{t.finCollectedNote}</p>
      </section>

      {months && (
        <section className="panel">
          <h2>{t.finByMonth}</h2>
          <MonthTable rows={months} fmt={fmt} monthNames={monthNames} />
        </section>
      )}

      <section className="panel">
        <div className="admin-row">
          <h2 className="grow">{t.finByChild}</h2>
          <div className="fin-chips no-print">
            {(
              [
                ["all", t.finAll],
                ["paid", t.finPaid],
                ["unpaid", t.finUnpaid],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" className={filter === id ? "pill on" : "pill"} onClick={() => setFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        {students.length === 0 ? (
          <p className="fine">{t.finNoChildren}</p>
        ) : (
          <div className="fin-scroll">
            <table className="fin-table">
              <thead>
                <tr>
                  <th>{t.finChild}</th>
                  <th>{t.finParent}</th>
                  <th className="num">{t.finInvoiced}</th>
                  <th className="num">{t.finPaid}</th>
                  <th className="num">{t.finUnpaid}</th>
                  <th>{t.finStatus}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ student, row }) => (
                  <tr key={student.id}>
                    <td>
                      <button type="button" className="text-link" onClick={() => onOpen(student.id)}>
                        {student.name}
                      </button>
                      {!student.active && <span className="fine"> {t.finRemoved}</span>}
                    </td>
                    <td>{student.parent}</td>
                    <td className="num">{fmt(row.invoiced)}</td>
                    <td className="num">{fmt(row.paid)}</td>
                    <td className={row.unpaid > 0 ? "num bad" : "num"}>{fmt(row.unpaid)}</td>
                    <td><StatusPill status={childStatus(row)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function ChildPicker({ students, childId, onChild }: { students: Student[]; childId: string; onChild: (id: string) => void }) {
  const { t } = useI18n();
  return (
    <label className="field grow">
      <span className="label">{t.finChild}</span>
      <select className="text-input" value={childId} onChange={(event) => onChild(event.target.value)}>
        <option value="">{t.finPickChild}</option>
        {students.map((student) => (
          <option key={student.id} value={student.id}>
            {student.name}
            {student.parent ? ` · ${student.parent}` : ""}
            {student.active ? "" : ` ${t.finRemoved}`}
          </option>
        ))}
      </select>
    </label>
  );
}

function Statement({
  period,
  periodLabel,
  students,
  childId,
  onChild,
  fmt,
  monthNames,
  monthOf,
  onPay,
  onDoc,
}: {
  period: Period;
  periodLabel: string;
  students: Student[];
  childId: string;
  onChild: (id: string) => void;
  fmt: (value: number) => string;
  monthNames: string[];
  monthOf: (key: string) => string;
  onPay: () => void;
  onDoc: (doc: DocRef) => void;
}) {
  const state = useFinance();
  const { t } = useI18n();
  const student = students.find((row) => row.id === childId);
  if (!student) {
    return (
      <section className="panel">
        <ChildPicker students={students} childId={childId} onChild={onChild} />
        {students.length === 0 && <p className="fine">{t.finNoChildren}</p>}
      </section>
    );
  }
  const summary = totals(state, period, student.id);
  const months = period.month === null ? monthly(state, period.year, student.id) : null;
  const book = ledger(state, student.id, period);
  const invoices = state.invoices
    .filter((row) => row.childId === student.id && inPeriod(row.period, period))
    .sort((left, right) => left.period.localeCompare(right.period) || left.number.localeCompare(right.number));
  const title = fill(t.finReportChild, { name: student.name });
  const entryText = (row: LedgerRow) => {
    if (!row.method) return row.description;
    return row.description ? `${methodLabel(row.method, t)} · ${row.description}` : methodLabel(row.method, t);
  };

  function exportCsv() {
    const money = (value: number) => (value / 100).toFixed(2);
    const lines: (string | number)[][] = [
      [state.school, title, periodLabel],
      [t.finParent, student!.parent],
      [],
      [t.finDate, t.finRef, t.finDescription, t.finDebit, t.finCreditCol, t.finRunning],
      ["", "", t.finOpening, "", "", money(book.opening)],
      ...book.rows.map((row) => [row.date, row.ref, entryText(row), row.debit ? money(row.debit) : "", row.credit ? money(row.credit) : "", money(row.balance)]),
      ["", "", t.finClosing, "", "", money(book.closing)],
      [],
      [t.finRef, t.finForMonth, t.finDescription, t.finAmount, t.finPaid, t.finUnpaid, t.finDue, t.finStatus],
      ...invoices.map((row) => {
        const paid = paidOn(state, row);
        return [row.number, row.period, row.description, money(row.amount), money(paid), money(row.amount - paid), row.due, statusLabel(statusOf(state, row), t)];
      }),
    ];
    downloadCsv(`statement-${fileSafe(student!.name)}-${periodKey(period)}.csv`, lines);
  }

  return (
    <>
      <section className="panel">
        <PrintHead title={title} periodLabel={periodLabel} />
        <div className="admin-row no-print">
          <ChildPicker students={students} childId={childId} onChild={onChild} />
        </div>
        <div className="admin-row">
          <div className="grow">
            <h2>{student.name}{student.active ? "" : ` ${t.finRemoved}`}</h2>
            {student.parent && <p className="fine">{t.finParent}: {student.parent}</p>}
            <p className="fine">
              {fill(t.finBalance, { amount: fmt(balanceOf(state, student.id)) })}
              {creditOf(state, student.id) > 0 ? ` · ${fill(t.finCredit, { amount: fmt(creditOf(state, student.id)) })}` : ""}
            </p>
          </div>
          <div className="actions no-print">
            <button type="button" className="primary slim" onClick={onPay}>{t.finRecordPayment}</button>
            <button type="button" className="ghost slim" onClick={exportCsv}>{t.finExport}</button>
            <button type="button" className="ghost slim" onClick={() => window.print()}>{t.finPrint}</button>
          </div>
        </div>
        <StatCards row={summary} fmt={fmt} />
      </section>

      {months && (
        <section className="panel">
          <h2>{t.finByMonth}</h2>
          <MonthTable rows={months} fmt={fmt} monthNames={monthNames} />
        </section>
      )}

      <section className="panel">
        <h2>{t.finStatement} · {periodLabel}</h2>
        <div className="fin-scroll">
          <table className="fin-table">
            <thead>
              <tr>
                <th>{t.finDate}</th>
                <th>{t.finRef}</th>
                <th>{t.finDescription}</th>
                <th className="num">{t.finDebit}</th>
                <th className="num">{t.finCreditCol}</th>
                <th className="num">{t.finRunning}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="muted-row">
                <td colSpan={5}>{t.finOpening}</td>
                <td className="num">{fmt(book.opening)}</td>
              </tr>
              {book.rows.map((row) => (
                <tr key={row.ref}>
                  <td>{row.date}</td>
                  <td>{row.ref}</td>
                  <td>{entryText(row)}</td>
                  <td className="num">{row.debit ? fmt(row.debit) : ""}</td>
                  <td className="num">{row.credit ? fmt(row.credit) : ""}</td>
                  <td className="num">{fmt(row.balance)}</td>
                </tr>
              ))}
              {book.rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="fine">{t.finNoEntries}</td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan={5}>{t.finClosing}</th>
                <th className="num">{fmt(book.closing)}</th>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="panel">
        <h2>{t.finInvoices}</h2>
        {invoices.length === 0 ? (
          <p className="fine">{t.finNoInvoices}</p>
        ) : (
          <div className="fin-scroll">
            <table className="fin-table">
              <thead>
                <tr>
                  <th>{t.finRef}</th>
                  <th>{t.finForMonth}</th>
                  <th>{t.finDescription}</th>
                  <th className="num">{t.finAmount}</th>
                  <th className="num">{t.finPaid}</th>
                  <th>{t.finDue}</th>
                  <th>{t.finStatus}</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((row) => (
                  <tr key={row.id}>
                    <td><DocLink label={row.number} onOpen={() => onDoc({ kind: "invoice", id: row.id })} /></td>
                    <td>{monthOf(row.period)}</td>
                    <td>{row.description}</td>
                    <td className="num">{fmt(row.amount)}</td>
                    <td className="num">{fmt(paidOn(state, row))}</td>
                    <td>{row.due}</td>
                    <td><StatusPill status={statusOf(state, row)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function DocLink({ label, onOpen }: { label: string; onOpen: () => void }) {
  const { t } = useI18n();
  return (
    <button type="button" className="text-link" title={t.finView} onClick={onOpen}>
      {label}
    </button>
  );
}

function ConfirmDelete({ onDelete }: { onDelete: () => void }) {
  const { t } = useI18n();
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="ghost slim danger" onClick={() => setAsking(true)}>
        {t.delete}
      </button>
    );
  }
  return (
    <span className="actions">
      <button type="button" className="ghost slim" onClick={() => setAsking(false)}>{t.leaveIt}</button>
      <button type="button" className="primary slim danger" onClick={onDelete}>{t.delete}</button>
    </span>
  );
}

function Invoices({
  period,
  students,
  childId,
  onChild,
  fmt,
  monthOf,
  studentName,
  run,
  onDoc,
}: {
  period: Period;
  students: Student[];
  childId: string;
  onChild: (id: string) => void;
  fmt: (value: number) => string;
  monthOf: (key: string) => string;
  studentName: (id: string) => string;
  run: (action: () => string) => void;
  onDoc: (doc: DocRef) => void;
}) {
  const state = useFinance();
  const { t } = useI18n();
  const defaultPeriod = `${period.year}-${String(period.month ?? Number(todayKey().slice(5, 7))).padStart(2, "0")}`;
  const [kind, setKind] = useState<InvoiceKind>("tuition");
  const [forMonth, setForMonth] = useState(defaultPeriod);
  const [due, setDue] = useState(dueFor(defaultPeriod));
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(amountInput(state.monthlyFee));
  const [bulkMonth, setBulkMonth] = useState(defaultPeriod);
  const [bulkAmount, setBulkAmount] = useState(amountInput(state.monthlyFee));
  const [filter, setFilter] = useState<"all" | InvoiceStatus>("all");

  const list = state.invoices
    .filter((row) => inPeriod(row.period, period))
    .filter((row) => filter === "all" || statusOf(state, row) === filter)
    .sort((left, right) => right.period.localeCompare(left.period) || right.number.localeCompare(left.number));

  function exportCsv() {
    downloadCsv(`invoices-${periodKey(period)}.csv`, [
      [t.finRef, t.finChild, t.finForMonth, t.finKind, t.finDescription, t.finAmount, t.finPaid, t.finUnpaid, t.finDue, t.finStatus],
      ...list.map((row) => {
        const paid = paidOn(state, row);
        return [
          row.number,
          studentName(row.childId),
          row.period,
          row.kind === "tuition" ? t.finTuition : t.finOther,
          row.description,
          (row.amount / 100).toFixed(2),
          (paid / 100).toFixed(2),
          ((row.amount - paid) / 100).toFixed(2),
          row.due,
          statusLabel(statusOf(state, row), t),
        ];
      }),
    ]);
  }

  return (
    <>
      <section className="panel no-print">
        <h2>{t.finNewInvoice}</h2>
        <form
          className="gate"
          onSubmit={(event) => {
            event.preventDefault();
            run(() => {
              const cents = parseAmount(amount);
              if (cents === null) throw new Error("fin.amount");
              const invoice = addInvoice({
                childId,
                childName: students.find((row) => row.id === childId)?.name ?? "",
                kind,
                period: forMonth,
                due,
                description: description.trim() || (kind === "tuition" ? fill(t.finTuitionFor, { month: monthOf(forMonth) }) : t.finOther),
                amount: cents,
              });
              setDescription("");
              return `${fill(t.finInvoiceReady, { number: invoice.number })} ${t.remInvoiceHint}`;
            });
          }}
        >
          <div className="admin-row">
            <ChildPicker students={students} childId={childId} onChild={onChild} />
            <label className="field grow">
              <span className="label">{t.finKind}</span>
              <select className="text-input" value={kind} onChange={(event) => setKind(event.target.value as InvoiceKind)}>
                <option value="tuition">{t.finTuition}</option>
                <option value="other">{t.finOther}</option>
              </select>
            </label>
          </div>
          <div className="admin-row">
            <label className="field grow">
              <span className="label">{t.finForMonth}</span>
              <input
                className="text-input"
                type="month"
                value={forMonth}
                onChange={(event) => {
                  setForMonth(event.target.value);
                  if (event.target.value) setDue(dueFor(event.target.value));
                }}
              />
            </label>
            <label className="field grow">
              <span className="label">{t.finDue}</span>
              <input className="text-input" type="date" value={due} onChange={(event) => setDue(event.target.value)} />
            </label>
            <label className="field grow">
              <span className="label">{t.finAmount}</span>
              <input className="text-input" inputMode="decimal" placeholder="0.00" value={amount} onChange={(event) => setAmount(event.target.value)} />
            </label>
          </div>
          <label className="field">
            <span className="label">{t.finDescription}</span>
            <input
              className="text-input"
              maxLength={120}
              placeholder={kind === "tuition" ? fill(t.finTuitionFor, { month: forMonth ? monthOf(forMonth) : "" }) : ""}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>
          <button className="primary" type="submit">{t.finCreateInvoice}</button>
        </form>
      </section>

      <section className="panel no-print">
        <h2>{t.finBulk}</h2>
        <p className="fine">{t.finBulkNote}</p>
        <form
          className="gate"
          onSubmit={(event) => {
            event.preventDefault();
            run(() => {
              const cents = parseAmount(bulkAmount);
              if (cents === null) throw new Error("fin.amount");
              if (!bulkMonth) throw new Error("fin.period");
              const count = billTuition(
                students.filter((row) => row.active),
                { period: bulkMonth, due: dueFor(bulkMonth), description: fill(t.finTuitionFor, { month: monthOf(bulkMonth) }), amount: cents },
              );
              return count > 0 ? `${fill(t.finBulkDone, { count })} ${t.remInvoiceHint}` : fill(t.finBulkDone, { count });
            });
          }}
        >
          <div className="admin-row">
            <label className="field grow">
              <span className="label">{t.finForMonth}</span>
              <input className="text-input" type="month" value={bulkMonth} onChange={(event) => setBulkMonth(event.target.value)} />
            </label>
            <label className="field grow">
              <span className="label">{t.finAmount}</span>
              <input className="text-input" inputMode="decimal" placeholder="0.00" value={bulkAmount} onChange={(event) => setBulkAmount(event.target.value)} />
            </label>
          </div>
          <button className="primary" type="submit" disabled={!students.some((row) => row.active)}>{t.finBulkGo}</button>
        </form>
      </section>

      <section className="panel">
        <div className="admin-row">
          <h2 className="grow">{t.finInvoices}</h2>
          <button type="button" className="ghost slim no-print" onClick={exportCsv}>{t.finExport}</button>
        </div>
        <div className="fin-chips no-print">
          {(["all", "paid", "partial", "unpaid", "overdue"] as const).map((id) => (
            <button key={id} type="button" className={filter === id ? "pill on" : "pill"} onClick={() => setFilter(id)}>
              {id === "all" ? t.finAll : statusLabel(id, t)}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <p className="fine">{t.finNoInvoices}</p>
        ) : (
          <div className="fin-scroll">
            <table className="fin-table">
              <thead>
                <tr>
                  <th>{t.finRef}</th>
                  <th>{t.finChild}</th>
                  <th>{t.finForMonth}</th>
                  <th>{t.finDescription}</th>
                  <th className="num">{t.finAmount}</th>
                  <th className="num">{t.finPaid}</th>
                  <th>{t.finDue}</th>
                  <th>{t.finStatus}</th>
                  <th className="no-print" />
                </tr>
              </thead>
              <tbody>
                {list.map((row) => (
                  <tr key={row.id}>
                    <td><DocLink label={row.number} onOpen={() => onDoc({ kind: "invoice", id: row.id })} /></td>
                    <td>{studentName(row.childId)}</td>
                    <td>{monthOf(row.period)}</td>
                    <td>{row.description}</td>
                    <td className="num">{fmt(row.amount)}</td>
                    <td className="num">{fmt(paidOn(state, row))}</td>
                    <td>{row.due}</td>
                    <td><StatusPill status={statusOf(state, row)} /></td>
                    <td className="no-print">
                      <ConfirmDelete onDelete={() => run(() => { deleteInvoice(row.id); return t.finDeleted; })} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function Payments({
  period,
  students,
  childId,
  onChild,
  fmt,
  monthOf,
  studentName,
  run,
  onDoc,
}: {
  period: Period;
  students: Student[];
  childId: string;
  onChild: (id: string) => void;
  fmt: (value: number) => string;
  monthOf: (key: string) => string;
  studentName: (id: string) => string;
  run: (action: () => string) => void;
  onDoc: (doc: DocRef) => void;
}) {
  const state = useFinance();
  const { t } = useI18n();
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayKey());
  const [method, setMethod] = useState<Method>("cash");
  const [invoiceId, setInvoiceId] = useState("");
  const [note, setNote] = useState("");

  const open = state.invoices
    .filter((row) => row.childId === childId && paidOn(state, row) < row.amount)
    .sort((left, right) => left.due.localeCompare(right.due));
  const list = state.payments
    .filter((row) => inPeriod(row.date, period))
    .sort((left, right) => right.date.localeCompare(left.date) || right.receipt.localeCompare(left.receipt));
  const invoiceNumber = (id?: string) => state.invoices.find((row) => row.id === id)?.number ?? "";

  function exportCsv() {
    downloadCsv(`payments-${periodKey(period)}.csv`, [
      [t.finReceipt, t.finDate, t.finChild, t.finAmount, t.finMethod, t.finInvoice, t.finNoteField],
      ...list.map((row) => [row.receipt, row.date, studentName(row.childId), (row.amount / 100).toFixed(2), methodLabel(row.method, t), invoiceNumber(row.invoiceId), row.note]),
    ]);
  }

  return (
    <>
      <section className="panel no-print">
        <h2>{t.finRecordPayment}</h2>
        <form
          className="gate"
          onSubmit={(event) => {
            event.preventDefault();
            run(() => {
              const cents = parseAmount(amount);
              if (cents === null) throw new Error("fin.amount");
              const payment = addPayment({
                childId,
                childName: students.find((row) => row.id === childId)?.name ?? "",
                date,
                amount: cents,
                method,
                invoiceId: invoiceId || undefined,
                note,
              });
              setAmount("");
              setInvoiceId("");
              setNote("");
              return fill(t.finPaymentReady, { receipt: payment.receipt });
            });
          }}
        >
          <div className="admin-row">
            <ChildPicker
              students={students}
              childId={childId}
              onChild={(id) => {
                onChild(id);
                setInvoiceId("");
              }}
            />
            <label className="field grow">
              <span className="label">{t.finInvoice}</span>
              <select
                className="text-input"
                value={invoiceId}
                onChange={(event) => {
                  setInvoiceId(event.target.value);
                  const invoice = open.find((row) => row.id === event.target.value);
                  if (invoice && !amount) setAmount(amountInput(invoice.amount - paidOn(state, invoice)));
                }}
              >
                <option value="">{t.finAnyInvoice}</option>
                {open.map((row) => (
                  <option key={row.id} value={row.id}>
                    {row.number} · {monthOf(row.period)} · {fmt(row.amount - paidOn(state, row))}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="admin-row">
            <label className="field grow">
              <span className="label">{t.finAmount}</span>
              <input className="text-input" inputMode="decimal" placeholder="0.00" value={amount} onChange={(event) => setAmount(event.target.value)} />
            </label>
            <label className="field grow">
              <span className="label">{t.finDate}</span>
              <input className="text-input" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </label>
            <label className="field grow">
              <span className="label">{t.finMethod}</span>
              <select className="text-input" value={method} onChange={(event) => setMethod(event.target.value as Method)}>
                {(["cash", "card", "bank", "cheque"] as const).map((id) => (
                  <option key={id} value={id}>{methodLabel(id, t)}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="field">
            <span className="label">{t.finNoteField}</span>
            <input className="text-input" maxLength={120} value={note} onChange={(event) => setNote(event.target.value)} />
          </label>
          <button className="primary" type="submit">{t.finRecordPayment}</button>
        </form>
      </section>

      <section className="panel">
        <div className="admin-row">
          <h2 className="grow">{t.finPayments}</h2>
          <button type="button" className="ghost slim no-print" onClick={exportCsv}>{t.finExport}</button>
        </div>
        {list.length === 0 ? (
          <p className="fine">{t.finNoPayments}</p>
        ) : (
          <div className="fin-scroll">
            <table className="fin-table">
              <thead>
                <tr>
                  <th>{t.finReceipt}</th>
                  <th>{t.finDate}</th>
                  <th>{t.finChild}</th>
                  <th className="num">{t.finAmount}</th>
                  <th>{t.finMethod}</th>
                  <th>{t.finInvoice}</th>
                  <th>{t.finNoteField}</th>
                  <th className="no-print" />
                </tr>
              </thead>
              <tbody>
                {list.map((row) => (
                  <tr key={row.id}>
                    <td><DocLink label={row.receipt} onOpen={() => onDoc({ kind: "receipt", id: row.id })} /></td>
                    <td>{row.date}</td>
                    <td>{studentName(row.childId)}</td>
                    <td className="num">{fmt(row.amount)}</td>
                    <td>{methodLabel(row.method, t)}</td>
                    <td>{invoiceNumber(row.invoiceId)}</td>
                    <td>{row.note}</td>
                    <td className="no-print">
                      <ConfirmDelete onDelete={() => run(() => { deletePayment(row.id); return t.finDeleted; })} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function ContactCell({ childId, contact, contacts, run }: { childId: string; contact?: Contact; contacts: Contact[]; run: (action: () => string) => void }) {
  const { t } = useI18n();
  return (
    <div className="rem-contact">
      <span className="fine">
        {contact ? `${channelLabel(contact.channel, t)}${contact.channel === "share" ? "" : ` · ${contactOf(contact) || t.hwNoContact}`}` : t.remNoContact}
      </span>
      {contacts.length > 0 && (
        <select
          className="text-input"
          aria-label={t.remContact}
          value={contact?.id ?? ""}
          onChange={(event) => run(() => (linkContact(childId, event.target.value), ""))}
        >
          <option value="">{t.remPickContact}</option>
          {contacts.map((row) => (
            <option key={row.id} value={row.id}>
              {row.name}
              {row.parent ? ` · ${row.parent}` : ""}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

function Notices({
  students,
  fmt,
  studentName,
  run,
  onDoc,
}: {
  students: Student[];
  fmt: (value: number) => string;
  studentName: (id: string) => string;
  run: (action: () => string) => void;
  onDoc: (doc: DocRef) => void;
}) {
  const state = useFinance();
  const reminders = useReminders();
  const contacts = useClasses().students;
  const { t, locale } = useI18n();
  const today = todayKey();
  const [preview, setPreview] = useState("");
  const due = dueList(state, reminders, today);
  const upcoming = state.invoices
    .map((invoice) => ({ invoice, next: nextReminderOf(state, invoice, reminders) }))
    .filter((row) => row.next > today)
    .sort((left, right) => left.next.localeCompare(right.next));
  const childName = (invoice: Invoice) => students.find((row) => row.id === invoice.childId)?.name || invoice.childName;
  const contactFor_ = (invoice: Invoice) => contactFor(invoice.childId, childName(invoice), contacts, reminders.links);
  const messageFor = (row: Due) => composeInvoiceMessage(row, contactFor_(row.invoice), childName(row.invoice), t, locale, state, fmt);
  const shown = due.find((row) => row.invoice.id === preview);

  function send(row: Due, share: boolean) {
    const contact = contactFor_(row.invoice);
    const message = messageFor(row);
    const deliver = async (): Promise<string> => {
      const result: SendResult = share || !contact ? await shareMessage(message) : await sendMessage(contact, message);
      if (result === "cancelled") return "";
      if (result === "missing") return fill(t.hwMissing, { channel: channelLabel(contact!.channel, t) });
      markSent(row.invoice.id, row.kind);
      if (result === "copied") return t.hwCopied;
      if (result === "shared") return t.hwShared;
      return contact?.channel === "viber" ? t.hwViberCopied : t.hwOpened;
    };
    deliver()
      .then((text) => run(() => text))
      .catch((reason: unknown) => run(() => { throw reason; }));
  }

  return (
    <>
      <section className="panel">
        <h2>{t.remToday}</h2>
        <p className="fine">{t.remNote}</p>
        {due.length === 0 ? (
          <p className="fine">{t.remNothing}</p>
        ) : (
          <div className="fin-scroll">
            <table className="fin-table">
              <thead>
                <tr>
                  <th>{t.finChild}</th>
                  <th>{t.finStatus}</th>
                  <th className="num">{t.remLeft}</th>
                  <th>{t.remContact}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {due.map((row) => {
                  const contact = contactFor_(row.invoice);
                  return (
                    <tr key={row.invoice.id}>
                      <td>
                        <strong>{studentName(row.invoice.childId)}</strong>
                        <div className="fine">
                          <DocLink label={row.invoice.number} onOpen={() => onDoc({ kind: "invoice", id: row.invoice.id })} /> · {row.invoice.description}
                        </div>
                      </td>
                      <td>
                        <span className="fin-status" data-status={row.overdue ? "overdue" : "partial"}>
                          {row.kind === "invoice" ? t.remKindNew : fill(t.remKindReminder, { count: row.count })}
                        </span>
                        <div className="fine">{row.overdue ? t.finIsOverdue : `${t.finDue}: ${row.invoice.due}`}</div>
                      </td>
                      <td className="num">{fmt(row.left)}</td>
                      <td>
                        <ContactCell childId={row.invoice.childId} contact={contact} contacts={contacts} run={run} />
                      </td>
                      <td>
                        <div className="actions">
                          <button type="button" className="primary slim" onClick={() => send(row, false)}>{t.remSend}</button>
                          {contact && contact.channel !== "share" && (
                            <button type="button" className="ghost slim" onClick={() => send(row, true)}>{t.remShare}</button>
                          )}
                          <button type="button" className="ghost slim" onClick={() => setPreview(preview === row.invoice.id ? "" : row.invoice.id)}>
                            {t.hwPreview}
                          </button>
                          <button type="button" className="ghost slim" onClick={() => run(() => (markSent(row.invoice.id, row.kind), t.remMarked))}>
                            {t.remMarkSent}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {shown && <pre className="hw-preview">{messageFor(shown).body}</pre>}
      </section>

      <ScheduleForm run={run} />

      <section className="panel">
        <h2>{t.remUpcoming}</h2>
        {upcoming.length === 0 ? (
          <p className="fine">{t.remNoUpcoming}</p>
        ) : (
          <div className="fin-scroll">
            <table className="fin-table">
              <thead>
                <tr>
                  <th>{t.remNext}</th>
                  <th>{t.finChild}</th>
                  <th>{t.finRef}</th>
                  <th className="num">{t.remLeft}</th>
                  <th>{t.finDue}</th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map(({ invoice, next }) => (
                  <tr key={invoice.id}>
                    <td>{next}</td>
                    <td>{studentName(invoice.childId)}</td>
                    <td><DocLink label={invoice.number} onOpen={() => onDoc({ kind: "invoice", id: invoice.id })} /></td>
                    <td className="num">{fmt(invoice.amount - paidOn(state, invoice))}</td>
                    <td>{invoice.due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function ScheduleForm({ run }: { run: (action: () => string) => void }) {
  const { schedule } = useReminders();
  const { t } = useI18n();
  const [draft, setDraft] = useState<Schedule>(schedule);
  const patch = (next: Partial<Schedule>) => setDraft((current) => ({ ...current, ...next }));
  const number = (value: string) => (value.trim() === "" ? 0 : Number(value));

  async function save(): Promise<string> {
    const allowed = draft.alert && !schedule.alert ? await enableAlerts() : draft.alert;
    saveSchedule({ ...draft, alert: allowed });
    if (draft.alert && !allowed) {
      patch({ alert: false });
      throw new Error("rem.denied");
    }
    return t.finSettingsSaved;
  }

  return (
    <section className="panel">
      <h2>{t.remSchedule}</h2>
      <p className="fine">{t.remScheduleNote}</p>
      <form
        className="gate"
        onSubmit={(event) => {
          event.preventDefault();
          save()
            .then((text) => run(() => text))
            .catch((reason: unknown) => run(() => { throw reason; }));
        }}
      >
        <label className="hw-check">
          <input type="checkbox" checked={draft.on} onChange={(event) => patch({ on: event.target.checked })} />
          {t.remOn}
        </label>
        <div className="admin-row">
          <label className="field grow">
            <span className="label">{t.remBefore}</span>
            <input
              className="text-input"
              type="number"
              min={0}
              max={30}
              disabled={!draft.on}
              value={draft.before}
              onChange={(event) => patch({ before: number(event.target.value) })}
            />
          </label>
          <label className="field grow">
            <span className="label">{t.remEvery}</span>
            <input
              className="text-input"
              type="number"
              min={0}
              max={60}
              disabled={!draft.on}
              value={draft.every}
              onChange={(event) => patch({ every: number(event.target.value) })}
            />
          </label>
          <label className="field grow">
            <span className="label">{t.remMax}</span>
            <input
              className="text-input"
              type="number"
              min={1}
              max={10}
              disabled={!draft.on}
              value={draft.max}
              onChange={(event) => patch({ max: number(event.target.value) })}
            />
          </label>
        </div>
        {alertsSupported() ? (
          <div className="admin-row">
            <label className="hw-check grow">
              <input type="checkbox" checked={draft.alert} disabled={!draft.on} onChange={(event) => patch({ alert: event.target.checked })} />
              {t.remAlert}
            </label>
            <label className="field">
              <span className="label">{t.remHour}</span>
              <select
                className="text-input"
                disabled={!draft.on || !draft.alert}
                value={draft.hour}
                onChange={(event) => patch({ hour: Number(event.target.value) })}
              >
                {Array.from({ length: 16 }, (_, index) => index + 6).map((hour) => (
                  <option key={hour} value={hour}>{`${String(hour).padStart(2, "0")}:00`}</option>
                ))}
              </select>
            </label>
          </div>
        ) : (
          <p className="fine">{t.remAlertWeb}</p>
        )}
        <button className="primary" type="submit">{t.finSaveSettings}</button>
      </form>
    </section>
  );
}

async function logoData(file: File): Promise<string> {
  const png = await shrinkImage(file, 480, "image/png");
  return png.length <= LOGO_LIMIT ? png : shrinkImage(file, 480, "image/jpeg");
}

function Settings({
  run,
  fmt,
  monthOf,
}: {
  run: (action: () => string) => void;
  fmt: (value: number) => string;
  monthOf: (key: string) => string;
}) {
  const state = useFinance();
  const { t } = useI18n();
  const [currency, setCurrency] = useState(state.currency);
  const [fee, setFee] = useState(amountInput(state.monthlyFee));
  const [dueDay, setDueDay] = useState(String(state.dueDay));
  const [brand, setBrand] = useState<Brand>(() => ({
    school: state.school,
    logo: state.logo,
    address: state.address,
    phone: state.phone,
    email: state.email,
    website: state.website,
    taxId: state.taxId,
    bank: state.bank,
    footer: state.footer,
    accent: state.accent,
  }));
  const [sample, setSample] = useState<DocContent["kind"] | null>(null);
  const closeSample = useCallback(() => setSample(null), []);
  const patch = (next: Partial<Brand>) => setBrand((current) => ({ ...current, ...next }));

  const today = todayKey();
  const period = today.slice(0, 7);
  const sampleAmount = state.monthlyFee || 25000;
  const sampleInvoice: Invoice = {
    id: "sample",
    number: `INV-${today.slice(0, 4)}-0001`,
    childId: "",
    childName: "",
    kind: "tuition",
    period,
    issued: `${period}-01`,
    due: dueFor(period),
    description: fill(t.finTuitionFor, { month: monthOf(period) }),
    amount: sampleAmount,
  };
  const sampleContent: DocContent =
    sample === "receipt"
      ? {
          kind: "receipt",
          payment: { id: "sample", receipt: `RC-${today.slice(0, 4)}-0001`, childId: "", childName: "", date: today, amount: sampleAmount, method: "bank", note: "" },
          invoiceNumber: sampleInvoice.number,
          balance: 0,
        }
      : { kind: "invoice", invoice: sampleInvoice, paid: 0 };

  return (
    <section className="panel">
      <h2>{t.finSettings}</h2>
      <form
        className="gate"
        onSubmit={(event) => {
          event.preventDefault();
          run(() => {
            const monthlyFee = fee.trim() ? parseAmount(fee) : 0;
            if (monthlyFee === null) throw new Error("fin.amount");
            saveSettings({ ...brand, currency, monthlyFee, dueDay: Number(dueDay) || 10 });
            return t.finSettingsSaved;
          });
        }}
      >
        <label className="field">
          <span className="label">{t.finSchool}</span>
          <input className="text-input" maxLength={80} value={brand.school} onChange={(event) => patch({ school: event.target.value })} />
        </label>
        <div className="admin-row">
          <label className="field grow">
            <span className="label">{t.finCurrency}</span>
            <select className="text-input" value={currency} onChange={(event) => setCurrency(event.target.value)}>
              {CURRENCIES.map((code) => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>
          </label>
          <label className="field grow">
            <span className="label">{t.finMonthlyFee}</span>
            <input className="text-input" inputMode="decimal" placeholder="0.00" value={fee} onChange={(event) => setFee(event.target.value)} />
          </label>
          <label className="field grow">
            <span className="label">{t.finDueDay}</span>
            <input className="text-input" type="number" min={1} max={28} value={dueDay} onChange={(event) => setDueDay(event.target.value)} />
          </label>
        </div>

        <h2>{t.finBranding}</h2>
        <p className="fine">{t.finBrandingNote}</p>
        <div className="fin-logo-row">
          <div className="fin-logo-box" style={{ borderColor: brand.accent }}>
            {brand.logo ? <img src={brand.logo} alt={t.finLogo} /> : <span className="fine">{t.finLogo}</span>}
          </div>
          <div className="actions">
            <label className="ghost slim fin-upload">
              {t.finLogoUpload}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (!file) return;
                  void logoData(file)
                    .then((logo) => run(() => {
                      if (logo.length > LOGO_LIMIT) throw new Error("fin.logo");
                      patch({ logo });
                      return "";
                    }))
                    .catch((reason: unknown) => run(() => { throw reason; }));
                }}
              />
            </label>
            {brand.logo && (
              <button type="button" className="ghost slim danger" onClick={() => patch({ logo: "" })}>
                {t.finLogoRemove}
              </button>
            )}
          </div>
        </div>
        <label className="field">
          <span className="label">{t.finAddress}</span>
          <textarea className="text-area" maxLength={200} value={brand.address} onChange={(event) => patch({ address: event.target.value })} />
        </label>
        <div className="admin-row">
          <label className="field grow">
            <span className="label">{t.finPhone}</span>
            <input className="text-input" type="tel" maxLength={40} value={brand.phone} onChange={(event) => patch({ phone: event.target.value })} />
          </label>
          <label className="field grow">
            <span className="label">{t.finEmail}</span>
            <input className="text-input" type="email" maxLength={80} value={brand.email} onChange={(event) => patch({ email: event.target.value })} />
          </label>
        </div>
        <div className="admin-row">
          <label className="field grow">
            <span className="label">{t.finWebsite}</span>
            <input className="text-input" maxLength={80} value={brand.website} onChange={(event) => patch({ website: event.target.value })} />
          </label>
          <label className="field grow">
            <span className="label">{t.finTaxId}</span>
            <input className="text-input" maxLength={40} value={brand.taxId} onChange={(event) => patch({ taxId: event.target.value })} />
          </label>
        </div>
        <label className="field">
          <span className="label">{t.finBankDetails}</span>
          <textarea className="text-area" maxLength={200} value={brand.bank} onChange={(event) => patch({ bank: event.target.value })} />
        </label>
        <label className="field">
          <span className="label">{t.finFooter}</span>
          <textarea className="text-area" maxLength={300} value={brand.footer} onChange={(event) => patch({ footer: event.target.value })} />
        </label>
        <label className="field fin-accent">
          <span className="label">{t.finAccent}</span>
          <input type="color" value={brand.accent} onChange={(event) => patch({ accent: event.target.value })} />
          <button type="button" className="ghost slim" disabled={brand.accent === DEFAULT_ACCENT} onClick={() => patch({ accent: DEFAULT_ACCENT })}>
            {t.finAccentReset}
          </button>
        </label>
        <div className="actions">
          <button type="button" className="ghost slim" onClick={() => setSample("invoice")}>{t.finPreviewInvoice}</button>
          <button type="button" className="ghost slim" onClick={() => setSample("receipt")}>{t.finPreviewReceipt}</button>
        </div>
        <button className="primary" type="submit">{t.finSaveSettings}</button>
      </form>
      {sample && (
        <FinanceDoc
          brand={brand}
          content={sampleContent}
          child={t.finSampleChild}
          parent={t.finSampleParent}
          fmt={fmt}
          monthOf={monthOf}
          onClose={closeSample}
        />
      )}
    </section>
  );
}

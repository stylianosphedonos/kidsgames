import { useEffect, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { methodLabel, type Branding, type Invoice, type Payment } from "../lib/finance";
import { useI18n, type Copy } from "../lib/i18n";

export type Brand = Branding & { school: string };

export type DocContent =
  | { kind: "invoice"; invoice: Invoice; paid: number }
  | { kind: "receipt"; payment: Payment; invoiceNumber: string; balance: number };

export function FinanceDoc({
  brand,
  content,
  child,
  parent,
  fmt,
  monthOf,
  onClose,
}: {
  brand: Brand;
  content: DocContent;
  child: string;
  parent: string;
  fmt: (value: number) => string;
  monthOf: (key: string) => string;
  onClose: () => void;
}) {
  const { t, locale } = useI18n();
  const tag = locale === "el" ? "el-CY" : "en-GB";
  const date = (key: string) =>
    new Intl.DateTimeFormat(tag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${key}T00:00:00Z`));

  useEffect(() => {
    document.body.classList.add("doc-open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("doc-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const contact = [brand.phone, brand.email, brand.website].filter(Boolean).join(" · ");
  const title = content.kind === "invoice" ? t.finInvoice : t.finReceipt;
  const number = content.kind === "invoice" ? content.invoice.number : content.payment.receipt;

  return createPortal(
    <div className="fin-doc-layer" role="dialog" aria-modal="true" aria-label={`${title} ${number}`}>
      <div className="fin-doc-bar">
        <button type="button" className="primary slim" onClick={() => window.print()}>{t.finPrint}</button>
        <button type="button" className="ghost slim" onClick={onClose}>{t.close}</button>
      </div>
      <article className="fin-doc" lang={locale} style={{ "--doc-accent": brand.accent } as CSSProperties}>
        <header className="fin-doc-head">
          <div className="fin-doc-brand">
            {brand.logo && <img className="fin-doc-logo" src={brand.logo} alt="" />}
            <div>
              {brand.school && <p className="fin-doc-school">{brand.school}</p>}
              {brand.address && <p className="fin-doc-lines">{brand.address}</p>}
              {contact && <p>{contact}</p>}
              {brand.taxId && <p>{t.finTaxId}: {brand.taxId}</p>}
            </div>
          </div>
          <div className="fin-doc-title">
            <h1>{title}</h1>
            <p className="fin-doc-number">{number}</p>
            {content.kind === "invoice" ? (
              <>
                <p>{t.finIssued}: {date(content.invoice.issued)}</p>
                <p>{t.finDue}: {date(content.invoice.due)}</p>
              </>
            ) : (
              <p>{t.finDate}: {date(content.payment.date)}</p>
            )}
          </div>
        </header>

        <section className="fin-doc-party">
          <p className="fin-doc-label">{content.kind === "invoice" ? t.finBillTo : t.finReceivedFrom}</p>
          {parent && <p className="fin-doc-strong">{parent}</p>}
          <p>{t.finStudent}: {child}</p>
        </section>

        {content.kind === "invoice" ? (
          <InvoiceBody invoice={content.invoice} paid={content.paid} fmt={fmt} monthOf={monthOf} brand={brand} t={t} />
        ) : (
          <section className="fin-doc-receipt">
            <p className="fin-doc-amount">{fmt(content.payment.amount)}</p>
            <dl>
              <dt>{t.finMethod}</dt>
              <dd>{methodLabel(content.payment.method, t)}</dd>
              <dt>{t.finAppliedTo}</dt>
              <dd>{content.invoiceNumber || t.finOnAccount}</dd>
              {content.payment.note && (
                <>
                  <dt>{t.finNoteField}</dt>
                  <dd>{content.payment.note}</dd>
                </>
              )}
              <dt>{t.finAccountBalance}</dt>
              <dd>{fmt(content.balance)}</dd>
            </dl>
            <div className="fin-doc-sign">
              <span>{t.finSignature}</span>
            </div>
          </section>
        )}

        {brand.footer && <footer className="fin-doc-foot fin-doc-lines">{brand.footer}</footer>}
      </article>
    </div>,
    document.body,
  );
}

function InvoiceBody({
  invoice,
  paid,
  fmt,
  monthOf,
  brand,
  t,
}: {
  invoice: Invoice;
  paid: number;
  fmt: (value: number) => string;
  monthOf: (key: string) => string;
  brand: Brand;
  t: Copy;
}) {
  const due = invoice.amount - paid;
  return (
    <>
      <table className="fin-doc-table">
        <thead>
          <tr>
            <th>{t.finDescription}</th>
            <th>{t.finPeriod}</th>
            <th className="num">{t.finAmount}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{invoice.description}</td>
            <td>{monthOf(invoice.period)}</td>
            <td className="num">{fmt(invoice.amount)}</td>
          </tr>
        </tbody>
      </table>
      <div className="fin-doc-totals">
        <p><span>{t.finTotal}</span><strong>{fmt(invoice.amount)}</strong></p>
        <p><span>{t.finPaidToDate}</span><span>{fmt(paid)}</span></p>
        <p className="fin-doc-due"><span>{t.finBalanceDue}</span><strong>{fmt(due)}</strong></p>
      </div>
      {due <= 0 && <p className="fin-doc-stamp">{t.finIsPaid}</p>}
      {due > 0 && brand.bank && (
        <section className="fin-doc-pay">
          <p className="fin-doc-label">{t.finPayTo}</p>
          <p className="fin-doc-lines">{brand.bank}</p>
        </section>
      )}
    </>
  );
}

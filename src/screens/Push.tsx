import { downloadPack, getTopics } from "../lib/content";
import { useFinance } from "../lib/finance";
import { homeworkCode, useClasses } from "../lib/homework";
import { fill, useI18n } from "../lib/i18n";
import { dueList, useReminders } from "../lib/reminders";

export function PushApps() {
  const { t } = useI18n();
  const topics = getTopics();
  const classes = useClasses();
  const finance = useFinance();
  const reminders = useReminders();
  const pending = classes.homework.flatMap((homework) => {
    const room = classes.rooms.find((item) => item.id === homework.roomId);
    return Object.entries(homework.recipients)
      .filter(([, row]) => row.status === "pending")
      .map(([studentId]) => {
        const student = classes.students.find((item) => item.id === studentId);
        return {
          key: `${homework.id}-${studentId}`,
          title: homework.title,
          child: student?.name ?? "",
          room: room?.name ?? "",
          code: homework.topicIds.length > 0 ? homeworkCode(homework.grade, homework.topicIds) : "",
        };
      });
  });
  const due = dueList(finance, reminders);

  return (
    <div className="admin-stack">
      <section className="panel">
        <p className="kicker">{t.appsTab}</p>
        <h2>{t.appsTitle}</h2>
        <p className="lede">{t.appsLede}</p>
        <p className="label">{t.appsKidGets}</p>
        <ul className="fine">
          <li>{t.appsKidGames}</li>
          <li>{t.appsKidHomework}</li>
          <li>{t.appsKidNoInvoices}</li>
        </ul>
      </section>
      <section className="panel">
        <h2>{t.appsGames}</h2>
        <p className="fine">{fill(t.packTopics, { count: topics.length })}</p>
        <p className="lede">{t.appsGamesNote}</p>
        <button type="button" className="primary" onClick={() => downloadPack()}>
          {t.appsDownload}
        </button>
      </section>
      <section className="panel">
        <h2>{t.appsHomework}</h2>
        {pending.length === 0 ? (
          <p className="fine">{t.appsHomeworkNone}</p>
        ) : (
          pending.map((row) => (
            <p key={row.key}>
              {row.child}
              {row.room ? ` · ${row.room}` : ""} · {row.title}
              {row.code ? ` · ${row.code}` : ""}
            </p>
          ))
        )}
      </section>
      <section className="panel">
        <h2>{t.appsInvoices}</h2>
        <p className="lede">{t.appsInvoicesNote}</p>
        {due.length === 0 ? (
          <p className="fine">{t.appsInvoicesNone}</p>
        ) : (
          due.map((row) => (
            <p key={`${row.invoice.id}-${row.kind}`}>
              {row.invoice.childName} · {row.invoice.number} · {row.invoice.description}
            </p>
          ))
        )}
      </section>
    </div>
  );
}

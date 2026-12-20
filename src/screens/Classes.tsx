import { useState } from "react";
import { GRADES, SUBJECTS } from "../data/grades";
import { topicsFor } from "../data/curriculum";
import type { GradeId, SubjectId } from "../data/types";
import { useFinance } from "../lib/finance";
import { todayKey } from "../lib/format";
import {
  addHomework,
  addRoom,
  addStudent,
  canAssign,
  canShareFile,
  channelLabel,
  CHANNELS,
  composeMessage,
  contactOf,
  deleteHomework,
  deleteRoom,
  deleteStudent,
  homeworkCode,
  readAttachment,
  sendMessage,
  setDelivery,
  shareMessage,
  updateRoom,
  updateStudent,
  useClasses,
  type Attachment,
  type Delivery,
  type Homework,
  type Room,
  type SendResult,
  type Student,
  type StudentInput,
} from "../lib/homework";
import { explain, fill, useI18n } from "../lib/i18n";
import { gradeCopy, subjectLabel } from "../lib/labels";
import { LESSON_TOPIC_MAX } from "../lib/lessonCode";
import { localizeTopic } from "../lib/localize";

type Run = (action: () => string | Promise<string>) => void;

const blankStudent: StudentInput = { name: "", parent: "", email: "", phone: "", viber: "", channel: "viber" };

export function Classes() {
  const state = useClasses();
  const { t } = useI18n();
  const [roomId, setRoomId] = useState("");
  const [name, setName] = useState("");
  const [grade, setGrade] = useState<GradeId>("a");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const room = state.rooms.find((row) => row.id === roomId) ?? state.rooms[0];

  const run: Run = (action) => {
    void Promise.resolve()
      .then(action)
      .then((done) => {
        setMessage(done);
        setError("");
      })
      .catch((reason: unknown) => {
        setError(explain(reason));
        setMessage("");
      });
  };

  return (
    <div className="admin-editor classes">
      <section className="panel">
        <h2>{t.hwTab}</h2>
        <p className="fine">{t.hwNote}</p>
        {state.rooms.length > 0 ? (
          <div className="fin-chips" role="tablist" aria-label={t.hwRooms}>
            {state.rooms.map((row) => (
              <button
                key={row.id}
                type="button"
                role="tab"
                aria-selected={room?.id === row.id}
                className={room?.id === row.id ? "pill on" : "pill"}
                onClick={() => {
                  setRoomId(row.id);
                  setMessage("");
                  setError("");
                }}
              >
                {row.name} · {gradeCopy(row.grade, t).label}
              </button>
            ))}
          </div>
        ) : (
          <p className="fine">{t.hwNoRooms}</p>
        )}
        <form
          className="admin-row"
          onSubmit={(event) => {
            event.preventDefault();
            run(() => {
              const made = addRoom(name, grade);
              setRoomId(made.id);
              setName("");
              return "";
            });
          }}
        >
          <label className="field grow">
            <span className="label">{t.hwRoomName}</span>
            <input className="text-input" maxLength={60} placeholder={t.hwRoomHint} value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.grade}</span>
            <select className="text-input" value={grade} onChange={(event) => setGrade(event.target.value as GradeId)}>
              {GRADES.map((item) => (
                <option key={item.id} value={item.id}>{gradeCopy(item.id, t).label}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="primary slim">{t.hwAddRoom}</button>
        </form>
      </section>

      {error && <p className="feedback bad">{error}</p>}
      {message && <p className="feedback good">{message}</p>}

      {room && (
        <>
          <RoomHead key={`head-${room.id}`} room={room} run={run} />
          <Students key={`kids-${room.id}`} room={room} students={state.students.filter((row) => row.roomId === room.id)} run={run} />
          <NewHomework key={`new-${room.id}`} room={room} students={state.students.filter((row) => row.roomId === room.id)} run={run} />
          <section className="panel hw-list">
            <h2>{t.hwHomework}</h2>
            {state.homework.filter((row) => row.roomId === room.id).length === 0 && <p className="fine">{t.hwNoHomework}</p>}
            {state.homework
              .filter((row) => row.roomId === room.id)
              .map((row) => (
                <HomeworkCard key={row.id} homework={row} students={state.students} run={run} />
              ))}
          </section>
        </>
      )}
    </div>
  );
}

function RoomHead({ room, run }: { room: Room; run: Run }) {
  const { t } = useI18n();
  const [confirm, setConfirm] = useState(false);
  return (
    <section className="panel admin-row">
      <label className="field grow">
        <span className="label">{t.hwRoomName}</span>
        <input
          className="text-input"
          maxLength={60}
          defaultValue={room.name}
          onBlur={(event) => {
            if (event.target.value.trim() !== room.name) run(() => (updateRoom(room.id, { name: event.target.value }), ""));
          }}
        />
      </label>
      <label className="field">
        <span className="label">{t.grade}</span>
        <select className="text-input" value={room.grade} onChange={(event) => run(() => (updateRoom(room.id, { grade: event.target.value as GradeId }), ""))}>
          {GRADES.map((item) => (
            <option key={item.id} value={item.id}>{gradeCopy(item.id, t).label}</option>
          ))}
        </select>
      </label>
      {confirm ? (
        <div className="actions">
          <p className="fine">{t.hwDeleteRoomAsk}</p>
          <button type="button" className="ghost slim" onClick={() => setConfirm(false)}>{t.hwCancel}</button>
          <button type="button" className="primary slim danger" onClick={() => run(() => (deleteRoom(room.id), ""))}>{t.hwDeleteRoom}</button>
        </div>
      ) : (
        <button type="button" className="ghost slim danger" onClick={() => setConfirm(true)}>{t.hwDeleteRoom}</button>
      )}
    </section>
  );
}

function Students({ room, students, run }: { room: Room; students: Student[]; run: Run }) {
  const { t } = useI18n();
  const [editing, setEditing] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  return (
    <section className="panel">
      <h2>{t.hwStudents} · {students.length}</h2>
      {students.length === 0 && !adding && <p className="fine">{t.hwNoStudents}</p>}
      <div className="account-list">
        {students.map((student) =>
          editing === student.id ? (
            <StudentForm
              key={student.id}
              initial={student}
              onCancel={() => setEditing(null)}
              onSave={(input) =>
                run(() => {
                  updateStudent(student.id, input);
                  setEditing(null);
                  return "";
                })
              }
            />
          ) : (
            <div key={student.id} className="account-row">
              <div>
                <strong>{student.name}</strong>
                {student.parent && <span className="fine"> · {student.parent}</span>}
                <p className="fine">
                  {channelLabel(student.channel, t)}
                  {student.channel !== "share" && ` · ${contactOf(student) || t.hwNoContact}`}
                </p>
              </div>
              <div className="actions">
                <button type="button" className="ghost slim" onClick={() => setEditing(student.id)}>{t.hwEdit}</button>
                <button type="button" className="ghost slim danger" onClick={() => run(() => (deleteStudent(student.id), ""))}>{t.delete}</button>
              </div>
            </div>
          ),
        )}
      </div>
      {adding ? (
        <StudentForm
          initial={blankStudent}
          onCancel={() => setAdding(false)}
          onSave={(input) =>
            run(() => {
              addStudent(room.id, input);
              setAdding(false);
              return "";
            })
          }
        />
      ) : (
        <button type="button" className="primary" onClick={() => setAdding(true)}>{t.hwAddStudent}</button>
      )}
    </section>
  );
}

function StudentForm({ initial, onSave, onCancel }: { initial: StudentInput; onSave: (input: StudentInput) => void; onCancel: () => void }) {
  const { t } = useI18n();
  const [form, setForm] = useState<StudentInput>(() => ({
    name: initial.name,
    parent: initial.parent,
    email: initial.email,
    phone: initial.phone,
    viber: initial.viber,
    channel: initial.channel,
  }));
  const patch = (next: Partial<StudentInput>) => setForm((current) => ({ ...current, ...next }));
  return (
    <form
      className="question-card hw-card-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(form);
      }}
    >
      <div className="admin-row">
        <label className="field grow">
          <span className="label">{t.hwKidName}</span>
          <input className="text-input" maxLength={40} value={form.name} onChange={(event) => patch({ name: event.target.value })} />
        </label>
        <label className="field grow">
          <span className="label">{t.hwParentName}</span>
          <input className="text-input" maxLength={60} value={form.parent} onChange={(event) => patch({ parent: event.target.value })} />
        </label>
      </div>
      <div className="admin-row">
        <label className="field grow">
          <span className="label">{t.hwEmail}</span>
          <input className="text-input" type="email" maxLength={80} value={form.email} onChange={(event) => patch({ email: event.target.value })} />
        </label>
        <label className="field grow">
          <span className="label">{t.hwPhone}</span>
          <input className="text-input" type="tel" maxLength={30} placeholder="+357" value={form.phone} onChange={(event) => patch({ phone: event.target.value })} />
        </label>
        <label className="field grow">
          <span className="label">{t.hwViberPhone}</span>
          <input className="text-input" type="tel" maxLength={30} placeholder="+357" value={form.viber} onChange={(event) => patch({ viber: event.target.value })} />
        </label>
      </div>
      <div className="field">
        <span className="label">{t.hwChannel}</span>
        <div className="fin-chips" role="radiogroup" aria-label={t.hwChannel}>
          {CHANNELS.map((channel) => (
            <button
              key={channel}
              type="button"
              role="radio"
              aria-checked={form.channel === channel}
              className={form.channel === channel ? "pill on" : "pill"}
              onClick={() => patch({ channel })}
            >
              {channelLabel(channel, t)}
            </button>
          ))}
        </div>
        <p className="fine">{t.hwChannelNote}</p>
      </div>
      <div className="actions">
        <button type="button" className="ghost slim" onClick={onCancel}>{t.hwCancel}</button>
        <button type="submit" className="primary slim">{t.hwSave}</button>
      </div>
    </form>
  );
}

function NewHomework({ room, students, run }: { room: Room; students: Student[]; run: Run }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [due, setDue] = useState("");
  const [subject, setSubject] = useState<SubjectId>("language");
  const [picked, setPicked] = useState<string[]>([]);
  const [attachment, setAttachment] = useState<Attachment | undefined>();
  const [chosen, setChosen] = useState<string[] | null>(null);
  const recipients = chosen ?? students.map((row) => row.id);
  const available = SUBJECTS.filter((item) => topicsFor(room.grade, item.id).some((topic) => canAssign(room.grade, topic.id)));
  const active = available.some((item) => item.id === subject) ? subject : available[0]?.id ?? "language";
  const list = topicsFor(room.grade, active)
    .filter((topic) => canAssign(room.grade, topic.id))
    .map((topic) => localizeTopic(topic, locale));
  const ids = picked.filter((id) => canAssign(room.grade, id));

  if (!open) {
    return (
      <section className="panel">
        <button type="button" className="primary" disabled={students.length === 0} onClick={() => setOpen(true)}>
          {t.hwNewHomework}
        </button>
        {students.length === 0 && <p className="fine">{t.hwNoStudents}</p>}
      </section>
    );
  }

  function toggleTopic(id: string) {
    setPicked((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= LESSON_TOPIC_MAX) return current;
      return [...current, id];
    });
  }

  return (
    <form
      className="panel admin-editor"
      onSubmit={(event) => {
        event.preventDefault();
        run(() => {
          addHomework({ roomId: room.id, title, note, due, grade: room.grade, topicIds: ids, attachment, studentIds: recipients });
          setOpen(false);
          setTitle("");
          setNote("");
          setDue("");
          setPicked([]);
          setAttachment(undefined);
          setChosen(null);
          return t.hwCreated;
        });
      }}
    >
      <h2>{t.hwNewHomework}</h2>
      <div className="admin-row">
        <label className="field grow">
          <span className="label">{t.hwTitle}</span>
          <input className="text-input" maxLength={120} value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label className="field">
          <span className="label">{t.hwDue}</span>
          <input className="text-input" type="date" min={todayKey()} value={due} onChange={(event) => setDue(event.target.value)} />
        </label>
      </div>
      <label className="field">
        <span className="label">{t.hwText}</span>
        <textarea className="text-area" maxLength={2000} value={note} onChange={(event) => setNote(event.target.value)} />
      </label>

      <div className="field">
        <span className="label">{fill(t.hwGames, { max: LESSON_TOPIC_MAX })}</span>
        <p className="fine">{t.hwGamesNote}</p>
        <div className="tabs" role="tablist" aria-label={t.subjects}>
          {available.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active === item.id}
              className={active === item.id ? "tab on" : "tab"}
              onClick={() => setSubject(item.id)}
            >
              {subjectLabel(item.id, t)}
            </button>
          ))}
        </div>
        <p className="fine">{fill(t.hwGamesPicked, { count: ids.length })}</p>
        <div className="topic-list hw-topics">
          {list.map((topic) => (
            <button
              key={topic.id}
              type="button"
              className={ids.includes(topic.id) ? "topic mini on" : "topic mini"}
              aria-pressed={ids.includes(topic.id)}
              onClick={() => toggleTopic(topic.id)}
            >
              <span className="topic-emoji" aria-hidden="true">{topic.emoji}</span>
              <span className="topic-copy">
                <span className="topic-title">{topic.title}</span>
                <span className="topic-skill">{topic.skill}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <span className="label">{t.hwAttach}</span>
        {attachment ? (
          <div className="admin-row">
            <span>📎 {attachment.name}</span>
            <button type="button" className="ghost slim" onClick={() => setAttachment(undefined)}>{t.hwAttachRemove}</button>
          </div>
        ) : (
          <label className="ghost slim hw-file">
            {t.hwAttachPick}
            <input
              type="file"
              accept="application/pdf,image/jpeg,image/png,image/webp"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) run(async () => (setAttachment(await readAttachment(file)), ""));
              }}
            />
          </label>
        )}
      </div>

      <div className="field">
        <span className="label">{t.hwRecipients}</span>
        <div className="admin-row">
          <button type="button" className="ghost slim" onClick={() => setChosen(null)}>{t.hwAll}</button>
          <button type="button" className="ghost slim" onClick={() => setChosen([])}>{t.hwNone}</button>
        </div>
        <div className="hw-checks">
          {students.map((student) => (
            <label key={student.id} className="hw-check">
              <input
                type="checkbox"
                checked={recipients.includes(student.id)}
                onChange={(event) =>
                  setChosen(event.target.checked ? [...recipients, student.id] : recipients.filter((id) => id !== student.id))
                }
              />
              {student.name}
            </label>
          ))}
        </div>
      </div>

      <div className="actions">
        <button type="button" className="ghost" onClick={() => setOpen(false)}>{t.hwCancel}</button>
        <button type="submit" className="primary">{t.hwCreate}</button>
      </div>
    </form>
  );
}

function statusText(status: Delivery, t: ReturnType<typeof useI18n>["t"]): string {
  return { pending: t.hwPending, sent: t.hwSent, done: t.hwDone }[status];
}

function HomeworkCard({ homework, students, run }: { homework: Homework; students: Student[]; run: Run }) {
  const { locale, t } = useI18n();
  const school = useFinance().school;
  const [confirm, setConfirm] = useState(false);
  const [preview, setPreview] = useState(false);
  const rows = Object.entries(homework.recipients)
    .map(([id, delivery]) => ({ student: students.find((row) => row.id === id), delivery }))
    .filter((row): row is { student: Student; delivery: (typeof row)["delivery"] } => row.student !== undefined);
  const sent = rows.filter((row) => row.delivery.status !== "pending").length;
  const done = rows.filter((row) => row.delivery.status === "done").length;
  const code = homeworkCode(homework.grade, homework.topicIds);
  const withFile = canShareFile(homework.attachment);

  function outcome(result: SendResult, student: Student): string {
    if (result === "cancelled") return "";
    if (homework.recipients[student.id]?.status === "pending") setDelivery(homework.id, student.id, "sent");
    if (result === "copied") return t.hwCopied;
    if (result === "shared") return t.hwShared;
    return student.channel === "viber" ? t.hwViberCopied : t.hwOpened;
  }

  function send(student: Student, file: boolean) {
    const message = composeMessage(homework, student, t, locale, school);
    run(async () => {
      const result = file ? await shareMessage(message, homework.attachment) : await sendMessage(student, message, homework.attachment);
      if (result === "missing") return fill(t.hwMissing, { channel: channelLabel(student.channel, t) });
      return outcome(result, student);
    });
  }

  return (
    <article className="question-card hw-card">
      <div className="admin-row hw-card-head">
        <div>
          <h3>{homework.title}</h3>
          <p className="fine">
            {homework.due && `${t.hwDue}: ${homework.due} · `}
            {fill(t.hwProgress, { sent, total: rows.length, done })}
          </p>
          {code && <p className="fine">🎮 {homework.topicIds.length} · {code}</p>}
          {homework.attachment && <p className="fine">📎 {homework.attachment.name}</p>}
        </div>
        <button type="button" className="ghost slim" onClick={() => setPreview((value) => !value)}>{t.hwPreview}</button>
      </div>
      {preview && rows[0] && <pre className="hw-preview">{composeMessage(homework, rows[0].student, t, locale, school).body}</pre>}
      <div className="fin-scroll">
        <table className="fin-table">
          <tbody>
            {rows.map(({ student, delivery }) => (
              <tr key={student.id}>
                <td>
                  <strong>{student.name}</strong>
                  <div className="fine">
                    {channelLabel(student.channel, t)}
                    {student.channel !== "share" && ` · ${contactOf(student) || t.hwNoContact}`}
                  </div>
                </td>
                <td>
                  <span className="fin-status" data-status={delivery.status === "done" ? "paid" : delivery.status === "sent" ? "partial" : "unpaid"}>
                    {statusText(delivery.status, t)}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button type="button" className={delivery.status === "pending" ? "primary slim" : "ghost slim"} onClick={() => send(student, false)}>
                      {delivery.status === "pending" ? t.hwSend : t.hwSendAgain}
                    </button>
                    {withFile && student.channel !== "share" && (
                      <button type="button" className="ghost slim" onClick={() => send(student, true)}>{t.hwShareFile}</button>
                    )}
                    {delivery.status === "done" ? (
                      <button type="button" className="ghost slim" onClick={() => run(() => (setDelivery(homework.id, student.id, "sent"), ""))}>{t.hwUndo}</button>
                    ) : (
                      <button type="button" className="ghost slim" onClick={() => run(() => (setDelivery(homework.id, student.id, "done"), ""))}>{t.hwMarkDone}</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {confirm ? (
        <div className="actions">
          <button type="button" className="ghost slim" onClick={() => setConfirm(false)}>{t.hwCancel}</button>
          <button type="button" className="primary slim danger" onClick={() => run(() => (deleteHomework(homework.id), ""))}>{t.hwDeleteHomework}</button>
        </div>
      ) : (
        <button type="button" className="ghost slim danger" onClick={() => setConfirm(true)}>{t.hwDeleteHomework}</button>
      )}
    </article>
  );
}

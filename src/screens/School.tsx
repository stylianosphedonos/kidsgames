import { useEffect, useState } from "react";
import type { GradeId, SubjectId } from "../data/types";
import { SUBJECTS } from "../data/grades";
import { getTopic, topicsFor } from "../data/curriculum";
import { useContentVersion, useGrades } from "../lib/content";
import { fill, useI18n } from "../lib/i18n";
import { gradeCopy, subjectLabel } from "../lib/labels";
import { localizeTopic } from "../lib/localize";
import {
  LESSON_MINUTES,
  LESSON_TOPIC_MAX,
  decodeLesson,
  encodeLesson,
  formatCode,
  type LessonPlan,
} from "../lib/lessonCode";
import { checkSchoolPin, clearSchool, PIN_MAX, pinCheckShape, pinShape, setSchoolPin } from "../lib/school";
import { readGuard, waitMs, writeGuard } from "../lib/guard";
import { grownUpPair, grownUpPairAgain } from "../lib/grownup";
import { useProfile } from "../lib/progress";
import { Brand } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";

function digits(value: string): string {
  return value.replace(/\D/g, "").slice(0, PIN_MAX);
}

async function noteGrownUp(ok: boolean): Promise<"ok" | "wrong" | "locked"> {
  const lock = await readGuard();
  if (lock.grownUntil > Date.now()) return "locked";
  if (ok) {
    await writeGuard({ grownFails: 0, grownUntil: 0 });
    return "ok";
  }
  const fails = lock.grownFails + 1;
  const wait = waitMs(fails, 3);
  await writeGuard({ grownFails: fails, grownUntil: wait ? Date.now() + wait : 0 });
  return wait ? "locked" : "wrong";
}

export function EnableSchool({ onCancel }: { onCancel: () => void }) {
  const { t } = useI18n();
  const [first, setFirst] = useState(grownUpPair);
  const [second, setSecond] = useState(() => grownUpPairAgain(first));
  const [answer, setAnswer] = useState("");
  const [answerTwo, setAnswerTwo] = useState("");
  const [pin, setPin] = useState("");
  const [again, setAgain] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function refreshQuestions() {
    const next = grownUpPair();
    setFirst(next);
    setSecond(grownUpPairAgain(next));
    setAnswer("");
    setAnswerTwo("");
  }

  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand />
        <button type="button" className="ghost slim" onClick={onCancel}>
          {t.back}
        </button>
      </header>
      <main className="panel gate">
        <p className="kicker">{t.adultsOnly}</p>
        <h1>{t.schoolTitle}</h1>
        <p className="lede">{t.schoolGrownNote}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!pinShape(pin)) {
              setError(t.schoolPinShort);
              return;
            }
            if (pin !== again) {
              setError(t.mismatch);
              return;
            }
            setBusy(true);
            void (async () => {
              const ok = Number(answer.trim()) === first[0] * first[1] && Number(answerTwo.trim()) === second[0] * second[1];
              const gate = await noteGrownUp(ok);
              if (gate !== "ok") {
                setError(gate === "locked" ? t.errLocked : t.errGrownUp);
                refreshQuestions();
                return;
              }
              await setSchoolPin(pin);
            })()
              .catch(() => setError(t.errGeneric))
              .finally(() => setBusy(false));
          }}
        >
          <label className="field">
            <span className="label">{fill(t.grownUpQuestion, { left: first[0], right: first[1] })}</span>
            <input
              className="text-input"
              inputMode="numeric"
              autoComplete="off"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="label">{fill(t.grownUpQuestionTwo, { left: second[0], right: second[1] })}</span>
            <input
              className="text-input"
              inputMode="numeric"
              autoComplete="off"
              value={answerTwo}
              onChange={(event) => setAnswerTwo(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="label">{t.schoolPin}</span>
            <input
              className="text-input pin-input"
              inputMode="numeric"
              autoComplete="off"
              maxLength={PIN_MAX}
              value={pin}
              onChange={(event) => setPin(digits(event.target.value))}
            />
          </label>
          <p className="fine">{t.schoolPinHint}</p>
          <label className="field">
            <span className="label">{t.schoolPinAgain}</span>
            <input
              className="text-input pin-input"
              inputMode="numeric"
              autoComplete="off"
              maxLength={PIN_MAX}
              value={again}
              onChange={(event) => setAgain(digits(event.target.value))}
            />
          </label>
          {error && <p className="feedback bad">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {t.schoolSet}
          </button>
          <PrivacyLink />
        </form>
      </main>
    </div>
  );
}

export function PinGate({
  title,
  onCancel,
  onSuccess,
}: {
  title: string;
  onCancel: () => void;
  onSuccess: () => void;
}) {
  const { t } = useI18n();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <div className="cover">
      <div className="shell narrow">
        <header className="topbar">
          <Brand />
          <button type="button" className="ghost slim" onClick={onCancel}>
            {t.back}
          </button>
        </header>
        <main className="panel gate">
          <h1>{t.schoolTeacher}</h1>
          <p className="lede">{title}</p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!pinCheckShape(pin) || busy) return;
              setBusy(true);
              void checkSchoolPin(pin)
                .then((result) => {
                  if (result === "ok") onSuccess();
                  else {
                    setPin("");
                    setError(result === "locked" ? t.errLocked : t.schoolWrong);
                  }
                })
                .finally(() => setBusy(false));
            }}
          >
            <label className="field">
              <span className="label">{t.schoolPin}</span>
              <input
                className="text-input pin-input"
                inputMode="numeric"
                autoComplete="off"
                maxLength={PIN_MAX}
                value={pin}
                onChange={(event) => setPin(digits(event.target.value))}
              />
            </label>
            {error && <p className="feedback bad">{error}</p>}
            <button className="primary" type="submit" disabled={busy || !pinCheckShape(pin)}>
              {t.continue}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

function LessonQr({ text }: { text: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let live = true;
    void import("qrcode")
      .then((mod) => mod.default.toDataURL(text, { margin: 1, width: 280, errorCorrectionLevel: "M", color: { dark: "#10211f", light: "#ffffff" } }))
      .then((url) => {
        if (live) setSrc(url);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [text]);
  if (!src) return null;
  return <img className="lesson-qr" src={src} alt="" />;
}

export function SchoolHome({ onBegin }: { onBegin: (plan: LessonPlan) => void }) {
  const { t } = useI18n();
  const [view, setView] = useState<"home" | "join" | "pin" | "teach">("home");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  if (view === "pin") {
    return (
      <PinGate
        title={t.schoolPinHint}
        onCancel={() => setView("home")}
        onSuccess={() => setView("teach")}
      />
    );
  }
  if (view === "teach") return <TeacherDesk onBegin={onBegin} onBack={() => setView("home")} />;
  if (view === "join") {
    return (
      <div className="shell narrow">
        <header className="topbar">
          <Brand />
          <button type="button" className="ghost slim" onClick={() => setView("home")}>
            {t.back}
          </button>
        </header>
        <main className="panel gate">
          <h1>{t.schoolJoin}</h1>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const plan = decodeLesson(code);
              if (!plan || plan.ids.some((id) => !getTopic(id, plan.grade))) {
                setError(t.schoolCodeBad);
                return;
              }
              onBegin(plan);
            }}
          >
            <label className="field">
              <span className="label">{t.schoolCode}</span>
              <input
                className="text-input code-input"
                autoComplete="off"
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                value={code}
                onChange={(event) => {
                  setCode(formatCode(event.target.value));
                  setError("");
                }}
              />
            </label>
            {error && <p className="feedback bad">{error}</p>}
            <button className="primary" type="submit">
              {t.start}
            </button>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand />
      </header>
      <main className="panel gate">
        <p className="kicker">{t.schoolTablet}</p>
        <h1>{t.schoolTitle}</h1>
        <p className="lede">{t.schoolLede}</p>
        <button type="button" className="primary" onClick={() => setView("join")}>
          {t.schoolJoin}
        </button>
        <button type="button" className="ghost" onClick={() => setView("pin")}>
          {t.schoolTeacher}
        </button>
        <PrivacyLink />
      </main>
    </div>
  );
}

function TeacherDesk({ onBegin, onBack }: { onBegin: (plan: LessonPlan) => void; onBack: () => void }) {
  const grades = useGrades();
  const { locale, t } = useI18n();
  useContentVersion();
  const profile = useProfile();
  const [grade, setGrade] = useState<GradeId>(profile?.grade ?? "a");
  const [subject, setSubject] = useState<SubjectId>("language");
  const [picked, setPicked] = useState<string[]>([]);
  const [minutes, setMinutes] = useState<(typeof LESSON_MINUTES)[number]>(10);
  const [made, setMade] = useState<LessonPlan | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [closing, setClosing] = useState(false);
  const available = SUBJECTS.filter((item) => topicsFor(grade, item.id).length > 0);
  const active = available.some((item) => item.id === subject) ? subject : available[0]?.id ?? "language";
  const list = topicsFor(grade, active).map((topic) => localizeTopic(topic, locale));
  const code = made ? encodeLesson(made) : null;

  function toggle(id: string) {
    setMade(null);
    setError("");
    setPicked((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= LESSON_TOPIC_MAX) return current;
      return [...current, id];
    });
  }

  function make() {
    const plan = { grade, ids: picked, minutes };
    if (picked.length === 0) {
      setError(t.schoolNeedTopic);
      return;
    }
    if (!encodeLesson(plan)) {
      setError(t.schoolCustom);
      return;
    }
    setError("");
    setCopied(false);
    setMade(plan);
  }

  return (
    <div className="shell">
      <header className="topbar">
        <Brand />
        <button type="button" className="ghost slim" onClick={onBack}>
          {t.back}
        </button>
      </header>
      <main>
        <p className="kicker">{t.schoolTeacher}</p>
        <h1>{t.schoolTitle}</h1>
        <p className="lede">{t.schoolPick}</p>
        <div className="tabs" role="tablist" aria-label={t.grade}>
          {grades.map((item) => {
            const shown = gradeCopy(item.id, t);
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={grade === item.id}
                className={grade === item.id ? "tab on" : "tab"}
                onClick={() => {
                  setGrade(item.id);
                  setPicked([]);
                  setMade(null);
                  setError("");
                }}
              >
                {shown.label}
              </button>
            );
          })}
        </div>
        <p className="label">{t.schoolMinutes}</p>
        <div className="minute-row">
          {LESSON_MINUTES.map((value) => (
            <button
              key={value}
              type="button"
              className={minutes === value ? "tab on" : "tab"}
              aria-pressed={minutes === value}
              onClick={() => {
                setMinutes(value);
                setMade(null);
              }}
            >
              {value}
            </button>
          ))}
        </div>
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
        <p className="fine">{fill(t.schoolSelected, { count: picked.length })}</p>
        <div className="topics">
          {list.map((topic) => {
            const on = picked.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                className={on ? "topic on" : "topic"}
                aria-pressed={on}
                data-subject={topic.subject}
                onClick={() => toggle(topic.id)}
              >
                <span className="topic-emoji" aria-hidden="true">{topic.emoji}</span>
                <span className="topic-copy">
                  <span className="topic-title">{topic.title}</span>
                  <span className="topic-skill">{topic.skill}</span>
                </span>
              </button>
            );
          })}
        </div>
        {error && <p className="feedback bad">{error}</p>}
        <div className="actions stack">
          <button type="button" className="primary" onClick={make}>
            {t.schoolMake}
          </button>
        </div>
        {made && code && (
          <section className="panel gate lesson-card">
            <p className="label">{t.schoolCode}</p>
            <p className="lesson-code">{formatCode(code)}</p>
            <p className="fine">{fill(t.schoolForMinutes, { count: made.minutes })}</p>
            <p className="fine">{t.schoolCodeHint}</p>
            <div className="qr-wrap">
              <LessonQr text={formatCode(code)} />
            </div>
            <button
              type="button"
              className="ghost"
              onClick={() => {
                void navigator.clipboard?.writeText(formatCode(code)).then(() => setCopied(true)).catch(() => undefined);
              }}
            >
              {copied ? t.schoolCopied : t.schoolCopy}
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => {
                if (made.ids.some((id) => !getTopic(id, made.grade))) {
                  setError(t.schoolCodeBad);
                  return;
                }
                onBegin(made);
              }}
            >
              {t.schoolStartHere}
            </button>
          </section>
        )}
        <div className="school-close">
          {closing ? (
            <>
              <p className="fine">{t.schoolCloseAsk}</p>
              <div className="actions">
                <button type="button" className="ghost" onClick={() => setClosing(false)}>
                  {t.stay}
                </button>
                <button
                  type="button"
                  className="primary danger"
                  onClick={() => {
                    try {
                      clearSchool();
                    } catch {
                      setError(t.schoolWrong);
                    }
                  }}
                >
                  {t.schoolClose}
                </button>
              </div>
            </>
          ) : (
            <button type="button" className="ghost danger" onClick={() => setClosing(true)}>
              {t.schoolClose}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export function SittingSummary({
  stars,
  done,
  partial,
  reason,
  onDone,
}: {
  stars: number;
  done: number;
  partial: boolean;
  reason: "time" | "leave";
  onDone: () => void;
}) {
  const { t } = useI18n();
  const profile = useProfile();
  const [pin, setPin] = useState(false);

  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand />
      </header>
      <main className="card result">
        <p className="kicker">{reason === "time" ? t.schoolTimeUp : t.schoolStopped}</p>
        <h1>{t.schoolSitting}</h1>
        <p className="school-stars">★ {stars}</p>
        {stars === 0 && <p>{t.schoolSittingNone}</p>}
        {done > 0 && <p>{done === 1 ? t.schoolOneDone : fill(t.schoolManyDone, { count: done })}</p>}
        {partial && profile && <p className="fine">{t.schoolPartial}</p>}
        <button type="button" className="primary" onClick={() => setPin(true)}>
          {t.schoolEnd}
        </button>
      </main>
      {pin && <PinGate title={t.schoolLeave} onCancel={() => setPin(false)} onSuccess={onDone} />}
    </div>
  );
}

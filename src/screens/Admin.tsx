import { useMemo, useState } from "react";
import { AVATARS, GRADES, SUBJECTS } from "../data/grades";
import type { GradeId, Question, SavedContent, SubjectId, Topic } from "../data/types";
import {
  blankQuestion,
  changeKind,
  cleanContent,
  getFocuses,
  getTopics,
  isSaved,
  publishContent,
  resetContent,
  revertContent,
  saveContent,
  validateContent,
} from "../lib/content";
import { starWord, streakLabel } from "../lib/format";
import { catalog, fill, useI18n, type Copy, type Locale } from "../lib/i18n";
import { isImageAvatar } from "../lib/avatar";
import { avatarLabel, defaultFocus, gradeCopy, subjectLabel } from "../lib/labels";
import { localizeTopic } from "../lib/localize";
import { Accounts } from "./Accounts";
import { Classes } from "./Classes";
import { Finance } from "./Finance";
import { PushApps } from "./Push";
import {
  clearProfile,
  gradeStars,
  resetProgress,
  streakCount,
  updateProfile,
  useProfile,
} from "../lib/progress";
import { AvatarFace } from "../components/AvatarFace";
import { ChildSwitch } from "../components/ChildSwitch";
import { Brand } from "../components/Logo";

function kinds(copy: Copy): { id: Question["kind"]; label: string }[] {
  return [
    { id: "choice", label: copy.kindChoice },
    { id: "multi", label: copy.kindMulti },
    { id: "match", label: copy.kindMatch },
    { id: "bonds", label: copy.kindBonds },
    { id: "order", label: copy.kindOrder },
    { id: "input", label: copy.kindInput },
  ];
}

type FocusMap = Record<GradeId, string>;

function focusMap(locale: Locale): FocusMap {
  const saved = getFocuses(locale);
  return Object.fromEntries(
    GRADES.map((grade) => [grade.id, saved[grade.id] ?? defaultFocus(grade.id, catalog(locale))]),
  ) as FocusMap;
}

function focusMaps(): Record<Locale, FocusMap> {
  return { el: focusMap("el"), en: focusMap("en") };
}

function focusesToSave(map: FocusMap, locale: Locale): Partial<Record<GradeId, string>> {
  const next: Partial<Record<GradeId, string>> = {};
  for (const grade of GRADES) {
    const value = map[grade.id].trim();
    if (value && value !== defaultFocus(grade.id, catalog(locale))) next[grade.id] = value;
  }
  return next;
}

function contentOf(topics: Topic[], focuses: Record<Locale, FocusMap>): SavedContent {
  return { topics, focuses: focusesToSave(focuses.el, "el"), focusesEn: focusesToSave(focuses.en, "en") };
}

function readTopic(topic: Topic, locale: Locale): Topic {
  if (locale === "el") return topic;
  const { en: _en, ...english } = localizeTopic(topic, "en");
  return english;
}

function bothLanguages(topic: Topic, op: (questions: Question[]) => Question[]): Topic {
  const english = readTopic(topic, "en");
  return {
    ...topic,
    questions: op(topic.questions),
    en: { title: english.title, skill: english.skill, lesson: english.lesson, questions: op(english.questions) },
  };
}

function writeTopic(topic: Topic, next: Topic, locale: Locale): Topic {
  if (locale === "el") return next;
  return {
    ...topic,
    grade: next.grade,
    subject: next.subject,
    emoji: next.emoji,
    en: { title: next.title, skill: next.skill, lesson: next.lesson, questions: next.questions },
  };
}

export function Admin({
  onClose,
  onLogout,
  onPreview,
}: {
  onClose: () => void;
  onLogout: () => void;
  onPreview: (topic: Topic) => void;
}) {
  return <AdminDesk onClose={onClose} onLogout={onLogout} onPreview={onPreview} />;
}

function AdminDesk({
  onClose,
  onLogout,
  onPreview,
}: {
  onClose: () => void;
  onLogout: () => void;
  onPreview: (topic: Topic) => void;
}) {
  const profile = useProfile();
  const { locale, t } = useI18n();
  const [tab, setTab] = useState<"topics" | "grades" | "classes" | "accounts" | "finance" | "apps" | "child">("topics");
  const [topics, setTopics] = useState<Topic[]>(() => structuredClone(getTopics()));
  const [focuses, setFocuses] = useState(focusMaps);
  const [grade, setGrade] = useState<GradeId>(profile?.grade ?? "a");
  const [subject, setSubject] = useState<SubjectId>("language");
  const [selectedId, setSelectedId] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const draft = useMemo(() => contentOf(topics, focuses), [topics, focuses]);
  const issues = validateContent(cleanContent(draft));
  const dirty = !isSaved(draft);
  const visible = topics.filter((topic) => topic.grade === grade && topic.subject === subject);
  const selected = visible.find((topic) => topic.id === selectedId) ?? visible[0];

  function patch(id: string, update: (topic: Topic) => Topic) {
    setTopics((current) =>
      current.map((topic) => (topic.id === id ? writeTopic(topic, update(readTopic(topic, locale)), locale) : topic)),
    );
    setMessage("");
  }

  function editQuestions(id: string, op: (questions: Question[]) => Question[]) {
    setTopics((current) => current.map((topic) => (topic.id === id ? bothLanguages(topic, op) : topic)));
    setMessage("");
  }

  function moveTopic(id: string, direction: -1 | 1) {
    setTopics((current) => {
      const group = current.filter((topic) => topic.grade === grade && topic.subject === subject);
      const index = group.findIndex((topic) => topic.id === id);
      const other = group[index + direction];
      if (!other) return current;
      const next = current.slice();
      const from = next.findIndex((topic) => topic.id === id);
      const to = next.findIndex((topic) => topic.id === other.id);
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  }

  function addTopic() {
    const blank: Topic = {
      id: `custom-${Date.now().toString(36)}`,
      grade,
      subject,
      emoji: "✨",
      title: "",
      skill: "",
      lesson: "",
      questions: [blankQuestion("choice")],
      en: { title: "", skill: "", lesson: "", questions: [blankQuestion("choice")] },
    };
    const topic = writeTopic(blank, { ...readTopic(blank, locale), title: t.newTopicTitle }, locale);
    setTopics((current) => [...current, topic]);
    setSelectedId(topic.id);
    setMessage("");
  }

  function duplicateTopic(topic: Topic) {
    const clone = bothLanguages({ ...structuredClone(topic), id: `custom-${Date.now().toString(36)}` }, (questions) => questions);
    const shown = readTopic(clone, locale);
    const copy = writeTopic(clone, { ...shown, title: `${shown.title} ${t.copySuffix}` }, locale);
    setTopics((current) => {
      const index = current.findIndex((item) => item.id === topic.id);
      const next = current.slice();
      next.splice(index + 1, 0, copy);
      return next;
    });
    setSelectedId(copy.id);
  }

  async function save() {
    const content = cleanContent(draft);
    const problems = validateContent(content);
    if (problems.length > 0) {
      setMessage(problems[0]);
      return;
    }
    setBusy(true);
    try {
      await saveContent(content);
      setTopics(content.topics);
      setMessage(t.savedOk);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : t.saveFailed);
    } finally {
      setBusy(false);
    }
  }

  async function restore() {
    setBusy(true);
    try {
      await resetContent();
      setTopics(structuredClone(getTopics()));
      setFocuses(focusMaps());
      setMessage(t.restoreOk);
      setConfirmReset(false);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : t.restoreFailed);
    } finally {
      setBusy(false);
    }
  }

  function preview(topic: Topic) {
    publishContent(draft, false);
    onPreview(topic);
  }

  function requestClose() {
    if (dirty) setConfirmClose(true);
    else onClose();
  }

  const questionCount = topics.reduce((sum, topic) => sum + topic.questions.length, 0);

  return (
    <div className="shell admin">
      <header className="topbar">
        <Brand />
        <div className="stats">
          <p className="stat">{dirty ? t.dirtyState : t.savedState}</p>
          <button type="button" className="primary slim" disabled={busy || issues.length > 0} onClick={() => void save()}>
            {t.save}
          </button>
          <button
            type="button"
            className="ghost slim"
            onClick={() => {
              if (dirty) setConfirmLogout(true);
              else onLogout();
            }}
          >
            {t.logout}
          </button>
          <button type="button" className="ghost slim" onClick={requestClose}>
            {t.close}
          </button>
        </div>
      </header>
      <main className="admin-main">
        <div className="tabs" role="tablist" aria-label={t.admin}>
          {(
            [
              ["topics", t.topics],
              ["grades", t.grades],
              ["classes", t.hwTab],
              ["accounts", t.accounts],
              ["finance", t.finance],
              ["apps", t.appsTab],
              ["child", t.child],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? "tab on" : "tab"}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="fine">
          {fill(t.topicCount, { topics: topics.length, questions: questionCount })}
          {dirty ? ` · ${t.dirtyNote}` : ""}
        </p>
        {issues.length > 0 && (
          <div className="panel issues">
            {issues.slice(0, 6).map((issue) => (
              <p key={issue}>{issue}</p>
            ))}
          </div>
        )}
        {message && <p className="feedback">{message}</p>}
        {confirmClose && (
          <div className="panel actions">
            <p>{t.unsaved}</p>
            <button type="button" className="ghost" onClick={() => setConfirmClose(false)}>
              {t.stay}
            </button>
            <button
              type="button"
              className="primary danger"
              onClick={() => {
                revertContent();
                onClose();
              }}
            >
              {t.closeWithout}
            </button>
          </div>
        )}
        {confirmLogout && (
          <div className="panel actions">
            <p>{t.logoutDirty}</p>
            <button type="button" className="ghost" onClick={() => setConfirmLogout(false)}>
              {t.stay}
            </button>
            <button
              type="button"
              className="primary danger"
              onClick={() => {
                revertContent();
                onLogout();
              }}
            >
              {t.logoutWithout}
            </button>
          </div>
        )}

        {tab === "topics" && (
          <div className="admin-layout">
            <section className="panel admin-list">
              <div className="admin-filters">
                <select className="text-input" aria-label={t.grade} value={grade} onChange={(event) => setGrade(event.target.value as GradeId)}>
                  {GRADES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {gradeCopy(item.id, t).label}
                    </option>
                  ))}
                </select>
                <select className="text-input" aria-label={t.subject} value={subject} onChange={(event) => setSubject(event.target.value as SubjectId)}>
                  {SUBJECTS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {subjectLabel(item.id, t)}
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" className="primary" onClick={addTopic}>
                {t.newTopic}
              </button>
              <div className="topic-list">
                {visible.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    className={selected?.id === topic.id ? "topic mini on" : "topic mini"}
                    onClick={() => setSelectedId(topic.id)}
                  >
                    <span className="topic-emoji" aria-hidden="true">{topic.emoji}</span>
                    <span className="topic-copy">
                      <span className="topic-title">{readTopic(topic, locale).title}</span>
                      <span className="topic-skill">{fill(t.questionsCount, { count: topic.questions.length })}</span>
                    </span>
                  </button>
                ))}
                {visible.length === 0 && <p className="fine">{t.noTopics}</p>}
              </div>
            </section>
            {selected && (
              <TopicEditor
                topic={readTopic(selected, locale)}
                onChange={(update) => patch(selected.id, update)}
                onQuestions={(op) => editQuestions(selected.id, op)}
                onGrade={setGrade}
                onSubject={setSubject}
                onMove={(direction) => moveTopic(selected.id, direction)}
                onDuplicate={() => duplicateTopic(selected)}
                onDelete={() => {
                  setTopics((current) => current.filter((topic) => topic.id !== selected.id));
                  setSelectedId("");
                }}
                onPreview={() => preview(selected)}
              />
            )}
          </div>
        )}

        {tab === "grades" && (
          <section className="panel admin-editor">
            <h2>{t.gradeLines}</h2>
            <p className="fine">{t.gradeLinesNote}</p>
            {GRADES.map((item) => (
              <label key={item.id} className="field">
                <span className="label">{gradeCopy(item.id, t).title}</span>
                <input
                  className="text-input"
                  value={focuses[locale][item.id]}
                  onChange={(event) =>
                    setFocuses((current) => ({
                      ...current,
                      [locale]: { ...current[locale], [item.id]: event.target.value },
                    }))
                  }
                />
              </label>
            ))}
          </section>
        )}

        {tab === "child" && <ChildPanel confirmClear={confirmClear} setConfirmClear={setConfirmClear} />}
        {tab === "classes" && <Classes />}
        {tab === "accounts" && <Accounts />}
        {tab === "finance" && <Finance />}
        {tab === "apps" && <PushApps />}

        {tab !== "classes" && tab !== "accounts" && tab !== "finance" && tab !== "apps" && <section className="panel danger-zone">
          {!confirmReset ? (
            <button type="button" className="ghost danger" onClick={() => setConfirmReset(true)}>
              {t.restore}
            </button>
          ) : (
            <div className="actions">
              <button type="button" className="ghost" onClick={() => setConfirmReset(false)}>
                {t.keepEdits}
              </button>
              <button type="button" className="primary danger" disabled={busy} onClick={() => void restore()}>
                {t.confirmRestore}
              </button>
            </div>
          )}
          <p className="fine">{t.restoreNote}</p>
        </section>}
      </main>
    </div>
  );
}

function TopicEditor({
  topic,
  onChange,
  onQuestions,
  onGrade,
  onSubject,
  onMove,
  onDuplicate,
  onDelete,
  onPreview,
}: {
  topic: Topic;
  onChange: (update: (topic: Topic) => Topic) => void;
  onQuestions: (op: (questions: Question[]) => Question[]) => void;
  onGrade: (grade: GradeId) => void;
  onSubject: (subject: SubjectId) => void;
  onMove: (direction: -1 | 1) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onPreview: () => void;
}) {
  const { t } = useI18n();
  const [confirmDelete, setConfirmDelete] = useState(false);

  function setQuestion(index: number, question: Question) {
    onChange((current) => ({
      ...current,
      questions: current.questions.map((item, itemIndex) => (itemIndex === index ? question : item)),
    }));
  }

  function moveQuestion(index: number, direction: -1 | 1) {
    onQuestions((current) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= current.length) return current;
      const questions = current.slice();
      [questions[index], questions[nextIndex]] = [questions[nextIndex], questions[index]];
      return questions;
    });
  }

  return (
    <section className="panel admin-editor">
      <p className="fine">{t.contentNote}</p>
      <div className="admin-row">
        <label className="field emoji-field">
          <span className="label">{t.emoji}</span>
          <input
            className="text-input"
            aria-label={t.emoji}
            maxLength={4}
            value={topic.emoji}
            onChange={(event) => onChange((current) => ({ ...current, emoji: event.target.value }))}
          />
        </label>
        <label className="field grow">
          <span className="label">{t.title}</span>
          <input
            className="text-input"
            value={topic.title}
            onChange={(event) => onChange((current) => ({ ...current, title: event.target.value }))}
          />
        </label>
      </div>
      <label className="field">
        <span className="label">{t.skill}</span>
        <input
          className="text-input"
          value={topic.skill}
          onChange={(event) => onChange((current) => ({ ...current, skill: event.target.value }))}
        />
      </label>
      <label className="field">
        <span className="label">{t.lessonBefore}</span>
        <textarea
          className="text-area"
          value={topic.lesson}
          onChange={(event) => onChange((current) => ({ ...current, lesson: event.target.value }))}
        />
      </label>
      <div className="admin-row">
        <label className="field grow">
          <span className="label">{t.grade}</span>
          <select
            className="text-input"
            value={topic.grade}
            onChange={(event) => {
              const next = event.target.value as GradeId;
              onChange((current) => ({ ...current, grade: next }));
              onGrade(next);
            }}
          >
            {GRADES.map((item) => (
              <option key={item.id} value={item.id}>
                {gradeCopy(item.id, t).title}
              </option>
            ))}
          </select>
        </label>
        <label className="field grow">
          <span className="label">{t.subject}</span>
          <select
            className="text-input"
            value={topic.subject === "mixed" ? "language" : topic.subject}
            onChange={(event) => {
              const next = event.target.value as SubjectId;
              onChange((current) => ({ ...current, subject: next }));
              onSubject(next);
            }}
          >
            {SUBJECTS.map((item) => (
              <option key={item.id} value={item.id}>
                {subjectLabel(item.id, t)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="fine">{fill(t.code, { id: topic.id })}</p>
      <div className="actions">
        <button type="button" className="ghost slim" onClick={() => onMove(-1)}>{t.up}</button>
        <button type="button" className="ghost slim" onClick={() => onMove(1)}>{t.down}</button>
        <button type="button" className="ghost slim" onClick={onDuplicate}>{t.copy}</button>
        <button type="button" className="primary slim" onClick={onPreview}>{t.preview}</button>
      </div>
      {topic.questions.map((question, index) => (
        <QuestionEditor
          key={`${topic.id}-${index}`}
          index={index}
          question={question}
          total={topic.questions.length}
          onChange={(next) => setQuestion(index, next)}
          onMove={(direction) => moveQuestion(index, direction)}
          onDelete={() => onQuestions((questions) => questions.filter((_, itemIndex) => itemIndex !== index))}
        />
      ))}
      <button
        type="button"
        className="ghost"
        onClick={() => onQuestions((questions) => [...questions, blankQuestion("choice")])}
      >
        {t.newQuestion}
      </button>
      {!confirmDelete ? (
        <button type="button" className="ghost danger" onClick={() => setConfirmDelete(true)}>
          {t.deleteTopic}
        </button>
      ) : (
        <div className="actions">
          <button type="button" className="ghost" onClick={() => setConfirmDelete(false)}>
            {t.keep}
          </button>
          <button type="button" className="primary danger" onClick={onDelete}>
            {t.yesDelete}
          </button>
        </div>
      )}
    </section>
  );
}

function QuestionEditor({
  index,
  question,
  total,
  onChange,
  onMove,
  onDelete,
}: {
  index: number;
  question: Question;
  total: number;
  onChange: (question: Question) => void;
  onMove: (direction: -1 | 1) => void;
  onDelete: () => void;
}) {
  const { t } = useI18n();
  return (
    <article className="question-card">
      <div className="admin-row">
        <p className="label">{fill(t.questionN, { n: index + 1 })}</p>
        <select
          className="text-input"
          aria-label={t.questionKind}
          value={question.kind}
          onChange={(event) => onChange(changeKind(question, event.target.value as Question["kind"]))}
        >
          {kinds(t).map((kind) => (
            <option key={kind.id} value={kind.id}>
              {kind.label}
            </option>
          ))}
        </select>
        <button type="button" className="ghost slim" disabled={index === 0} onClick={() => onMove(-1)}>
          {t.up}
        </button>
        <button type="button" className="ghost slim" disabled={index === total - 1} onClick={() => onMove(1)}>
          {t.down}
        </button>
        <button type="button" className="ghost slim danger" onClick={onDelete}>
          {t.delete}
        </button>
      </div>
      {(question.kind === "choice" || question.kind === "multi" || question.kind === "input") && (
        <label className="field">
          <span className="label">{t.passage}</span>
          <textarea
            className="text-area"
            value={question.passage ?? ""}
            onChange={(event) => onChange({ ...question, passage: event.target.value || undefined })}
          />
        </label>
      )}
      <label className="field">
        <span className="label">{t.prompt}</span>
        <textarea className="text-area" value={question.prompt} onChange={(event) => onChange({ ...question, prompt: event.target.value })} />
      </label>
      {question.kind === "choice" && (
        <ChoiceFields group={`choice-${index}`} question={question} onChange={onChange} />
      )}
      {question.kind === "multi" && (
        <MultiFields question={question} onChange={onChange} />
      )}
      {question.kind === "match" && (
        <PairFields
          rows={question.pairs}
          leftLabel={t.left}
          rightLabel={t.right}
          onChange={(pairs) => onChange({ ...question, pairs })}
        />
      )}
      {question.kind === "bonds" && (
        <BondsFields question={question} onChange={onChange} />
      )}
      {question.kind === "order" && (
        <OrderFields question={question} onChange={onChange} />
      )}
      {question.kind === "input" && (
        <label className="field">
          <span className="label">{t.accepted}</span>
          <textarea
            className="text-area"
            value={question.answers.join("\n")}
            onChange={(event) => onChange({ ...question, answers: event.target.value.split("\n") })}
          />
        </label>
      )}
      <label className="field">
        <span className="label">{t.why}</span>
        <textarea className="text-area" value={question.why} onChange={(event) => onChange({ ...question, why: event.target.value })} />
      </label>
    </article>
  );
}

function ChoiceFields({
  group,
  question,
  onChange,
}: {
  group: string;
  question: Extract<Question, { kind: "choice" }>;
  onChange: (question: Question) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="field">
      <span className="label">{t.choiceMark}</span>
      {question.options.map((option, index) => (
        <div key={index} className="pair-row">
          <input
            type="radio"
            name={group}
            checked={question.answer === index}
            aria-label={fill(t.correctOption, { n: index + 1 })}
            onChange={() => onChange({ ...question, answer: index })}
          />
          <input
            className="text-input"
            value={option}
            aria-label={fill(t.optionN, { n: index + 1 })}
            onChange={(event) =>
              onChange({
                ...question,
                options: question.options.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)),
              })
            }
          />
          <button
            type="button"
            className="ghost slim"
            disabled={question.options.length <= 2}
            onClick={() => {
              const options = question.options.filter((_, itemIndex) => itemIndex !== index);
              const answer = question.answer === index ? 0 : question.answer > index ? question.answer - 1 : question.answer;
              onChange({ ...question, options, answer });
            }}
          >
            {t.delete}
          </button>
        </div>
      ))}
      <button type="button" className="ghost slim" onClick={() => onChange({ ...question, options: [...question.options, ""] })}>
        {t.anotherOption}
      </button>
    </div>
  );
}

function MultiFields({
  question,
  onChange,
}: {
  question: Extract<Question, { kind: "multi" }>;
  onChange: (question: Question) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="field">
      <span className="label">{t.multiMark}</span>
      {question.options.map((option, index) => (
        <div key={index} className="pair-row">
          <input
            type="checkbox"
            checked={question.answers.includes(index)}
            aria-label={fill(t.correctOption, { n: index + 1 })}
            onChange={(event) => {
              const answers = event.target.checked
                ? [...question.answers, index].sort((left, right) => left - right)
                : question.answers.filter((answer) => answer !== index);
              onChange({ ...question, answers });
            }}
          />
          <input
            className="text-input"
            value={option}
            aria-label={fill(t.optionN, { n: index + 1 })}
            onChange={(event) =>
              onChange({
                ...question,
                options: question.options.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)),
              })
            }
          />
          <button
            type="button"
            className="ghost slim"
            disabled={question.options.length <= 2}
            onClick={() => {
              const options = question.options.filter((_, itemIndex) => itemIndex !== index);
              const answers = question.answers
                .filter((answer) => answer !== index)
                .map((answer) => (answer > index ? answer - 1 : answer));
              onChange({ ...question, options, answers });
            }}
          >
            {t.delete}
          </button>
        </div>
      ))}
      <button type="button" className="ghost slim" onClick={() => onChange({ ...question, options: [...question.options, ""] })}>
        {t.anotherOption}
      </button>
    </div>
  );
}

function PairFields({
  rows,
  leftLabel,
  rightLabel,
  onChange,
}: {
  rows: [string, string][];
  leftLabel: string;
  rightLabel: string;
  onChange: (rows: [string, string][]) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="field">
      <span className="label">{fill(t.leftAndRight, { left: leftLabel, right: rightLabel })}</span>
      {rows.map(([left, right], index) => (
        <div key={index} className="pair-row">
          <input
            className="text-input"
            aria-label={`${leftLabel} ${index + 1}`}
            value={left}
            onChange={(event) => onChange(rows.map((row, rowIndex) => (rowIndex === index ? [event.target.value, row[1]] : row)))}
          />
          <input
            className="text-input"
            aria-label={`${rightLabel} ${index + 1}`}
            value={right}
            onChange={(event) => onChange(rows.map((row, rowIndex) => (rowIndex === index ? [row[0], event.target.value] : row)))}
          />
          <button
            type="button"
            className="ghost slim"
            disabled={rows.length <= 2}
            onClick={() => onChange(rows.filter((_, rowIndex) => rowIndex !== index))}
          >
            {t.delete}
          </button>
        </div>
      ))}
      <button type="button" className="ghost slim" onClick={() => onChange([...rows, ["", ""]])}>
        {t.anotherPair}
      </button>
    </div>
  );
}

function BondsFields({
  question,
  onChange,
}: {
  question: Extract<Question, { kind: "bonds" }>;
  onChange: (question: Question) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="field">
      <label className="field">
        <span className="label">{t.sum}</span>
        <input
          className="text-input"
          type="number"
          value={question.target}
          onChange={(event) => onChange({ ...question, target: Number(event.target.value) })}
        />
      </label>
      {question.pairs.map(([left, right], index) => (
        <div key={index} className="pair-row">
          <input
            className="text-input"
            type="number"
            aria-label={fill(t.firstNumber, { n: index + 1 })}
            value={left}
            onChange={(event) =>
              onChange({
                ...question,
                pairs: question.pairs.map((pair, pairIndex) =>
                  pairIndex === index ? [Number(event.target.value), pair[1]] : pair,
                ),
              })
            }
          />
          <input
            className="text-input"
            type="number"
            aria-label={fill(t.secondNumber, { n: index + 1 })}
            value={right}
            onChange={(event) =>
              onChange({
                ...question,
                pairs: question.pairs.map((pair, pairIndex) =>
                  pairIndex === index ? [pair[0], Number(event.target.value)] : pair,
                ),
              })
            }
          />
          <button
            type="button"
            className="ghost slim"
            disabled={question.pairs.length <= 1}
            onClick={() => onChange({ ...question, pairs: question.pairs.filter((_, pairIndex) => pairIndex !== index) })}
          >
            {t.delete}
          </button>
        </div>
      ))}
      <button type="button" className="ghost slim" onClick={() => onChange({ ...question, pairs: [...question.pairs, [0, question.target]] })}>
        {t.anotherPair}
      </button>
    </div>
  );
}

function OrderFields({
  question,
  onChange,
}: {
  question: Extract<Question, { kind: "order" }>;
  onChange: (question: Question) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="field">
      <label className="field">
        <span className="label">{t.howJoin}</span>
        <select
          className="text-input"
          value={question.join}
          onChange={(event) => onChange({ ...question, join: event.target.value as "word" | "syllable" })}
        >
          <option value="word">{t.joinSpace}</option>
          <option value="syllable">{t.joinTight}</option>
        </select>
      </label>
      <span className="label">{t.pieces}</span>
      {question.parts.map((part, index) => (
        <div key={index} className="pair-row">
          <input
            className="text-input"
            aria-label={fill(t.pieceN, { n: index + 1 })}
            value={part}
            onChange={(event) =>
              onChange({
                ...question,
                parts: question.parts.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)),
              })
            }
          />
          <button
            type="button"
            className="ghost slim"
            disabled={question.parts.length <= 2}
            onClick={() => onChange({ ...question, parts: question.parts.filter((_, itemIndex) => itemIndex !== index) })}
          >
            {t.delete}
          </button>
        </div>
      ))}
      <button type="button" className="ghost slim" onClick={() => onChange({ ...question, parts: [...question.parts, ""] })}>
        {t.anotherPiece}
      </button>
    </div>
  );
}

function ChildPanel({
  confirmClear,
  setConfirmClear,
}: {
  confirmClear: boolean;
  setConfirmClear: (value: boolean) => void;
}) {
  const profile = useProfile();
  const { t } = useI18n();
  const [confirmReset, setConfirmReset] = useState(false);
  if (!profile) {
    return (
      <section className="panel">
        <h2>{t.childHere}</h2>
        <p>{t.noChild}</p>
      </section>
    );
  }
  return (
    <section className="panel admin-editor">
      <h2>{t.childHere}</h2>
      <ChildSwitch />
      <p className="fine">{fill(t.starsInGrade, { stars: starWord(gradeStars(profile)), streak: streakLabel(streakCount(profile.days)) })}</p>
      <label className="field">
        <span className="label">{t.name}</span>
        <input className="text-input" maxLength={20} value={profile.name} onChange={(event) => updateProfile({ name: event.target.value })} />
      </label>
      <p className="label">{t.avatar}</p>
      <div className="avatars">
        {isImageAvatar(profile.avatar) && (
          <div className="avatar on photo" aria-current="true">
            <AvatarFace value={profile.avatar} />
          </div>
        )}
        {AVATARS.map((item) => (
          <button
            key={item.emoji}
            type="button"
            className={profile.avatar === item.emoji ? "avatar on" : "avatar"}
            aria-label={avatarLabel(item.emoji, t)}
            onClick={() => updateProfile({ avatar: item.emoji })}
          >
            <span aria-hidden="true">{item.emoji}</span>
          </button>
        ))}
      </div>
      <p className="label">{t.grade}</p>
      <div className="grades compact">
        {GRADES.map((item) => (
          <button
            key={item.id}
            type="button"
            data-grade={item.id}
            className={profile.grade === item.id ? "grade on" : "grade"}
            onClick={() => updateProfile({ grade: item.id })}
          >
            <span className="grade-label">{gradeCopy(item.id, t).label}</span>
          </button>
        ))}
      </div>
      {!confirmReset ? (
        <button type="button" className="ghost danger" onClick={() => setConfirmReset(true)}>
          {t.clearStars}
        </button>
      ) : (
        <div className="actions">
          <button type="button" className="ghost" onClick={() => setConfirmReset(false)}>
            {t.keepStars}
          </button>
          <button
            type="button"
            className="primary danger"
            onClick={() => {
              resetProgress();
              setConfirmReset(false);
            }}
          >
            {t.confirmClearStars}
          </button>
        </div>
      )}
      {!confirmClear ? (
        <button type="button" className="ghost danger" onClick={() => setConfirmClear(true)}>
          {t.clearProfile}
        </button>
      ) : (
        <div className="actions">
          <button type="button" className="ghost" onClick={() => setConfirmClear(false)}>
            {t.keepProfile}
          </button>
          <button
            type="button"
            className="primary danger"
            onClick={() => {
              clearProfile();
              setConfirmClear(false);
            }}
          >
            {t.confirmClearProfile}
          </button>
        </div>
      )}
    </section>
  );
}

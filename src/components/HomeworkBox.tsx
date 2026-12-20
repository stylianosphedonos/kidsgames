import { useState } from "react";
import { getTopic } from "../data/curriculum";
import type { GradeId } from "../data/types";
import { fill, useI18n } from "../lib/i18n";
import { addAssigned, planOf, playedSince, removeAssigned, useInbox } from "../lib/inbox";
import { formatCode } from "../lib/lessonCode";
import { localizeTopic } from "../lib/localize";
import type { Profile } from "../lib/progress";

export function HomeworkBox({
  profile,
  canEdit,
  onPlay,
}: {
  profile: Profile;
  canEdit: boolean;
  onPlay: (id: string, grade: GradeId) => void;
}) {
  const { locale, t } = useI18n();
  const rows = useInbox(profile.id);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  return (
    <section className="homework-box">
      {rows.length > 0 && <h2>{t.hwKidTitle}</h2>}
      {rows.map((row) => {
        const plan = planOf(row);
        if (!plan) return null;
        const left = plan.ids.filter((id) => !playedSince(row, profile, id)).length;
        return (
          <div key={row.code} className="homework-item">
            <p className="label">
              {left === 0 ? t.hwKidAllDone : fill(t.hwKidLeft, { count: left })}
              <span className="fine"> · {row.code}</span>
            </p>
            <div className="topics">
              {plan.ids.map((id) => {
                const found = getTopic(id, plan.grade);
                if (!found) return null;
                const topic = localizeTopic(found, locale);
                const done = playedSince(row, profile, id);
                return (
                  <button key={id} type="button" className="topic" data-subject={topic.subject} onClick={() => onPlay(id, plan.grade)}>
                    <span className="topic-emoji" aria-hidden="true">{done ? "✅" : topic.emoji}</span>
                    <span className="topic-copy">
                      <span className="topic-title">{topic.title}</span>
                      <span className="topic-skill">{topic.skill}</span>
                    </span>
                    <span className="go">{done ? t.again : t.play}</span>
                  </button>
                );
              })}
            </div>
            {canEdit && (
              <button type="button" className="text-link" onClick={() => removeAssigned(profile.id, row.code)}>
                {t.hwKidRemove}
              </button>
            )}
          </div>
        );
      })}
      {open ? (
        <form
          className="admin-row"
          onSubmit={(event) => {
            event.preventDefault();
            const result = addAssigned(profile, code);
            if (result === "ok") {
              setCode("");
              setError("");
              setOpen(false);
            } else setError(result === "have" ? t.hwKidHave : t.hwKidBad);
          }}
        >
          <label className="field grow">
            <span className="label">{t.hwKidCode}</span>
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
          <button type="submit" className="primary slim">{t.hwKidAdd}</button>
          {error && <p className="feedback bad">{error}</p>}
        </form>
      ) : (
        <button type="button" className="suggest" onClick={() => setOpen(true)}>
          📚 {t.hwKidOpen}
        </button>
      )}
    </section>
  );
}

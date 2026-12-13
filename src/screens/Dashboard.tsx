import { useState } from "react";
import type { SubjectId } from "../data/types";
import { GRADES, SUBJECTS } from "../data/grades";
import { dailyTopic, suggestedTopic, topicsFor } from "../data/curriculum";
import { useSession } from "../lib/auth";
import { useContentVersion } from "../lib/content";
import { fill, useI18n } from "../lib/i18n";
import { gradeCopy, subjectLabel } from "../lib/labels";
import { localizeTopic } from "../lib/localize";
import { gradeStars, streakCount, updateProfile, useProfile } from "../lib/progress";
import { greekDate, meterStars, starWord, streakLabel, todayKey } from "../lib/format";
import { maxStars } from "../lib/questions";
import { AvatarFace } from "../components/AvatarFace";
import { ChildSwitch } from "../components/ChildSwitch";
import { Brand } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";
import { Stars } from "../components/Stars";

export function Dashboard({
  onPlay,
  onParent,
  onAdmin,
  onStars,
  onAddChild,
}: {
  onPlay: (id: string) => void;
  onParent: () => void;
  onAdmin: () => void;
  onStars: () => void;
  onAddChild: () => void;
}) {
  const profile = useProfile();
  const session = useSession();
  const canEdit = session?.role === "parent";
  const { locale, t } = useI18n();
  useContentVersion();
  const [subject, setSubject] = useState<SubjectId>("language");
  if (!profile) return null;

  const grade = gradeCopy(profile.grade, t);
  const date = todayKey();
  const daily = localizeTopic(dailyTopic(profile.grade, date), locale);
  const suggestedRaw = suggestedTopic(profile.grade, profile.topics);
  const suggested = suggestedRaw ? localizeTopic(suggestedRaw, locale) : undefined;
  const suggestedStars = suggested ? profile.topics[suggested.id]?.stars ?? 0 : 0;
  const today = profile.days[date] ?? 0;
  const goal = Math.min(today, 3);
  const dailyDone = (profile.topics[daily.id]?.sessions ?? 0) > 0;
  const available = SUBJECTS.filter((item) => topicsFor(profile.grade, item.id).length > 0);
  const active = available.some((item) => item.id === subject) ? subject : available[0]?.id ?? "language";
  const list = topicsFor(profile.grade, active).map((topic) => localizeTopic(topic, locale));

  return (
    <div className="shell">
      <header className="topbar">
        <Brand onRegister={onAdmin} onParents={onParent} />
        <div className="stats">
          <button type="button" className="stat" onClick={onStars}>
            ★ {starWord(gradeStars(profile))}
          </button>
          <button type="button" className="stat" onClick={onStars}>
            🔥 {streakLabel(streakCount(profile.days))}
          </button>
        </div>
      </header>
      <main>
        <p className="kicker">
          {grade.title} · {greekDate()}
        </p>
        <h1>{profile.name ? fill(t.helloName, { name: profile.name }) : t.hello} <AvatarFace value={profile.avatar} /></h1>
        {canEdit && session ? (
          <>
            <p className="kicker">{fill(t.parentConnected, { name: session.name })}</p>
            <ChildSwitch onAdd={onAddChild} />
            <p className="label">{t.grade}</p>
            <div className="grade-switch" role="group" aria-label={t.grade}>
              {GRADES.map((item) => {
                const shown = gradeCopy(item.id, t);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={profile.grade === item.id ? "pill on" : "pill"}
                    aria-pressed={profile.grade === item.id}
                    onClick={() => updateProfile({ grade: item.id })}
                  >
                    {shown.label}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <p className="fine">{t.lockedChild}</p>
        )}
        <section className="today">
          <div className="goal">
            <p className="label">{t.dailyGoal}</p>
            <p className="goal-count">{goal} / 3</p>
            <div className="dots" aria-hidden="true">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className={dot < goal ? "dot on" : "dot"} />
              ))}
            </div>
            <p className="fine">{today >= 3 ? t.goalDone : t.goalOpen}</p>
          </div>
          {daily.questions.length > 0 && (
            <button type="button" className="daily" onClick={() => onPlay(daily.id)}>
              <span className="topic-emoji" aria-hidden="true">{daily.emoji}</span>
              <span className="topic-copy">
                <span className="topic-title">{daily.title}</span>
                <span className="topic-skill">{dailyDone ? t.dailyPlayed : daily.skill}</span>
              </span>
              <span className="go">{dailyDone ? t.again : t.play}</span>
            </button>
          )}
          {suggested && (
            <button type="button" className="suggest" onClick={() => onPlay(suggested.id)}>
              {suggestedStars > 0 ? t.resume : t.start} · {suggested.emoji} {suggested.title}
            </button>
          )}
        </section>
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
        <div className="topics">
          {list.map((topic) => {
            const got = profile.topics[topic.id]?.stars ?? 0;
            const max = maxStars(topic.questions.length);
            const width = max === 0 ? 0 : Math.round((got / max) * 100);
            return (
              <button key={topic.id} type="button" className="topic" data-subject={topic.subject} onClick={() => onPlay(topic.id)}>
                <span className="topic-emoji" aria-hidden="true">{topic.emoji}</span>
                <span className="topic-copy">
                  <span className="topic-title">{topic.title}</span>
                  <span className="topic-skill">{topic.skill}</span>
                  <span className="meter" aria-hidden="true">
                    <span style={{ width: `${width}%` }} />
                  </span>
                </span>
                <span className="topic-side">
                  <Stars value={meterStars(got, max)} />
                  <span className="fine">{got}/{max} {t.pointsWord}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="foot">{t.footer}</p>
        <PrivacyLink />
      </main>
    </div>
  );
}

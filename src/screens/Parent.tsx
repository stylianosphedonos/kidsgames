import { useState } from "react";
import { AVATARS, GRADES, SUBJECTS } from "../data/grades";
import { topicsFor } from "../data/curriculum";
import { imageAvatar, isImageAvatar } from "../lib/avatar";
import { useContentVersion, useGrades } from "../lib/content";
import { useSession } from "../lib/auth";
import { meterStars, starWord, streakLabel } from "../lib/format";
import { useI18n } from "../lib/i18n";
import { avatarLabel, gradeCopy, subjectLabel } from "../lib/labels";
import { localizeTopic } from "../lib/localize";
import { clearProfile, gradeStars, resetProgress, streakCount, updateProfile, useProfile } from "../lib/progress";
import { maxStars } from "../lib/questions";
import { AvatarFace } from "../components/AvatarFace";
import { ChildSwitch } from "../components/ChildSwitch";
import { Brand } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";
import { Stars } from "../components/Stars";

export function Parent({
  onExit,
  onLogout,
  onPlay,
  onAdmin,
  onAddChild,
}: {
  onExit: () => void;
  onLogout: () => void;
  onPlay: (id: string) => void;
  onAdmin: () => void;
  onAddChild: () => void;
}) {
  const profile = useProfile();
  const session = useSession();
  const grades = useGrades();
  const { locale, t } = useI18n();
  useContentVersion();
  const [confirmReset, setConfirmReset] = useState(false);
  const [leavingChild, setLeavingChild] = useState(false);
  const [avatarError, setAvatarError] = useState("");
  if (!profile) return null;

  const grade = gradeCopy(profile.grade, t);

  return (
    <div className="shell">
      <header className="topbar">
        <Brand onRegister={onAdmin} />
        <div className="stats">
          <button type="button" className="ghost slim" onClick={onLogout}>
            {t.logout}
          </button>
          <button type="button" className="ghost slim" onClick={onExit}>
            {t.board}
          </button>
        </div>
      </header>
      <main className="parent">
        <p className="kicker">{t.progress}{session ? ` · ${session.name}` : ""}</p>
        <h1>
          {profile.name || t.noName} <AvatarFace value={profile.avatar} />
        </h1>
        <p className="lede">
          {grade.title}. {starWord(gradeStars(profile))}. {streakLabel(streakCount(profile.days))}.
        </p>
        <ChildSwitch onAdd={onAddChild} />
        <section className="panel">
          <label className="label" htmlFor="parent-name">
            {t.name}
          </label>
          <input
            id="parent-name"
            className="text-input"
            maxLength={20}
            value={profile.name}
            onChange={(event) => updateProfile({ name: event.target.value })}
          />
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
                aria-pressed={profile.avatar === item.emoji}
                aria-label={avatarLabel(item.emoji, t)}
                onClick={() => {
                  setAvatarError("");
                  updateProfile({ avatar: item.emoji });
                }}
              >
                <span aria-hidden="true">{item.emoji}</span>
              </button>
            ))}
          </div>
          <div className="actions">
            <label className="ghost slim file-pick">
              {t.uploadAvatar}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (!file) return;
                  setAvatarError("");
                  void imageAvatar(file)
                    .then((avatar) => updateProfile({ avatar }))
                    .catch((reason: unknown) => {
                      const code = reason instanceof Error ? reason.message : "";
                      if (code === "avatar.type") setAvatarError(t.avatarType);
                      else if (code === "avatar.size") setAvatarError(t.avatarSize);
                      else setAvatarError(t.avatarRead);
                    });
                }}
              />
            </label>
            {isImageAvatar(profile.avatar) && (
              <button
                type="button"
                className="ghost slim"
                onClick={() => updateProfile({ avatar: AVATARS[0].emoji })}
              >
                {t.removeAvatar}
              </button>
            )}
          </div>
          {avatarError && <p className="feedback bad">{avatarError}</p>}
          <p className="label">{t.grade}</p>
          <div className="grades compact">
            {GRADES.map((item) => {
              const shown = gradeCopy(item.id, t);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-grade={item.id}
                  className={profile.grade === item.id ? "grade on" : "grade"}
                  aria-pressed={profile.grade === item.id}
                  onClick={() => updateProfile({ grade: item.id })}
                >
                  <span className="grade-label">{shown.label}</span>
                  <span className="grade-ages">{shown.ages}</span>
                </button>
              );
            })}
          </div>
          <p className="fine">{t.gradeNote}</p>
          <div className="setting">
            <div>
              <p className="label" id="hints-label">
                {t.hintsSetting}
              </p>
              <p className="fine">{t.hintsNote}</p>
            </div>
            <button
              type="button"
              className={profile.hints ? "switch on" : "switch"}
              role="switch"
              aria-checked={profile.hints}
              aria-labelledby="hints-label"
              onClick={() => updateProfile({ hints: !profile.hints })}
            >
              <span>{profile.hints ? t.hintsOn : t.hintsOff}</span>
              <span className="switch-knob" aria-hidden="true" />
            </button>
          </div>
          {!leavingChild ? (
            <button type="button" className="ghost slim" onClick={() => setLeavingChild(true)}>
              {t.leaveChild}
            </button>
          ) : (
            <div className="leave-child">
              <p>{t.leaveChildAsk}</p>
              <div className="actions">
                <button type="button" className="ghost" onClick={() => setLeavingChild(false)}>
                  {t.stay}
                </button>
                <button
                  type="button"
                  className="primary danger"
                  onClick={() => {
                    clearProfile();
                    setLeavingChild(false);
                  }}
                >
                  {t.confirmLeaveChild}
                </button>
              </div>
            </div>
          )}
        </section>
        {SUBJECTS.filter((item) => topicsFor(profile.grade, item.id).length > 0).map((item) => (
          <section key={item.id}>
            <h2>{subjectLabel(item.id, t)}</h2>
            <div className="topic-list">
              {topicsFor(profile.grade, item.id).map((raw) => {
                const topic = localizeTopic(raw, locale);
                const got = profile.topics[topic.id]?.stars ?? 0;
                const max = maxStars(topic.questions.length);
                return (
                  <button key={topic.id} type="button" className="topic mini" data-subject={item.id} onClick={() => onPlay(topic.id)}>
                    <span className="topic-emoji" aria-hidden="true">{topic.emoji}</span>
                    <span className="topic-copy">
                      <span className="topic-title">{topic.title}</span>
                      <span className="meter" aria-hidden="true">
                        <span style={{ width: `${max === 0 ? 0 : Math.round((got / max) * 100)}%` }} />
                      </span>
                    </span>
                    <Stars value={meterStars(got, max)} />
                  </button>
                );
              })}
            </div>
          </section>
        ))}
        <section className="panel">
          <h2>{t.classFocus}</h2>
          <ul className="focus-list">
            {grades.map((item) => {
              const shown = gradeCopy(item.id, t);
              return (
                <li key={item.id}>
                  <strong>{shown.title}</strong> · {shown.ages}. {shown.focus}.
                </li>
              );
            })}
          </ul>
          <p className="fine">{t.speechNote}</p>
        </section>
        <section className="panel danger-zone">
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
        </section>
        <PrivacyLink />
      </main>
    </div>
  );
}

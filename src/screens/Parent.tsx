import { useState } from "react";
import { AVATARS, GRADES } from "../data/grades";
import { imageAvatar, isImageAvatar } from "../lib/avatar";
import { useSession } from "../lib/auth";
import { importPack, useContentVersion } from "../lib/content";
import { explain, fill, useI18n } from "../lib/i18n";
import { avatarLabel, gradeCopy } from "../lib/labels";
import { clearProfile, resetProgress, updateProfile, useProfile } from "../lib/progress";
import { storeApp } from "../lib/surface";
import { AvatarFace } from "../components/AvatarFace";
import { ChildSwitch } from "../components/ChildSwitch";
import { Brand } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";

export function ParentHome({
  onBack,
  onLogout,
  onAddChild,
  onSchool,
}: {
  onBack: () => void;
  onLogout: () => void;
  onAddChild: () => void;
  onSchool: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className="shell">
      <header className="topbar">
        <Brand />
        <button type="button" className="ghost slim" onClick={onBack}>
          {t.board}
        </button>
      </header>
      <main>
        <p className="kicker">{t.adultsOnly}</p>
        <h1>{t.parentHome}</h1>
        <p className="lede">{t.parentHomeLede}</p>
        <ParentPanel onLogout={onLogout} onAddChild={onAddChild} />
        {storeApp() && <PackLoader />}
        <button type="button" className="ghost" onClick={onSchool}>
          {t.schoolTablet}
        </button>
        <PrivacyLink />
      </main>
    </div>
  );
}

function PackLoader() {
  const { t } = useI18n();
  const [message, setMessage] = useState("");
  const [bad, setBad] = useState(false);
  return (
    <section className="panel">
      <p className="label">{t.loadPack}</p>
      <p className="fine">{t.loadPackNote}</p>
      <label className="ghost slim file-pick">
        {t.loadPack}
        <input
          type="file"
          accept="application/json,.json"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            setMessage("");
            void importPack(file)
              .then(() => {
                setBad(false);
                setMessage(t.loadPackOk);
              })
              .catch((reason: unknown) => {
                setBad(true);
                setMessage(explain(reason));
              });
          }}
        />
      </label>
      {message && <p className={bad ? "feedback bad" : "feedback"}>{message}</p>}
    </section>
  );
}

export function ParentPanel({ onLogout, onAddChild }: { onLogout: () => void; onAddChild: () => void }) {
  const profile = useProfile();
  const session = useSession();
  const { t } = useI18n();
  useContentVersion();
  const [confirmReset, setConfirmReset] = useState(false);
  const [leavingChild, setLeavingChild] = useState(false);
  const [avatarError, setAvatarError] = useState("");
  if (!profile || !session) return null;

  const grade = gradeCopy(profile.grade, t);
  const photos = !storeApp();

  return (
    <section className="panel parent-panel">
      <div className="parent-bar">
        <p className="kicker">{fill(t.parentConnected, { name: session.name })}</p>
        <button type="button" className="ghost slim" onClick={onLogout}>
          {t.logout}
        </button>
      </div>
      <ChildSwitch onAdd={onAddChild} />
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
        {photos && isImageAvatar(profile.avatar) && (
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
      {photos && (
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
            <button type="button" className="ghost slim" onClick={() => updateProfile({ avatar: AVATARS[0].emoji })}>
              {t.removeAvatar}
            </button>
          )}
        </div>
      )}
      {avatarError && <p className="feedback bad">{avatarError}</p>}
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
      <p className="fine">
        {grade.ages}. {grade.focus}
      </p>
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
      <div className="danger-zone">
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
      </div>
      <p className="fine">{t.speechNote}</p>
    </section>
  );
}

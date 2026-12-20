import { useState } from "react";
import type { GradeId } from "../data/types";
import { AVATARS } from "../data/grades";
import { useGrades } from "../lib/content";
import { useI18n } from "../lib/i18n";
import { avatarLabel, gradeCopy } from "../lib/labels";
import { useAccounts } from "../lib/auth";
import { createProfile } from "../lib/progress";
import { Brand, Logo } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";

export function StartGate({
  onParent,
  onAdmin,
  onSchool,
}: {
  onParent: (register: boolean) => void;
  onAdmin: () => void;
  onSchool: () => void;
}) {
  const { t } = useI18n();
  const hasParent = useAccounts().some((account) => account.role === "parent");
  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand onRegister={onAdmin} onParents={() => onParent(false)} />
      </header>
      <main className="panel gate">
        <p className="kicker">{t.parents}</p>
        <h1>{t.needParentTitle}</h1>
        <p className="lede">{t.needParentLede}</p>
        <button type="button" className="primary" onClick={() => onParent(!hasParent)}>
          {hasParent ? t.signIn : t.createAccount}
        </button>
        <button type="button" className="text-link" onClick={() => onParent(hasParent)}>
          {hasParent ? t.registerInstead : t.signInInstead}
        </button>
        <button type="button" className="ghost" onClick={onSchool}>
          {t.schoolTablet}
        </button>
        <PrivacyLink />
      </main>
    </div>
  );
}

export function Welcome({
  onAdmin,
  onCancel,
  onSchool,
}: {
  onAdmin: () => void;
  onCancel?: () => void;
  onSchool?: () => void;
}) {
  const grades = useGrades();
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0].emoji);
  const [grade, setGrade] = useState<GradeId | null>(null);

  return (
    <div className="shell">
      <header className="topbar">
        <Brand onRegister={onAdmin} />
        {onCancel && (
          <button type="button" className="ghost slim" onClick={onCancel}>
            {t.back}
          </button>
        )}
      </header>
      <main className="welcome">
        <div className="intro">
          <p className="kicker">{t.welcomeKicker}</p>
          <h1>{onCancel ? t.addChildTitle : t.welcomeTitle}</h1>
          <p className="lede">{t.welcomeLede}</p>
          <Logo size={96} />
        </div>
        <form
          className="panel"
          onSubmit={(event) => {
            event.preventDefault();
            if (!grade) return;
            createProfile({ name, avatar, grade });
            onCancel?.();
          }}
        >
          <label className="label" htmlFor="child-name">
            {t.name}
          </label>
          <input
            id="child-name"
            className="text-input"
            maxLength={20}
            autoComplete="off"
            placeholder={t.yourName}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <p className="label">{t.pickAvatar}</p>
          <div className="avatars">
            {AVATARS.map((item) => (
              <button
                key={item.emoji}
                type="button"
                className={avatar === item.emoji ? "avatar on" : "avatar"}
                aria-pressed={avatar === item.emoji}
                aria-label={avatarLabel(item.emoji, t)}
                onClick={() => setAvatar(item.emoji)}
              >
                <span aria-hidden="true">{item.emoji}</span>
              </button>
            ))}
          </div>
          <p className="label">{t.grade}</p>
          <div className="grades">
            {grades.map((item) => {
              const shown = gradeCopy(item.id, t);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-grade={item.id}
                  className={grade === item.id ? "grade on" : "grade"}
                  aria-pressed={grade === item.id}
                  onClick={() => setGrade(item.id)}
                >
                  <span className="grade-label">{shown.label}</span>
                  <span className="grade-ages">{shown.ages}</span>
                  <span className="grade-focus">{shown.focus}</span>
                </button>
              );
            })}
          </div>
          <button className="primary" type="submit" disabled={!grade}>
            {t.letsPlay}
          </button>
          <p className="fine">{t.changeGradeLater}</p>
          <PrivacyLink />
          {onSchool && (
            <button type="button" className="text-link" onClick={onSchool}>
              {t.schoolTablet}
            </button>
          )}
        </form>
      </main>
    </div>
  );
}

import { SUBJECTS } from "../data/grades";
import { topicsFor } from "../data/curriculum";
import { useContentVersion } from "../lib/content";
import { STREAK_REWARDS, meterStars, starWord, streakLabel } from "../lib/format";
import { fill, useI18n } from "../lib/i18n";
import { gradeCopy, subjectLabel } from "../lib/labels";
import { localizeTopic } from "../lib/localize";
import { gradeStars, streakCount, useProfile } from "../lib/progress";
import { maxStars } from "../lib/questions";
import { AvatarFace } from "../components/AvatarFace";
import { Brand } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";
import { Stars } from "../components/Stars";

export function StarsView({
  onExit,
  onPlay,
  onAdmin,
}: {
  onExit: () => void;
  onPlay: (id: string) => void;
  onAdmin?: () => void;
}) {
  const profile = useProfile();
  const { locale, t } = useI18n();
  useContentVersion();
  if (!profile) return null;

  const grade = gradeCopy(profile.grade, t);
  const streak = streakCount(profile.days);
  const next = STREAK_REWARDS.find((reward) => reward.days > streak);
  const subjects = SUBJECTS.filter((item) => topicsFor(profile.grade, item.id).length > 0);

  return (
    <div className="shell">
      <header className="topbar">
        <Brand onRegister={onAdmin} />
        <button type="button" className="ghost slim" onClick={onExit}>
          {t.board}
        </button>
      </header>
      <main className="stars-view">
        <p className="kicker">{t.myStars}</p>
        <h1>
          <span className="result-face">
            <AvatarFace value={profile.avatar} />
          </span>{" "}
          {profile.name || t.noName}
        </h1>
        <p className="lede">
          {grade.title}. {starWord(gradeStars(profile))}. {streakLabel(streak)}.
        </p>
        <p>{t.myStarsLede}</p>
        <section className="panel">
          <h2>{streakLabel(streak)}</h2>
          <p className="fine">{next ? fill(t.rewardNext, { count: next.days - streak }) : t.rewardDone}</p>
          <div className="rewards">
            {STREAK_REWARDS.map((reward, index) => {
              const earned = streak >= reward.days;
              return (
                <div key={reward.days} className={earned ? "reward on" : "reward"}>
                  <span className="reward-emoji" aria-hidden="true">
                    {reward.emoji}
                  </span>
                  <strong>{t.rewardNames[index]}</strong>
                  <span className="fine">{streakLabel(reward.days)}</span>
                </div>
              );
            })}
          </div>
        </section>
        {subjects.map((item) => (
          <section key={item.id}>
            <h2>{subjectLabel(item.id, t)}</h2>
            <div className="topic-list">
              {topicsFor(profile.grade, item.id).map((raw) => {
                const topic = localizeTopic(raw, locale);
                const got = profile.topics[topic.id]?.stars ?? 0;
                const max = maxStars(topic.questions.length);
                return (
                  <button key={topic.id} type="button" className="topic mini" data-subject={item.id} onClick={() => onPlay(topic.id)}>
                    <span className="topic-emoji" aria-hidden="true">
                      {topic.emoji}
                    </span>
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
        {gradeStars(profile) === 0 && <p className="fine">{t.starsEmpty}</p>}
        <PrivacyLink />
      </main>
    </div>
  );
}

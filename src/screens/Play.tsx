import { useEffect, useMemo, useRef, useState } from "react";
import type { BondsQ, MatchQ, OrderQ, Topic } from "../data/types";
import { nextTopic } from "../data/curriculum";
import { meterStars, praise, resultCopy, starThresholds } from "../lib/format";
import { matchesAnswer } from "../lib/format";
import { fill, useI18n } from "../lib/i18n";
import { localizeTopic } from "../lib/localize";
import { joinedParts, maxStars, prepareQuestion, revealText } from "../lib/questions";
import { recordSession, useProfile } from "../lib/progress";
import { seededShuffle } from "../lib/random";
import { questionSpeech, speak, stopSpeak } from "../lib/speech";
import { AvatarFace } from "../components/AvatarFace";
import { LanguageSwitch } from "../components/LanguageSwitch";
import { Stars } from "../components/Stars";

type Status = "idle" | "retry" | "correct" | "shown";

export type LessonRound = {
  endsAt: number;
  round: number;
  continueLabel: string;
  single: boolean;
  onTopicDone: (points: number) => void;
  onTimeUp: (partial: number) => void;
  onLeave: (partial: number) => void;
  onNext: () => void;
};

function clock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function Play({
  topic,
  onExit,
  onPlay,
  lesson,
  paused = false,
}: {
  topic: Topic;
  onExit: () => void;
  onPlay: (id: string) => void;
  lesson?: LessonRound;
  paused?: boolean;
}) {
  const [run, setRun] = useState(0);
  return (
    <PlaySession
      key={`${topic.id}-${run}-${lesson?.round ?? 0}`}
      topic={topic}
      lesson={lesson}
      paused={paused}
      onExit={onExit}
      onReplay={() => setRun((value) => value + 1)}
      onNext={onPlay}
    />
  );
}

function PlaySession({
  topic,
  lesson,
  paused,
  onExit,
  onReplay,
  onNext,
}: {
  topic: Topic;
  lesson?: LessonRound;
  paused: boolean;
  onExit: () => void;
  onReplay: () => void;
  onNext: (id: string) => void;
}) {
  const { locale, t } = useI18n();
  const profile = useProfile();
  const hintsOn = profile?.hints === true;
  const [seed] = useState(() => Math.random().toString(36).slice(2));
  const questions = useMemo(
    () => topic.questions.map((question, index) => prepareQuestion(question, `${seed}-${index}`)),
    [topic, seed],
  );
  const [index, setIndex] = useState(0);
  const [wrongs, setWrongs] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [stars, setStars] = useState<number[]>([]);
  const [pickedWrong, setPickedWrong] = useState<number | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [draft, setDraft] = useState("");
  const [hint, setHint] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const locked = useRef(false);
  const saved = useRef(false);
  const ended = useRef(false);
  const pointsRef = useRef(0);
  const lessonRef = useRef(lesson);
  const [left, setLeft] = useState(() => (lesson ? Math.max(0, lesson.endsAt - Date.now()) : 0));
  const question = questions[index];

  useEffect(() => {
    locked.current = false;
  }, [index]);

  useEffect(() => () => stopSpeak(), []);

  useEffect(() => {
    stopSpeak();
  }, [index, finished]);

  useEffect(() => {
    lessonRef.current = lesson;
  }, [lesson]);

  useEffect(() => {
    const round = lessonRef.current;
    if (!round) return;
    const endsAt = round.endsAt;
    function tick() {
      const current = lessonRef.current;
      if (!current || ended.current) return;
      const remaining = endsAt - Date.now();
      setLeft((value) => (Math.ceil(value / 1000) === Math.ceil(remaining / 1000) ? value : remaining));
      if (remaining <= 0) {
        ended.current = true;
        current.onTimeUp(pointsRef.current);
      }
    }
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [lesson?.endsAt]);

  function exit() {
    stopSpeak();
    onExit();
  }

  function succeed() {
    if (locked.current) return;
    locked.current = true;
    const earned = wrongs === 0 ? 3 : 2;
    pointsRef.current += earned;
    setStars((current) => [...current, earned]);
    setStatus("correct");
    setHint("");
  }

  function reveal() {
    if (locked.current) return;
    locked.current = true;
    setStars((current) => [...current, 0]);
    setStatus("shown");
    setHint("");
  }

  function awardBoard(slips: number) {
    if (locked.current) return;
    locked.current = true;
    const earned = slips === 0 ? 3 : slips <= 2 ? 2 : 1;
    pointsRef.current += earned;
    setStars((current) => [...current, earned]);
    setStatus("correct");
    setHint("");
  }

  function failOrReveal() {
    if (wrongs >= 1) reveal();
    else {
      setWrongs(1);
      setStatus("retry");
    }
  }

  function pickChoice(option: number) {
    if (!question || question.kind !== "choice") return;
    if (status === "correct" || status === "shown" || option === pickedWrong) return;
    if (option === question.answer) succeed();
    else {
      setPickedWrong(option);
      failOrReveal();
    }
  }

  function submitMulti() {
    if (!question || question.kind !== "multi") return;
    if (status === "correct" || status === "shown") return;
    if (selected.length === 0) {
      setHint(t.pickOne);
      return;
    }
    const want = [...question.answers].sort((left, right) => left - right);
    const got = [...selected].sort((left, right) => left - right);
    const same = want.length === got.length && want.every((value, position) => value === got[position]);
    if (same) succeed();
    else failOrReveal();
  }

  function submitNumber() {
    if (!question || question.kind !== "input") return;
    if (status === "correct" || status === "shown") return;
    if (!draft.trim()) {
      setHint(t.typeNumber);
      return;
    }
    if (matchesAnswer(draft, question.answers)) succeed();
    else failOrReveal();
  }

  function pushDigit(char: string) {
    if (status === "correct" || status === "shown") return;
    setDraft((current) => {
      if (current.length >= 6) return current;
      if (char === "," && (current.includes(",") || current.length === 0)) {
        return current.length === 0 ? "0," : current;
      }
      return current + char;
    });
    setHint("");
  }

  function advance() {
    stopSpeak();
    if (index + 1 >= questions.length) {
      if (!saved.current) {
        saved.current = true;
        const total = stars.reduce((sum, value) => sum + value, 0);
        pointsRef.current = 0;
        recordSession(topic.id, total);
        lessonRef.current?.onTopicDone(total);
      }
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setWrongs(0);
    setStatus("idle");
    setPickedWrong(null);
    setSelected([]);
    setDraft("");
    setHint("");
    setShowHint(false);
  }

  function askLeave() {
    const round = lessonRef.current;
    if (round) {
      if (!ended.current) round.onLeave(pointsRef.current);
      return;
    }
    if (stars.length === 0 && status === "idle") exit();
    else setLeaving(true);
  }

  const showComma = question?.kind === "input" && question.answers.some((answer) => answer.includes(",") || answer.includes("."));

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (paused || finished || leaving || !question) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (question.kind === "choice" && status !== "correct" && status !== "shown" && event.key >= "1" && event.key <= "9") {
        const number = Number(event.key);
        if (number <= question.options.length) pickChoice(number - 1);
      }
      if (question.kind === "input" && status !== "correct" && status !== "shown") {
        if (event.key >= "0" && event.key <= "9") {
          event.preventDefault();
          pushDigit(event.key);
        } else if ((event.key === "," || event.key === ".") && showComma) {
          event.preventDefault();
          pushDigit(",");
        } else if (event.key === "Backspace") {
          event.preventDefault();
          setDraft((current) => current.slice(0, -1));
        } else if (event.key === "Enter") {
          event.preventDefault();
          submitNumber();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!question) {
    return (
      <div className="shell narrow">
        <main className="card result">
          <h1>{t.emptyTopic}</h1>
          <button type="button" className="primary" onClick={lesson ? askLeave : exit}>
            {lesson ? t.schoolEnd : t.back}
          </button>
        </main>
      </div>
    );
  }

  const points = stars.reduce((sum, value) => sum + value, 0);
  const correct = stars.filter((value) => value > 0).length;

  if (finished) {
    const max = maxStars(questions.length);
    const copy = resultCopy(topic.grade, points, max);
    const nextRaw = nextTopic(topic);
    const next = nextRaw ? localizeTopic(nextRaw, locale) : undefined;
    return (
      <div className="shell narrow">
        <main className="card result">
          <div className="result-hero">
            <p className="result-emoji" aria-hidden="true">{topic.emoji}</p>
            <p className="celebrate" aria-hidden="true">
              <span>★</span>
              <span>✦</span>
              <span>★</span>
              <span>✦</span>
              <span>★</span>
            </p>
          </div>
          {profile && (
            <p className="result-player">
              <span className="result-face">
                <AvatarFace value={profile.avatar} />
              </span>
              <span>{profile.name ? fill(t.youDidIt, { name: profile.name }) : t.hello}</span>
            </p>
          )}
          <h1>{copy.title}</h1>
          <Stars value={meterStars(points, max)} />
          <p className="score">
            {fill(t.correctOf, { count: correct, total: questions.length })}
            {" · "}
            {fill(t.pointsOf, { points: points === 1 ? t.onePoint : fill(t.manyPoints, { count: points }), max })}
          </p>
          <p className="fine">{fill(t.pointsNote, { count: questions.length })}</p>
          <p className="fine">{fill(t.starGuide, starThresholds(max))}</p>
          <p>{copy.text}</p>
          <p className="fine">{t.bestScore}</p>
          <div className="actions stack">
            {lesson ? (
              <>
                <button type="button" className="primary" onClick={lesson.onNext}>
                  {lesson.continueLabel}
                </button>
                {!lesson.single && (
                  <button type="button" className="ghost" onClick={onReplay}>
                    {t.playAgain}
                  </button>
                )}
                <button type="button" className="ghost" onClick={askLeave}>
                  {t.schoolEnd}
                </button>
              </>
            ) : (
              <>
                {next && (
                  <button type="button" className="primary" onClick={() => onNext(next.id)}>
                    {fill(t.nextTopic, { title: next.title })}
                  </button>
                )}
                <button type="button" className="ghost" onClick={onReplay}>
                  {t.playAgain}
                </button>
                <button type="button" className="ghost" onClick={exit}>
                  {t.board}
                </button>
              </>
            )}
          </div>
        </main>
      </div>
    );
  }

  const compact = question.kind === "choice" && question.options.every((option) => option.length <= 14);
  const earned = stars[index] ?? 0;

  return (
    <div className="shell narrow play" data-grade={topic.grade}>
      <header className="playbar">
        <button type="button" className="ghost slim" onClick={askLeave}>
          {lesson ? t.schoolEnd : t.board}
        </button>
        {lesson && (
          <p className={left <= 60_000 ? "stat timer-low" : "stat"} aria-label={fill(t.schoolTimeLeft, { time: clock(Math.max(0, left)) })}>
            {clock(Math.max(0, left))}
          </p>
        )}
        <div className="play-title">
          <p className="kicker">{topic.emoji} {topic.title}</p>
          <p>{fill(t.questionOf, { current: index + 1, total: questions.length })}</p>
        </div>
        <LanguageSwitch />
        {profile && (
          <p className="stat who">
            <span className="who-face">
              <AvatarFace value={profile.avatar} />
            </span>
            <span className="who-name">{profile.name || t.hello}</span>
          </p>
        )}
        <p className="stat">{fill(t.correctOf, { count: correct, total: questions.length })}</p>
        <p className="stat">★ {points}</p>
      </header>
      <div className="bar" aria-hidden="true">
        <span style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      {leaving && (
        <div className="leave">
          <p>{t.leaveAsk}</p>
          <div className="actions">
            <button type="button" className="ghost" onClick={() => setLeaving(false)}>
              {t.staying}
            </button>
            <button type="button" className="primary" onClick={exit}>
              {t.leaving}
            </button>
          </div>
        </div>
      )}
      <article className="card">
        {index === 0 && (
          <aside className="lesson">
            <strong>{t.remember} </strong>
            {topic.lesson}
          </aside>
        )}
        {"passage" in question && question.passage && <p className="passage">{question.passage}</p>}
        <div className="prompt-row">
          <h2 className="prompt">{question.prompt}</h2>
          <button type="button" className="icon-btn" onClick={() => speak(questionSpeech(question))}>
            {t.listen}
          </button>
        </div>
        {question.kind === "choice" && (
          <div className={compact ? "options compact" : "options"}>
            {question.options.map((option, optionIndex) => {
              const settled = status === "correct" || status === "shown";
              const correct = settled && optionIndex === question.answer;
              const wrong = optionIndex === pickedWrong && !correct;
              return (
                <button
                  key={`${optionIndex}-${option}`}
                  type="button"
                  className={correct ? "option correct" : wrong ? "option wrong" : "option"}
                  disabled={settled || wrong}
                  onClick={() => pickChoice(optionIndex)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        )}
        {question.kind === "multi" && (
          <div className="options">
            {question.options.map((option, optionIndex) => {
              const on = selected.includes(optionIndex);
              const settled = status === "correct" || status === "shown";
              const should = question.answers.includes(optionIndex);
              const marked = settled && should ? " correct" : settled && on && !should ? " wrong" : on ? " on" : "";
              return (
                <button
                  key={`${optionIndex}-${option}`}
                  type="button"
                  className={`option${marked}`}
                  aria-pressed={on}
                  disabled={settled}
                  onClick={() => {
                    if (settled) return;
                    setSelected((current) =>
                      current.includes(optionIndex)
                        ? current.filter((value) => value !== optionIndex)
                        : [...current, optionIndex],
                    );
                    setHint("");
                  }}
                >
                  {option}
                </button>
              );
            })}
            {status !== "correct" && status !== "shown" && (
              <button type="button" className="primary" onClick={submitMulti}>
                {t.check}
              </button>
            )}
          </div>
        )}
        {question.kind === "match" && (
          <MatchBoard key={index} question={question} seed={`${seed}-match-${index}`} onSolved={awardBoard} />
        )}
        {question.kind === "bonds" && (
          <BondsBoard key={index} question={question} seed={`${seed}-bonds-${index}`} onSolved={awardBoard} />
        )}
        {question.kind === "order" && (
          <OrderBoard
            key={`${index}-${wrongs}`}
            question={question}
            seed={`${seed}-order-${index}`}
            onResult={(ok) => {
              if (ok) succeed();
              else failOrReveal();
            }}
          />
        )}
        {question.kind === "input" && (
          <div className="number-pad">
            <input className="draft" readOnly inputMode="none" aria-label={t.yourAnswer} value={draft} placeholder="—" />
            {status !== "correct" && status !== "shown" && (
              <>
                <div className="keypad">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", showComma ? "," : "", "0", "⌫"].map((key) =>
                    key ? (
                      <button
                        key={key}
                        type="button"
                        className="key"
                        onClick={() => {
                          if (key === "⌫") setDraft((current) => current.slice(0, -1));
                          else pushDigit(key);
                        }}
                      >
                        {key === "⌫" ? "←" : key}
                      </button>
                    ) : (
                      <span key="blank" className="key spacer" />
                    ),
                  )}
                </div>
                <button type="button" className="primary" onClick={submitNumber}>
                  {t.check}
                </button>
              </>
            )}
          </div>
        )}
        <div className="feedback-slot" aria-live="polite">
          {status === "idle" && hint && !showHint && (
            <p className="feedback bad">
              <strong>{hint}</strong>
            </p>
          )}
          {status === "idle" && showHint && hintsOn && !hint && (
            <p className="feedback shown">
              <strong>{t.hint}</strong>
              <span>{question.why}</span>
            </p>
          )}
          {status === "retry" && (
            <p className="feedback bad">
              <strong>{t.notYet}</strong>
              {hintsOn && <span>{question.why}</span>}
            </p>
          )}
          {status === "correct" && (
            <p className="feedback good">
              <strong>
                {praise(topic.grade, earned)} +{earned}
              </strong>
              <span>{question.why}</span>
            </p>
          )}
          {status === "shown" && (
            <p className="feedback shown">
              <strong>{fill(t.theAnswer, { answer: revealText(question) })}</strong>
              <span>{question.why}</span>
            </p>
          )}
        </div>
        <div className="actions">
          {status === "idle" && !showHint && (
            <button type="button" className="ghost" disabled={!hintsOn} onClick={() => setShowHint(true)}>
              {t.hint}
            </button>
          )}
          {status === "retry" && question.kind !== "match" && question.kind !== "bonds" && (
            <button type="button" className="ghost" onClick={reveal}>
              {t.showAnswer}
            </button>
          )}
          {(status === "correct" || status === "shown") && (
            <button type="button" className="primary" onClick={advance}>
              {index + 1 === questions.length ? t.seeResult : t.continue}
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

function MatchBoard({ question, seed, onSolved }: { question: MatchQ; seed: string; onSolved: (slips: number) => void }) {
  const { t } = useI18n();
  const lefts = useMemo(
    () => seededShuffle(question.pairs.map((pair, index) => ({ text: pair[0], index })), `${seed}-l`),
    [question, seed],
  );
  const rights = useMemo(
    () => seededShuffle(question.pairs.map((pair, index) => ({ text: pair[1], index })), `${seed}-r`),
    [question, seed],
  );
  const [leftPick, setLeftPick] = useState<number | null>(null);
  const [solved, setSolved] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const [miss, setMiss] = useState(0);
  const reported = useRef(false);

  function chooseRight(pairIndex: number) {
    if (leftPick === null || solved.includes(pairIndex)) return;
    if (pairIndex === leftPick) {
      const next = [...solved, pairIndex];
      setSolved(next);
      setLeftPick(null);
      if (next.length === question.pairs.length && !reported.current) {
        reported.current = true;
        onSolved(slips);
      }
    } else {
      setSlips((value) => value + 1);
      setLeftPick(null);
      setMiss((value) => value + 1);
    }
  }

  return (
    <div>
      <p className="fine">{t.matchHint}</p>
      <div className={miss > 0 ? "match shake" : "match"} key={miss}>
        <div className="match-col">
          {lefts.map((item) => (
            <button
              key={`l-${item.index}`}
              type="button"
              className={solved.includes(item.index) ? "option correct" : leftPick === item.index ? "option on" : "option"}
              disabled={solved.includes(item.index)}
              onClick={() => {
                if (!solved.includes(item.index)) setLeftPick(item.index);
              }}
            >
              {item.text}
            </button>
          ))}
        </div>
        <div className="match-col">
          {rights.map((item) => (
            <button
              key={`r-${item.index}`}
              type="button"
              className={solved.includes(item.index) ? "option correct" : "option"}
              disabled={solved.includes(item.index) || leftPick === null}
              onClick={() => chooseRight(item.index)}
            >
              {item.text}
            </button>
          ))}
        </div>
      </div>
      <p className={miss > 0 && solved.length < question.pairs.length ? "feedback bad slot" : "feedback slot idle"} aria-live="polite">
        {miss > 0 && solved.length < question.pairs.length ? t.wrongPair : ""}
      </p>
    </div>
  );
}

function BondsBoard({ question, seed, onSolved }: { question: BondsQ; seed: string; onSolved: (slips: number) => void }) {
  const { t } = useI18n();
  const tiles = useMemo(() => {
    const flat = question.pairs.flatMap((pair, pairIndex) => [
      { value: pair[0], pairIndex, slot: 0 },
      { value: pair[1], pairIndex, slot: 1 },
    ]);
    return seededShuffle(flat, seed);
  }, [question, seed]);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const [flash, setFlash] = useState(0);
  const reported = useRef(false);

  function tap(index: number) {
    if (done.includes(index)) return;
    if (picked === null) {
      setPicked(index);
      return;
    }
    if (picked === index) {
      setPicked(null);
      return;
    }
    const first = tiles[picked];
    const second = tiles[index];
    if (first.pairIndex === second.pairIndex) {
      const next = [...done, picked, index];
      setDone(next);
      setPicked(null);
      if (next.length === tiles.length && !reported.current) {
        reported.current = true;
        onSolved(slips);
      }
    } else {
      setSlips((value) => value + 1);
      setPicked(null);
      setFlash((value) => value + 1);
    }
  }

  return (
    <div>
      <div className={flash > 0 ? "tile-grid shake" : "tile-grid"} key={flash}>
      {tiles.map((tile, index) => (
        <button
          key={`${tile.pairIndex}-${tile.slot}`}
          type="button"
          className={done.includes(index) ? "tile locked" : picked === index ? "tile picked" : "tile"}
          disabled={done.includes(index)}
          onClick={() => tap(index)}
        >
          {tile.value}
        </button>
      ))}
      </div>
      <p className={flash > 0 && done.length < tiles.length ? "feedback bad slot" : "feedback slot idle"} aria-live="polite">
        {flash > 0 && done.length < tiles.length ? fill(t.wrongBond, { target: question.target }) : ""}
      </p>
    </div>
  );
}

function OrderBoard({
  question,
  seed,
  onResult,
}: {
  question: OrderQ;
  seed: string;
  onResult: (ok: boolean) => void;
}) {
  const chips = useMemo(() => {
    const tagged = question.parts.map((text, index) => ({ text, index }));
    const shuffled = seededShuffle(tagged, seed);
    if (shuffled.length > 1 && shuffled.every((chip, index) => chip.index === index)) {
      const copy = shuffled.slice();
      [copy[0], copy[1]] = [copy[1], copy[0]];
      return copy;
    }
    return shuffled;
  }, [question, seed]);
  const [picked, setPicked] = useState<number[]>([]);
  const { t } = useI18n();
  const [note, setNote] = useState("");
  const built = picked.map((index) => chips[index].text);
  const stress = question.join === "syllable" ? stressMarks(question.parts) : new Set<string>();

  return (
    <div className="order">
      {stress.size > 0 && <p className="fine">{t.stressHint}</p>}
      <p className="built" aria-live="polite">
        <span className="fine">{built.length === 0 ? t.orderHint : t.builtSoFar}</span>
        <span className="built-word">{built.length === 0 ? "\u00a0" : joinedParts(built, question.join)}</span>
      </p>
      <div className="chips">
        {chips.map((chip, index) => {
          const used = picked.includes(index);
          return (
            <button
              key={chip.index}
              type="button"
              className={used ? "chip used" : "chip"}
              disabled={used}
              aria-hidden={used}
              tabIndex={used ? -1 : 0}
              onClick={() => {
                setPicked((current) => [...current, index]);
                setNote("");
              }}
            >
              <span>{chip.text}</span>
              {stress.has(chip.text) && (
                <span className="chip-note">{accented(chip.text) ? t.withStress : t.noStress}</span>
              )}
            </button>
          );
        })}
      </div>
      <p className={note ? "feedback bad slot" : "feedback slot idle"} aria-live="polite">
        {note}
      </p>
      <div className="actions">
        <button
          type="button"
          className="ghost"
          disabled={picked.length === 0}
          onClick={() => setPicked((current) => current.slice(0, -1))}
        >
          {t.undoLast}
        </button>
        <button
          type="button"
          className="primary"
          onClick={() => {
            if (picked.length !== chips.length) {
              setNote(t.orderAll);
              return;
            }
            const got = picked.map((position) => chips[position].index);
            onResult(got.every((value, position) => value === position));
          }}
        >
          {t.check}
        </button>
      </div>
    </div>
  );
}

function accented(text: string): boolean {
  return /\p{M}/u.test(text.normalize("NFD"));
}

function bare(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("el");
}

function stressMarks(parts: readonly string[]): Set<string> {
  const groups = new Map<string, string[]>();
  for (const part of parts) {
    const key = bare(part);
    const list = groups.get(key) ?? [];
    list.push(part);
    groups.set(key, list);
  }
  const marked = new Set<string>();
  for (const list of groups.values()) {
    if (list.length > 1 && list.some(accented) && list.some((part) => !accented(part))) {
      for (const part of list) marked.add(part);
    }
  }
  return marked;
}

import { useEffect, useReducer, useState } from "react";
import { getTopic } from "./data/curriculum";
import type { GradeId } from "./data/types";
import { hasParent, kidLimit, logout, useSession } from "./lib/auth";
import { useContentVersion } from "./lib/content";
import { fill, useI18n } from "./lib/i18n";
import { gradeCopy } from "./lib/labels";
import type { LessonPlan } from "./lib/lessonCode";
import { localizeTopic } from "./lib/localize";
import { useChildren, useProfile } from "./lib/progress";
import { schoolOn, useSchoolOn } from "./lib/school";
import { storeApp } from "./lib/surface";
import { Admin } from "./screens/Admin";
import { Dashboard } from "./screens/Dashboard";
import { Login } from "./screens/Login";
import { ParentHome } from "./screens/Parent";
import { Play, type LessonRound } from "./screens/Play";
import { StarsView } from "./screens/Stars";
import { Privacy } from "./screens/Privacy";
import { EnableSchool, PinGate, SchoolHome, SittingSummary } from "./screens/School";
import { StartGate, Welcome } from "./screens/Welcome";

type View =
  | { name: "home" }
  | { name: "play"; topicId: string; grade: GradeId; back: "home" | "admin" }
  | { name: "parent"; setup: boolean }
  | { name: "stars" }
  | { name: "add-child" };

type RunningLesson = LessonPlan & {
  index: number;
  endsAt: number;
  stars: number;
  done: number;
  round: number;
};

type Sitting = {
  stars: number;
  done: number;
  partial: boolean;
  reason: "time" | "leave";
};

type Phase =
  | { name: "idle" }
  | { name: "play"; lesson: RunningLesson }
  | { name: "leave"; lesson: RunningLesson; partial: number }
  | { name: "summary"; sitting: Sitting };

type PhaseAction =
  | { type: "begin"; lesson: RunningLesson }
  | { type: "topic"; points: number }
  | { type: "next" }
  | { type: "time"; extra: number }
  | { type: "ask-leave"; partial: number }
  | { type: "cancel-leave" }
  | { type: "confirm-leave" }
  | { type: "finish" }
  | { type: "reset" };

function lessonOf(phase: Phase): RunningLesson | null {
  if (phase.name === "play" || phase.name === "leave") return phase.lesson;
  return null;
}

function reducePhase(phase: Phase, action: PhaseAction): Phase {
  const lesson = lessonOf(phase);
  switch (action.type) {
    case "reset":
    case "finish":
      return phase.name === "idle" ? phase : { name: "idle" };
    case "begin":
      return { name: "play", lesson: action.lesson };
    case "topic":
      if (!lesson || (phase.name !== "play" && phase.name !== "leave")) return phase;
      return { ...phase, lesson: { ...lesson, stars: lesson.stars + action.points, done: lesson.done + 1 } };
    case "next":
      if (phase.name !== "play") return phase;
      return {
        name: "play",
        lesson: { ...phase.lesson, index: (phase.lesson.index + 1) % phase.lesson.ids.length, round: phase.lesson.round + 1 },
      };
    case "time":
      if (!lesson) return phase;
      return {
        name: "summary",
        sitting: { stars: lesson.stars + action.extra, done: lesson.done, partial: action.extra > 0, reason: "time" },
      };
    case "ask-leave":
      if (phase.name !== "play") return phase;
      return { name: "leave", lesson: phase.lesson, partial: action.partial };
    case "cancel-leave":
      if (phase.name !== "leave") return phase;
      return { name: "play", lesson: phase.lesson };
    case "confirm-leave":
      if (phase.name !== "leave") return phase;
      return {
        name: "summary",
        sitting: {
          stars: phase.lesson.stars + phase.partial,
          done: phase.lesson.done,
          partial: phase.partial > 0,
          reason: "leave",
        },
      };
    default:
      return phase;
  }
}

export default function App() {
  const profile = useProfile();
  const children = useChildren();
  const session = useSession();
  const school = useSchoolOn();
  const phone = storeApp();
  const { locale, t } = useI18n();
  useContentVersion();
  const [view, setView] = useState<View>({ name: "home" });
  const [admin, setAdmin] = useState(() => !phone && !schoolOn() && window.location.hash !== "#privacy");
  const [privacy, setPrivacy] = useState(() => window.location.hash === "#privacy");
  const [enabling, setEnabling] = useState(false);
  const [phase, dispatch] = useReducer(reducePhase, { name: "idle" });
  const lesson = lessonOf(phase);
  const summary = phase.name === "summary" ? phase.sitting : null;
  const topicId = view.name === "play" ? view.topicId : null;
  const playGrade = view.name === "play" ? view.grade : null;
  const lessonTopic = lesson ? getTopic(lesson.ids[lesson.index] ?? "", lesson.grade) : undefined;
  const found = lessonTopic ?? (topicId && playGrade ? getTopic(topicId, playGrade) : undefined);
  const topic = found ? localizeTopic(found, locale) : undefined;
  const followingId = lesson ? lesson.ids[(lesson.index + 1) % lesson.ids.length] : undefined;
  const following = followingId && lesson ? getTopic(followingId, lesson.grade) : undefined;
  const followingLocal = following ? localizeTopic(following, locale) : undefined;
  const single = !lesson || !followingLocal || followingId === lesson.ids[lesson.index];
  const desk = !phone;

  useEffect(() => {
    if (!school) dispatch({ type: "reset" });
  }, [school]);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;
      if (schoolOn() && hash === "#admin") {
        history.replaceState(null, "", window.location.pathname + window.location.search);
        setAdmin(false);
        setPrivacy(false);
        return;
      }
      if (phone && hash === "#admin") {
        history.replaceState(null, "", window.location.pathname + window.location.search);
        setAdmin(false);
        setPrivacy(false);
        return;
      }
      if (hash === "#admin") setAdmin(desk);
      if (phone) setAdmin(false);
      setPrivacy(hash === "#privacy");
    };
    window.addEventListener("hashchange", sync);
    sync();
    return () => window.removeEventListener("hashchange", sync);
  }, [desk, phone]);

  useEffect(() => {
    if (privacy) document.title = t.privacyDoc;
    else if (school || enabling) document.title = t.docSchool;
    else if (admin && session?.role !== "admin") document.title = t.docAdminLogin;
    else if (admin) document.title = t.docAdmin;
    else if (view.name === "parent" && session?.role !== "parent") document.title = t.docParentLogin;
    else if (view.name === "parent") document.title = t.docParent;
    else document.title = profile ? fill(t.docGrade, { title: gradeCopy(profile.grade, t).title }) : t.docHome;
  }, [admin, enabling, privacy, profile, school, session, view.name, t]);

  function closePrivacy() {
    if (window.location.hash === "#privacy") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setPrivacy(false);
  }

  function openAdmin() {
    if (!desk || schoolOn()) return;
    if (window.location.hash !== "#admin") window.location.hash = "admin";
    setAdmin(true);
  }

  function closeAdmin() {
    if (window.location.hash === "#admin") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setAdmin(false);
  }

  function openTopic(id: string, grade = profile?.grade) {
    if (!grade) return;
    setView({ name: "play", topicId: id, grade, back: "home" });
  }

  function beginLesson(plan: LessonPlan) {
    if (plan.ids.some((id) => !getTopic(id, plan.grade))) return;
    dispatch({
      type: "begin",
      lesson: { ...plan, index: 0, endsAt: Date.now() + plan.minutes * 60_000, stars: 0, done: 0, round: 0 },
    });
  }

  if (privacy) return <Privacy onClose={closePrivacy} />;

  if (school) {
    const round: LessonRound | undefined = lesson
      ? {
          endsAt: lesson.endsAt,
          round: lesson.round,
          continueLabel: single || !followingLocal ? t.playAgain : fill(t.nextTopic, { title: followingLocal.title }),
          single,
          onTopicDone: (points) => dispatch({ type: "topic", points }),
          onTimeUp: (extra) => dispatch({ type: "time", extra }),
          onLeave: (partial) => dispatch({ type: "ask-leave", partial }),
          onNext: () => dispatch({ type: "next" }),
        }
      : undefined;
    return (
      <>
        {summary ? (
          <SittingSummary
            stars={summary.stars}
            done={summary.done}
            partial={summary.partial}
            reason={summary.reason}
            onDone={() => dispatch({ type: "finish" })}
          />
        ) : lesson && topic && round ? (
          <Play
            topic={topic}
            lesson={round}
            paused={phase.name === "leave"}
            onExit={() => undefined}
            onPlay={() => undefined}
          />
        ) : (
          <SchoolHome onBegin={beginLesson} />
        )}
        {phase.name === "leave" && (
          <PinGate
            title={t.schoolLeave}
            onCancel={() => dispatch({ type: "cancel-leave" })}
            onSuccess={() => dispatch({ type: "confirm-leave" })}
          />
        )}
      </>
    );
  }

  if (enabling) return <EnableSchool onCancel={() => setEnabling(false)} />;

  if (admin && desk) {
    if (session?.role !== "admin") {
      return (
        <Login
          role="admin"
          onCancel={closeAdmin}
          onSuccess={() => undefined}
          onSchool={() => setEnabling(true)}
        />
      );
    }
    return (
      <Admin
        onClose={closeAdmin}
        onLogout={() => {
          logout();
        }}
        onPreview={(item) => {
          if (window.location.hash === "#admin") {
            history.replaceState(null, "", window.location.pathname + window.location.search);
          }
          setAdmin(false);
          setView({ name: "play", topicId: item.id, grade: item.grade, back: "admin" });
        }}
      />
    );
  }

  if (view.name === "add-child" && session?.role === "parent" && children.length < kidLimit(session)) {
    return <Welcome onAdmin={desk ? openAdmin : undefined} onCancel={() => setView({ name: "parent", setup: false })} />;
  }

  if (view.name === "play" && topic) {
    const back = view.back;
    const grade = view.grade;
    return (
      <Play
        topic={topic}
        onExit={() => {
          setView({ name: "home" });
          if (back === "admin") openAdmin();
        }}
        onPlay={(id) => setView({ name: "play", topicId: id, grade, back })}
      />
    );
  }

  if (view.name === "parent" && session?.role !== "parent") {
    return (
      <Login
        role="parent"
        setup={view.setup || (phone && !hasParent())}
        onCancel={() => setView({ name: "home" })}
        onSuccess={() => setView(profile ? { name: "parent", setup: false } : { name: "home" })}
        onSchool={desk ? () => setEnabling(true) : undefined}
      />
    );
  }

  if (view.name === "parent" && session?.role === "parent" && profile) {
    return (
      <ParentHome
        onBack={() => setView({ name: "home" })}
        onLogout={() => {
          logout();
          setView({ name: "home" });
        }}
        onAddChild={() => setView({ name: "add-child" })}
        onSchool={() => setEnabling(true)}
      />
    );
  }

  if (!profile) {
    if (session?.role !== "parent") {
      return (
        <StartGate
          onParent={() => setView({ name: "parent", setup: false })}
          onAdmin={desk ? openAdmin : undefined}
          onSetupParent={phone ? () => setView({ name: "parent", setup: true }) : undefined}
          onSchool={() => setEnabling(true)}
        />
      );
    }
    return <Welcome onAdmin={desk ? openAdmin : undefined} />;
  }

  if (view.name === "stars") {
    return <StarsView onExit={() => setView({ name: "home" })} onPlay={openTopic} onAdmin={desk ? openAdmin : undefined} />;
  }

  return (
    <Dashboard
      onPlay={openTopic}
      onParent={() => setView({ name: "parent", setup: false })}
      onAdmin={desk ? openAdmin : undefined}
      onStars={() => setView({ name: "stars" })}
    />
  );
}

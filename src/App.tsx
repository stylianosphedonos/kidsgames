import { useEffect, useState } from "react";
import { getTopic } from "./data/curriculum";
import type { GradeId } from "./data/types";
import { kidLimit, logout, useSession } from "./lib/auth";
import { useContentVersion } from "./lib/content";
import { fill, useI18n } from "./lib/i18n";
import { gradeCopy } from "./lib/labels";
import { localizeTopic } from "./lib/localize";
import { useChildren, useProfile } from "./lib/progress";
import { Admin } from "./screens/Admin";
import { Dashboard } from "./screens/Dashboard";
import { Login } from "./screens/Login";
import { Parent } from "./screens/Parent";
import { Play } from "./screens/Play";
import { StarsView } from "./screens/Stars";
import { Privacy } from "./screens/Privacy";
import { StartGate, Welcome } from "./screens/Welcome";

type View =
  | { name: "home" }
  | { name: "play"; topicId: string; grade: GradeId; back: "home" | "admin" }
  | { name: "parent" }
  | { name: "stars" }
  | { name: "add-child" };

export default function App() {
  const profile = useProfile();
  const children = useChildren();
  const session = useSession();
  const { locale, t } = useI18n();
  useContentVersion();
  const [view, setView] = useState<View>({ name: "home" });
  const [admin, setAdmin] = useState(() => window.location.hash === "#admin");
  const [privacy, setPrivacy] = useState(() => window.location.hash === "#privacy");
  const topicId = view.name === "play" ? view.topicId : null;
  const playGrade = view.name === "play" ? view.grade : null;
  const found = topicId && playGrade ? getTopic(topicId, playGrade) : undefined;
  const topic = found ? localizeTopic(found, locale) : undefined;

  useEffect(() => {
    const sync = () => {
      setAdmin(window.location.hash === "#admin");
      setPrivacy(window.location.hash === "#privacy");
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (privacy) document.title = t.privacyDoc;
    else if (admin && session?.role !== "admin") document.title = t.docAdminLogin;
    else if (admin) document.title = t.docAdmin;
    else if (view.name === "parent" && session?.role !== "parent") document.title = t.docParentLogin;
    else document.title = profile ? fill(t.docGrade, { title: gradeCopy(profile.grade, t).title }) : t.docHome;
  }, [admin, privacy, profile, session, view.name, t]);

  function closePrivacy() {
    if (window.location.hash === "#privacy") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setPrivacy(false);
  }

  function openAdmin() {
    if (window.location.hash !== "#admin") window.location.hash = "admin";
    setAdmin(true);
  }

  function closeAdmin() {
    if (window.location.hash === "#admin") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setAdmin(false);
  }

  function openTopic(id: string) {
    if (!profile) return;
    setView({ name: "play", topicId: id, grade: profile.grade, back: "home" });
  }

  if (privacy) return <Privacy onClose={closePrivacy} />;

  if (admin) {
    if (session?.role !== "admin") {
      return <Login role="admin" onCancel={closeAdmin} onSuccess={() => undefined} />;
    }
    return (
      <Admin
        onClose={closeAdmin}
        onLogout={() => {
          logout();
          closeAdmin();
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
    return <Welcome onAdmin={openAdmin} onCancel={() => setView({ name: "home" })} />;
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
        onCancel={() => setView({ name: "home" })}
        onSuccess={() => setView({ name: "home" })}
      />
    );
  }

  if (!profile) {
    if (session?.role !== "parent") {
      return <StartGate onParent={() => setView({ name: "parent" })} onAdmin={openAdmin} />;
    }
    return <Welcome onAdmin={openAdmin} />;
  }

  if (view.name === "parent") {
    return (
      <Parent
        onExit={() => setView({ name: "home" })}
        onLogout={() => {
          logout();
          setView({ name: "home" });
        }}
        onPlay={openTopic}
        onAdmin={openAdmin}
        onAddChild={() => setView({ name: "add-child" })}
      />
    );
  }

  if (view.name === "stars") {
    return <StarsView onExit={() => setView({ name: "home" })} onPlay={openTopic} onAdmin={openAdmin} />;
  }

  return (
    <Dashboard
      onPlay={openTopic}
      onParent={() => setView({ name: "parent" })}
      onAdmin={openAdmin}
      onStars={() => setView({ name: "stars" })}
      onAddChild={() => setView({ name: "add-child" })}
    />
  );
}

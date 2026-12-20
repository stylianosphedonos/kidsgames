import { useState } from "react";
import { ADMIN_PASSWORD_MIN, PASSWORD_MIN, hasAdmin, login, logout, setupAdmin, setupParent, type Role } from "../lib/auth";
import { readGuard, waitMs, writeGuard } from "../lib/guard";
import { grownUpPair, grownUpPairAgain } from "../lib/grownup";
import { explain, fill, useI18n } from "../lib/i18n";
import { Brand } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";

export function Login({
  role,
  setup,
  onCancel,
  onSuccess,
  onSchool,
}: {
  role: Role;
  register?: boolean;
  setup?: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  onSchool?: () => void;
}) {
  if (role === "admin" && !hasAdmin()) {
    return <SetupAdmin onCancel={onCancel} onSuccess={onSuccess} />;
  }
  if (role === "parent" && setup) {
    return <SetupParent onCancel={onCancel} onSuccess={onSuccess} />;
  }
  return <SignIn role={role} onCancel={onCancel} onSuccess={onSuccess} onSchool={onSchool} />;
}

async function grownUpAllowed(): Promise<boolean> {
  const lock = await readGuard();
  return lock.grownUntil <= Date.now();
}

async function noteGrownUp(ok: boolean): Promise<"ok" | "wrong" | "locked"> {
  const lock = await readGuard();
  if (lock.grownUntil > Date.now()) return "locked";
  if (ok) {
    await writeGuard({ grownFails: 0, grownUntil: 0 });
    return "ok";
  }
  const fails = lock.grownFails + 1;
  const wait = waitMs(fails, 3);
  await writeGuard({ grownFails: fails, grownUntil: wait ? Date.now() + wait : 0 });
  return wait ? "locked" : "wrong";
}

function SetupAdmin({ onCancel, onSuccess }: { onCancel: () => void; onSuccess: () => void }) {
  const { t } = useI18n();
  const [first, setFirst] = useState(grownUpPair);
  const [second, setSecond] = useState(() => grownUpPairAgain(first));
  const [answer, setAnswer] = useState("");
  const [answerTwo, setAnswerTwo] = useState("");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function refreshQuestions() {
    const next = grownUpPair();
    setFirst(next);
    setSecond(grownUpPairAgain(next));
    setAnswer("");
    setAnswerTwo("");
  }

  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand />
        <button type="button" className="ghost slim" onClick={onCancel}>
          {t.back}
        </button>
      </header>
      <main className="panel gate">
        <p className="kicker">{t.firstTime}</p>
        <h1>{t.setupTitle}</h1>
        <p className="lede">{t.setupLede}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (password !== confirm) {
              setError(t.mismatch);
              return;
            }
            setBusy(true);
            void (async () => {
              if (!(await grownUpAllowed())) {
                setError(t.errLocked);
                return;
              }
              const ok = Number(answer.trim()) === first[0] * first[1] && Number(answerTwo.trim()) === second[0] * second[1];
              const gate = await noteGrownUp(ok);
              if (gate !== "ok") {
                setError(gate === "locked" ? t.errLocked : t.errGrownUp);
                refreshQuestions();
                return;
              }
              await setupAdmin({ username, password, name });
              onSuccess();
            })()
              .catch((reason: unknown) => {
                setError(explain(reason));
              })
              .finally(() => setBusy(false));
          }}
        >
          <label className="field">
            <span className="label">{fill(t.grownUpQuestion, { left: first[0], right: first[1] })}</span>
            <input
              className="text-input"
              inputMode="numeric"
              autoComplete="off"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="label">{fill(t.grownUpQuestionTwo, { left: second[0], right: second[1] })}</span>
            <input
              className="text-input"
              inputMode="numeric"
              autoComplete="off"
              value={answerTwo}
              onChange={(event) => setAnswerTwo(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="label">{t.username}</span>
            <input className="text-input" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.displayName}</span>
            <input className="text-input" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.password}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <p className="fine">{fill(t.adminPasswordHint, { count: ADMIN_PASSWORD_MIN })}</p>
          <label className="field">
            <span className="label">{t.passwordAgain}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          </label>
          {error && <p className="feedback bad">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {t.createAndEnter}
          </button>
          <PrivacyLink />
        </form>
      </main>
    </div>
  );
}

function SetupParent({ onCancel, onSuccess }: { onCancel: () => void; onSuccess: () => void }) {
  const { t } = useI18n();
  const [first, setFirst] = useState(grownUpPair);
  const [second, setSecond] = useState(() => grownUpPairAgain(first));
  const [answer, setAnswer] = useState("");
  const [answerTwo, setAnswerTwo] = useState("");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function refreshQuestions() {
    const next = grownUpPair();
    setFirst(next);
    setSecond(grownUpPairAgain(next));
    setAnswer("");
    setAnswerTwo("");
  }

  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand />
        <button type="button" className="ghost slim" onClick={onCancel}>
          {t.back}
        </button>
      </header>
      <main className="panel gate">
        <p className="kicker">{t.adultsOnly}</p>
        <h1>{t.setupParentTitle}</h1>
        <p className="lede">{t.setupParentLede}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (password !== confirm) {
              setError(t.mismatch);
              return;
            }
            setBusy(true);
            void (async () => {
              if (!(await grownUpAllowed())) {
                setError(t.errLocked);
                return;
              }
              const ok = Number(answer.trim()) === first[0] * first[1] && Number(answerTwo.trim()) === second[0] * second[1];
              const gate = await noteGrownUp(ok);
              if (gate !== "ok") {
                setError(gate === "locked" ? t.errLocked : t.errGrownUp);
                refreshQuestions();
                return;
              }
              await setupParent({ username, password, name });
              onSuccess();
            })()
              .catch((reason: unknown) => {
                setError(explain(reason));
              })
              .finally(() => setBusy(false));
          }}
        >
          <label className="field">
            <span className="label">{fill(t.grownUpQuestion, { left: first[0], right: first[1] })}</span>
            <input
              className="text-input"
              inputMode="numeric"
              autoComplete="off"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="label">{fill(t.grownUpQuestionTwo, { left: second[0], right: second[1] })}</span>
            <input
              className="text-input"
              inputMode="numeric"
              autoComplete="off"
              value={answerTwo}
              onChange={(event) => setAnswerTwo(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="label">{t.username}</span>
            <input className="text-input" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.displayName}</span>
            <input className="text-input" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.password}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <p className="fine">{fill(t.adminPasswordHint, { count: PASSWORD_MIN })}</p>
          <label className="field">
            <span className="label">{t.passwordAgain}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          </label>
          {error && <p className="feedback bad">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {t.createAndEnter}
          </button>
          <PrivacyLink />
        </form>
      </main>
    </div>
  );
}

function SignIn({
  role,
  onCancel,
  onSuccess,
  onSchool,
}: {
  role: Role;
  onCancel: () => void;
  onSuccess: () => void;
  onSchool?: () => void;
}) {
  const { t } = useI18n();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const title = role === "admin" ? t.adminLogin : t.parentLogin;

  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand />
        <button type="button" className="ghost slim" onClick={onCancel}>
          {t.back}
        </button>
      </header>
      <main className="panel gate">
        <p className="kicker">{role === "admin" ? t.admin : t.adultsOnly}</p>
        <h1>{title}</h1>
        <p className="lede">{role === "admin" ? t.adminLoginLede : t.parentLoginLede}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setBusy(true);
            void login(username, password)
              .then(async (account) => {
                if (account.role !== role) {
                  await logout();
                  setError(role === "admin" ? t.wrongRoleAdmin : t.wrongRoleParent);
                  return;
                }
                onSuccess();
              })
              .catch((reason: unknown) => {
                setError(explain(reason));
              })
              .finally(() => setBusy(false));
          }}
        >
          <label className="field">
            <span className="label">{t.username}</span>
            <input className="text-input" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.password}</span>
            <input
              className="text-input"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && <p className="feedback bad">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {t.signIn}
          </button>
        </form>
        {role === "parent" && <p className="fine">{t.askAdmin}</p>}
        {onSchool && (
          <button type="button" className="text-link" onClick={onSchool}>
            {t.schoolTablet}
          </button>
        )}
        <PrivacyLink />
      </main>
    </div>
  );
}

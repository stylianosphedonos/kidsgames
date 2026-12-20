import { useState } from "react";
import { ADMIN_PASSWORD_MIN, authenticate, createAccount, hasAdmin, startSession, type Role } from "../lib/auth";
import { explain, fill, useI18n } from "../lib/i18n";
import { Brand } from "../components/Logo";
import { PrivacyLink } from "../components/PrivacyLink";

export function Login({
  role,
  register = false,
  onCancel,
  onSuccess,
  onSchool,
}: {
  role: Role;
  register?: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  onSchool?: () => void;
}) {
  if (role === "admin" && !hasAdmin()) {
    return <SetupAdmin onCancel={onCancel} onSuccess={onSuccess} />;
  }
  return <SignIn role={role} register={register} onCancel={onCancel} onSuccess={onSuccess} onSchool={onSchool} />;
}

function grownUpQuestion(): [number, number] {
  const pick = () => 6 + Math.floor(Math.random() * 7);
  return [pick(), pick()];
}

function SetupAdmin({ onCancel, onSuccess }: { onCancel: () => void; onSuccess: () => void }) {
  const { t } = useI18n();
  const [[left, right], setQuestion] = useState(grownUpQuestion);
  const [answer, setAnswer] = useState("");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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
            if (Number(answer.trim()) !== left * right) {
              setError(t.errGrownUp);
              setAnswer("");
              setQuestion(grownUpQuestion());
              return;
            }
            if (password !== confirm) {
              setError(t.mismatch);
              return;
            }
            setBusy(true);
            void createAccount({ role: "admin", username, password, name })
              .then((id) => {
                startSession(id);
                onSuccess();
              })
              .catch((reason: unknown) => {
                setError(explain(reason));
              })
              .finally(() => setBusy(false));
          }}
        >
          <label className="field">
            <span className="label">{fill(t.grownUpQuestion, { left, right })}</span>
            <input
              className="text-input"
              inputMode="numeric"
              autoComplete="off"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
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

function SignIn({
  role,
  register,
  onCancel,
  onSuccess,
  onSchool,
}: {
  role: Role;
  register: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  onSchool?: () => void;
}) {
  const { t } = useI18n();
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [joining, setJoining] = useState(role === "parent" && register);
  const registering = role === "parent" && joining;
  const title = role === "admin" ? t.adminLogin : registering ? t.parentRegister : t.parentLogin;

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
        <p className="lede">{role === "admin" ? t.adminLoginLede : registering ? t.parentRegisterLede : t.parentLoginLede}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (registering && password !== confirm) {
              setError(t.mismatch);
              return;
            }
            setBusy(true);
            const done = registering
              ? createAccount({ role: "parent", username, password, name }).then((id) => {
                  startSession(id);
                  onSuccess();
                })
              : authenticate(username, password).then((account) => {
                  if (account.role !== role) {
                    setError(role === "admin" ? t.wrongRoleAdmin : t.wrongRoleParent);
                    return;
                  }
                  startSession(account.id);
                  onSuccess();
                });
            void done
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
          {registering && (
            <label className="field">
              <span className="label">{t.displayName}</span>
              <input className="text-input" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
            </label>
          )}
          <label className="field">
            <span className="label">{t.password}</span>
            <input
              className="text-input"
              type="password"
              autoComplete={registering ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {registering && (
            <label className="field">
              <span className="label">{t.passwordAgain}</span>
              <input className="text-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
            </label>
          )}
          {error && <p className="feedback bad">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {registering ? t.createAndEnter : t.signIn}
          </button>
        </form>
        {role === "parent" && (
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setJoining((value) => !value);
              setError("");
            }}
          >
            {registering ? t.signInInstead : t.registerInstead}
          </button>
        )}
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

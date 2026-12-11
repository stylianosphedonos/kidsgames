import { useState } from "react";
import { authenticate, createAccount, hasAdmin, startSession, type Role } from "../lib/auth";
import { explain, useI18n } from "../lib/i18n";
import { Brand } from "../components/Logo";

export function Login({
  role,
  onCancel,
  onSuccess,
  onAdmin,
}: {
  role: Role;
  onCancel: () => void;
  onSuccess: () => void;
  onAdmin?: () => void;
}) {
  if (role === "admin" && !hasAdmin()) {
    return <SetupAdmin onCancel={onCancel} onSuccess={onSuccess} />;
  }
  if (role === "parent" && !hasAdmin()) {
    return <NeedAdmin onCancel={onCancel} onAdmin={onAdmin} />;
  }
  return <SignIn role={role} onCancel={onCancel} onSuccess={onSuccess} />;
}

function SetupAdmin({ onCancel, onSuccess }: { onCancel: () => void; onSuccess: () => void }) {
  const { t } = useI18n();
  const [setupCode, setSetupCode] = useState("");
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
            if (!setupCode.trim()) {
              setError(t.errSetup);
              return;
            }
            if (password !== confirm) {
              setError(t.mismatch);
              return;
            }
            setBusy(true);
            void createAccount({ role: "admin", username, password, name, setupCode })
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
            <span className="label">{t.setupCode}</span>
            <input className="text-input" autoComplete="off" value={setupCode} onChange={(event) => setSetupCode(event.target.value)} />
          </label>
          <p className="fine">{t.setupCodeHint}</p>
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
          <label className="field">
            <span className="label">{t.passwordAgain}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          </label>
          {error && <p className="feedback bad">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {t.createAndEnter}
          </button>
        </form>
      </main>
    </div>
  );
}

function NeedAdmin({ onCancel, onAdmin }: { onCancel: () => void; onAdmin?: () => void }) {
  const { t } = useI18n();
  return (
    <div className="shell narrow">
      <header className="topbar">
        <Brand />
        <button type="button" className="ghost slim" onClick={onCancel}>
          {t.back}
        </button>
      </header>
      <main className="panel gate">
        <p className="kicker">{t.parents}</p>
        <h1>{t.needAdminTitle}</h1>
        <p className="lede">{t.needAdminLede}</p>
        <div className="actions">
          {onAdmin && (
            <button type="button" className="primary" onClick={onAdmin}>
              {t.openAdmin}
            </button>
          )}
          <button type="button" className="ghost" onClick={onCancel}>
            {t.back}
          </button>
        </div>
      </main>
    </div>
  );
}

function SignIn({
  role,
  onCancel,
  onSuccess,
}: {
  role: Role;
  onCancel: () => void;
  onSuccess: () => void;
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
            void authenticate(username, password)
              .then((account) => {
                if (account.role !== role) {
                  setError(role === "admin" ? t.wrongRoleAdmin : t.wrongRoleParent);
                  return;
                }
                startSession(account.id);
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
      </main>
    </div>
  );
}

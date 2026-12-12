import { useState } from "react";
import {
  changePassword,
  createAccount,
  deleteAccount,
  kidLimit,
  MAX_KIDS,
  setKidLimit,
  setPassword as replacePassword,
  useAccounts,
  useSession,
  type Role,
} from "../lib/auth";
import { explain, fill, useI18n } from "../lib/i18n";
import { useChildCounts } from "../lib/progress";

export function Accounts() {
  const accounts = useAccounts();
  const session = useSession();
  const childCounts = useChildCounts();
  const { t } = useI18n();
  const [role, setRole] = useState<Role>("parent");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [nextConfirm, setNextConfirm] = useState("");
  const [resetId, setResetId] = useState("");
  const [resetPassword, setResetPassword] = useState("");
  const [resetConfirm, setResetConfirm] = useState("");
  const [pendingDelete, setPendingDelete] = useState("");

  function changeLimit(id: string, limit: number) {
    try {
      setKidLimit(id, limit);
      setMessage(t.kidLimitSaved);
      setError("");
    } catch (reason) {
      setError(explain(reason));
      setMessage("");
    }
  }

  function clearForm() {
    setUsername("");
    setName("");
    setPassword("");
    setConfirm("");
  }

  return (
    <div className="admin-editor">
      <section className="panel">
        <h2>{t.accounts}</h2>
        <p className="fine">{t.accountsNote}</p>
        <div className="account-list">
          {accounts.map((account) => (
            <div key={account.id} className="account-row">
              <div>
                <p className="topic-title">{account.name}</p>
                <p className="fine">
                  {account.username} · {account.role === "admin" ? t.adminRole : t.parentRole}
                  {account.builtIn ? ` · ${t.ownerRole}` : ""}
                  {account.id === session?.id ? ` · ${t.you}` : ""}
                </p>
              </div>
              {account.role === "parent" && (
                <div className="kid-limit" role="group" aria-label={fill(t.kidLimitFor, { name: account.name })}>
                  <span className="fine">
                    {fill(t.kidLimitCount, { count: childCounts[account.id] ?? 0, limit: kidLimit(account) })}
                  </span>
                  <button
                    type="button"
                    className="ghost slim"
                    aria-label={t.kidLimitLess}
                    disabled={kidLimit(account) <= 1}
                    onClick={() => changeLimit(account.id, kidLimit(account) - 1)}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    className="ghost slim"
                    aria-label={t.kidLimitMore}
                    disabled={kidLimit(account) >= MAX_KIDS}
                    onClick={() => changeLimit(account.id, kidLimit(account) + 1)}
                  >
                    +
                  </button>
                </div>
              )}
              {account.id !== session?.id && !account.builtIn && (
                pendingDelete === account.id ? (
                  <div className="actions">
                    <button type="button" className="ghost slim" onClick={() => setPendingDelete("")}>
                      {t.leaveIt}
                    </button>
                    <button
                      type="button"
                      className="primary slim danger"
                      onClick={() => {
                        try {
                          deleteAccount(account.id);
                          setPendingDelete("");
                          setMessage(t.accountDeleted);
                          setError("");
                        } catch (reason) {
                          setError(explain(reason));
                        }
                      }}
                    >
                      {t.delete}
                    </button>
                  </div>
                ) : (
                  <button type="button" className="ghost slim danger" onClick={() => setPendingDelete(account.id)}>
                    {t.delete}
                  </button>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>{t.newAccount}</h2>
        <form
          className="gate"
          onSubmit={(event) => {
            event.preventDefault();
            if (password !== confirm) {
              setError(t.mismatch);
              setMessage("");
              return;
            }
            setBusy(true);
            void createAccount({ role, username, password, name })
              .then(() => {
                clearForm();
                setMessage(role === "admin" ? t.accountReadyAdmin : t.accountReadyParent);
                setError("");
              })
              .catch((reason: unknown) => {
                setError(explain(reason));
                setMessage("");
              })
              .finally(() => setBusy(false));
          }}
        >
          <label className="field">
            <span className="label">{t.role}</span>
            <select className="text-input" value={role} onChange={(event) => setRole(event.target.value as Role)}>
              <option value="parent">{t.parentRole}</option>
              <option value="admin">{t.adminRole}</option>
            </select>
          </label>
          <label className="field">
            <span className="label">{t.username}</span>
            <input className="text-input" autoComplete="off" value={username} onChange={(event) => setUsername(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.theirName}</span>
            <input className="text-input" autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.password}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.passwordAgain}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          </label>
          <button className="primary" type="submit" disabled={busy}>
            {t.createAccount}
          </button>
        </form>
      </section>

      {session?.builtIn && (
        <section className="panel">
          <h2>{t.yourPassword}</h2>
          <p className="fine">{t.ownerPasswordNote}</p>
        </section>
      )}

      {session && !session.builtIn && (
        <section className="panel">
          <h2>{t.yourPassword}</h2>
          <form
            className="gate"
            onSubmit={(event) => {
              event.preventDefault();
              if (nextPassword !== nextConfirm) {
                setError(t.mismatch);
                setMessage("");
                return;
              }
              setBusy(true);
              void changePassword(session.id, currentPassword, nextPassword)
                .then(() => {
                  setCurrentPassword("");
                  setNextPassword("");
                  setNextConfirm("");
                  setMessage(t.passwordChanged);
                  setError("");
                })
                .catch((reason: unknown) => {
                  setError(explain(reason));
                  setMessage("");
                })
                .finally(() => setBusy(false));
            }}
          >
            <label className="field">
              <span className="label">{t.currentPassword}</span>
              <input className="text-input" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
            </label>
            <label className="field">
              <span className="label">{t.newPassword}</span>
              <input className="text-input" type="password" autoComplete="new-password" value={nextPassword} onChange={(event) => setNextPassword(event.target.value)} />
            </label>
            <label className="field">
              <span className="label">{t.newPasswordAgain}</span>
              <input className="text-input" type="password" autoComplete="new-password" value={nextConfirm} onChange={(event) => setNextConfirm(event.target.value)} />
            </label>
            <button className="primary" type="submit" disabled={busy}>
              {t.changePassword}
            </button>
          </form>
        </section>
      )}

      <section className="panel">
        <h2>{t.resetOther}</h2>
        <form
          className="gate"
          onSubmit={(event) => {
            event.preventDefault();
            if (!resetId) {
              setError(t.chooseAccount);
              return;
            }
            if (resetPassword !== resetConfirm) {
              setError(t.mismatch);
              setMessage("");
              return;
            }
            setBusy(true);
            void replacePassword(resetId, resetPassword)
              .then(() => {
                setResetPassword("");
                setResetConfirm("");
                setMessage(t.passwordChanged);
                setError("");
              })
              .catch((reason: unknown) => {
                setError(explain(reason));
                setMessage("");
              })
              .finally(() => setBusy(false));
          }}
        >
          <label className="field">
            <span className="label">{t.account}</span>
            <select className="text-input" value={resetId} onChange={(event) => setResetId(event.target.value)}>
              <option value="">{t.choose}</option>
              {accounts
                .filter((account) => account.id !== session?.id && !account.builtIn)
                .map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name} ({account.username})
                  </option>
                ))}
            </select>
          </label>
          <label className="field">
            <span className="label">{t.newPassword}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={resetPassword} onChange={(event) => setResetPassword(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.newPasswordAgain}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={resetConfirm} onChange={(event) => setResetConfirm(event.target.value)} />
          </label>
          <button className="ghost" type="submit" disabled={busy}>
            {t.setPassword}
          </button>
        </form>
      </section>

      {error && <p className="feedback bad">{error}</p>}
      {message && <p className="feedback good">{message}</p>}
    </div>
  );
}

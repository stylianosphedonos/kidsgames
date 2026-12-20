import { useState } from "react";
import {
  changePassword,
  createAccount,
  deleteAccount,
  kidLimit,
  MAX_KIDS,
  setKidLimit,
  PASSWORD_MIN,
  setPassword as replacePassword,
  useAccounts,
  useSession,
  type PublicAccount,
  type Role,
} from "../lib/auth";
import { explain, fill, useI18n } from "../lib/i18n";
import { useChildCounts } from "../lib/progress";

export function Accounts() {
  const accounts = useAccounts();
  const session = useSession();
  const childCounts = useChildCounts();
  const { t } = useI18n();
  const [adding, setAdding] = useState<Role | null>(null);
  const [resetId, setResetId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [nextConfirm, setNextConfirm] = useState("");
  const [pendingDelete, setPendingDelete] = useState("");
  const admins = accounts.filter((account) => account.role === "admin");
  const parents = accounts.filter((account) => account.role === "parent");

  function note(ok: string) {
    setMessage(ok);
    setError("");
  }

  function fail(reason: unknown) {
    setError(explain(reason));
    setMessage("");
  }

  function changeLimit(id: string, limit: number) {
    try {
      setKidLimit(id, limit);
      note(t.kidLimitSaved);
    } catch (reason) {
      fail(reason);
    }
  }

  function startAdd(role: Role) {
    setAdding(role);
    setResetId("");
    setPendingDelete("");
    setMessage("");
    setError("");
  }

  return (
    <div className="admin-editor">
      <section className="panel">
        <h2>{t.accounts}</h2>
        <p className="fine">{t.accountsNote}</p>

        <div className="account-group">
          <div className="account-group-head">
            <h3>{t.admins}</h3>
            <button type="button" className="primary slim" onClick={() => startAdd("admin")}>
              {t.addAdmin}
            </button>
          </div>
          <div className="account-list">
            {admins.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                sessionId={session?.id}
                pendingDelete={pendingDelete}
                resetOpen={resetId === account.id}
                busy={busy}
                onAskDelete={() => {
                  setPendingDelete(account.id);
                  setResetId("");
                }}
                onKeep={() => setPendingDelete("")}
                onDelete={() => {
                  try {
                    deleteAccount(account.id);
                    setPendingDelete("");
                    note(t.accountDeleted);
                  } catch (reason) {
                    fail(reason);
                  }
                }}
                onReset={() => {
                  setResetId(account.id);
                  setPendingDelete("");
                  setAdding(null);
                }}
                onCancelReset={() => setResetId("")}
                onSaveReset={(password) => {
                  setBusy(true);
                  void replacePassword(account.id, password)
                    .then(() => {
                      setResetId("");
                      note(t.passwordChanged);
                    })
                    .catch(fail)
                    .finally(() => setBusy(false));
                }}
              />
            ))}
          </div>
          {adding === "admin" && (
            <CreateAccountForm
              role="admin"
              busy={busy}
              onCancel={() => setAdding(null)}
              onCreate={(input) => {
                setBusy(true);
                void createAccount(input)
                  .then(() => {
                    setAdding(null);
                    note(t.accountReadyAdmin);
                  })
                  .catch(fail)
                  .finally(() => setBusy(false));
              }}
              onMismatch={() => {
                setError(t.mismatch);
                setMessage("");
              }}
            />
          )}
        </div>

        <div className="account-group">
          <div className="account-group-head">
            <h3>{t.parents}</h3>
            <button type="button" className="primary slim" onClick={() => startAdd("parent")}>
              {t.addParent}
            </button>
          </div>
          {parents.length === 0 && adding !== "parent" && <p className="fine">{t.noParentsYet}</p>}
          <div className="account-list">
            {parents.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                sessionId={session?.id}
                childCount={childCounts[account.id] ?? 0}
                pendingDelete={pendingDelete}
                resetOpen={resetId === account.id}
                busy={busy}
                onLimit={(limit) => changeLimit(account.id, limit)}
                onAskDelete={() => {
                  setPendingDelete(account.id);
                  setResetId("");
                }}
                onKeep={() => setPendingDelete("")}
                onDelete={() => {
                  try {
                    deleteAccount(account.id);
                    setPendingDelete("");
                    note(t.accountDeleted);
                  } catch (reason) {
                    fail(reason);
                  }
                }}
                onReset={() => {
                  setResetId(account.id);
                  setPendingDelete("");
                  setAdding(null);
                }}
                onCancelReset={() => setResetId("")}
                onSaveReset={(password) => {
                  setBusy(true);
                  void replacePassword(account.id, password)
                    .then(() => {
                      setResetId("");
                      note(t.passwordChanged);
                    })
                    .catch(fail)
                    .finally(() => setBusy(false));
                }}
              />
            ))}
          </div>
          {adding === "parent" && (
            <CreateAccountForm
              role="parent"
              busy={busy}
              onCancel={() => setAdding(null)}
              onCreate={(input) => {
                setBusy(true);
                void createAccount(input)
                  .then(() => {
                    setAdding(null);
                    note(t.accountReadyParent);
                  })
                  .catch(fail)
                  .finally(() => setBusy(false));
              }}
              onMismatch={() => {
                setError(t.mismatch);
                setMessage("");
              }}
            />
          )}
        </div>
      </section>

      {session && (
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
                  note(t.passwordChanged);
                })
                .catch(fail)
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

      {error && <p className="feedback bad">{error}</p>}
      {message && <p className="feedback good">{message}</p>}
    </div>
  );
}

function AccountCard({
  account,
  sessionId,
  childCount,
  pendingDelete,
  resetOpen,
  busy,
  onLimit,
  onAskDelete,
  onKeep,
  onDelete,
  onReset,
  onCancelReset,
  onSaveReset,
}: {
  account: PublicAccount;
  sessionId?: string;
  childCount?: number;
  pendingDelete: string;
  resetOpen: boolean;
  busy: boolean;
  onLimit?: (limit: number) => void;
  onAskDelete: () => void;
  onKeep: () => void;
  onDelete: () => void;
  onReset: () => void;
  onCancelReset: () => void;
  onSaveReset: (password: string) => void;
}) {
  const { t } = useI18n();
  const mine = account.id === sessionId;
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [localError, setLocalError] = useState("");

  return (
    <article className="account-card">
      <div className="account-card-top">
        <div>
          <p className="topic-title">{account.name}</p>
          <p className="fine">
            {account.username} · {account.role === "admin" ? t.adminRole : t.parentRole}
            {mine ? ` · ${t.you}` : ""}
          </p>
        </div>
        {account.role === "parent" && onLimit && (
          <div className="kid-limit" role="group" aria-label={fill(t.kidLimitFor, { name: account.name })}>
            <span className="fine">{fill(t.kidLimitCount, { count: childCount ?? 0, limit: kidLimit(account) })}</span>
            <button type="button" className="ghost slim" aria-label={t.kidLimitLess} disabled={kidLimit(account) <= 1} onClick={() => onLimit(kidLimit(account) - 1)}>
              −
            </button>
            <button type="button" className="ghost slim" aria-label={t.kidLimitMore} disabled={kidLimit(account) >= MAX_KIDS} onClick={() => onLimit(kidLimit(account) + 1)}>
              +
            </button>
          </div>
        )}
      </div>

      {!mine && (
        <div className="account-tools">
          {pendingDelete === account.id ? (
            <>
              <button type="button" className="ghost slim" onClick={onKeep}>
                {t.leaveIt}
              </button>
              <button type="button" className="primary slim danger" onClick={onDelete}>
                {t.delete}
              </button>
            </>
          ) : (
            <>
              <button type="button" className="ghost slim" onClick={onReset}>
                {t.resetOther}
              </button>
              <button type="button" className="ghost slim danger" onClick={onAskDelete}>
                {t.delete}
              </button>
            </>
          )}
        </div>
      )}

      {resetOpen && !mine && (
        <form
          className="account-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (password !== confirm) {
              setLocalError(t.mismatch);
              return;
            }
            setLocalError("");
            onSaveReset(password);
            setPassword("");
            setConfirm("");
          }}
        >
          <p className="fine">{fill(t.resetFor, { name: account.name })}</p>
          <label className="field">
            <span className="label">{t.newPassword}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">{t.newPasswordAgain}</span>
            <input className="text-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          </label>
          {localError && <p className="feedback bad">{localError}</p>}
          <div className="account-tools">
            <button type="button" className="ghost slim" onClick={onCancelReset}>
              {t.hwCancel}
            </button>
            <button className="primary slim" type="submit" disabled={busy}>
              {t.setPassword}
            </button>
          </div>
        </form>
      )}
    </article>
  );
}

function CreateAccountForm({
  role,
  busy,
  onCancel,
  onCreate,
  onMismatch,
}: {
  role: Role;
  busy: boolean;
  onCancel: () => void;
  onCreate: (input: { role: Role; username: string; password: string; name: string }) => void;
  onMismatch: () => void;
}) {
  const { t } = useI18n();
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <form
      className="account-card account-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (password !== confirm) {
          onMismatch();
          return;
        }
        onCreate({ role, username, password, name });
      }}
    >
      <h3>{role === "admin" ? t.addAdmin : t.addParent}</h3>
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
      <p className="fine">{fill(t.adminPasswordHint, { count: PASSWORD_MIN })}</p>
      <label className="field">
        <span className="label">{t.passwordAgain}</span>
        <input className="text-input" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
      </label>
      <div className="account-tools">
        <button type="button" className="ghost slim" onClick={onCancel}>
          {t.hwCancel}
        </button>
        <button className="primary slim" type="submit" disabled={busy}>
          {t.createAccount}
        </button>
      </div>
    </form>
  );
}

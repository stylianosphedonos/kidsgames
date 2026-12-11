import { useI18n } from "../lib/i18n";
import { switchProfile, useChildren, useProfile } from "../lib/progress";
import { AvatarFace } from "./AvatarFace";

export function ChildSwitch({ onAdd }: { onAdd?: () => void }) {
  const children = useChildren();
  const profile = useProfile();
  const { t } = useI18n();
  if (!profile || children.length === 0) return null;

  return (
    <div className="kid-switch" role="group" aria-label={t.switchChild}>
      {children.map((child) => (
        <button
          key={child.id}
          type="button"
          className={child.id === profile.id ? "kid on" : "kid"}
          aria-pressed={child.id === profile.id}
          onClick={() => switchProfile(child.id)}
        >
          <span className="kid-face">
            <AvatarFace value={child.avatar} />
          </span>
          <span className="kid-name">{child.name || t.noName}</span>
        </button>
      ))}
      {onAdd && (
        <button type="button" className="kid add" onClick={onAdd}>
          + {t.addChild}
        </button>
      )}
    </div>
  );
}

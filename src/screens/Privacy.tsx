import { useI18n } from "../lib/i18n";

export function Privacy({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  return (
    <div className="shell narrow privacy">
      <header className="topbar">
        <button type="button" className="ghost slim" onClick={onClose}>
          {t.back}
        </button>
      </header>
      <iframe
        className="privacy-frame"
        title={t.privacy}
        sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
        src={`${import.meta.env.BASE_URL}privacy/index.html`}
      />
    </div>
  );
}

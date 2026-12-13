import { useI18n } from "../lib/i18n";

export function PrivacyLink() {
  const { t } = useI18n();
  return (
    <p className="foot">
      <a className="text-link" href="#privacy">
        {t.privacy}
      </a>
    </p>
  );
}

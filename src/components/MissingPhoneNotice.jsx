export function MissingPhoneNotice({ t }) {
  return (
    <aside className="notice" role="status">
      <strong>{t("missingPhoneTitle")}</strong>
      <span>{t("missingPhoneBody")}</span>
    </aside>
  );
}

export function ApprovedView({ name, t }) {
  return (
    <div className="approved-view" role="status">
      <p className="question">{t("congratsTitle", { name })}</p>
      <p>{t("congratsBody")}</p>
      <span>{t("redirecting")}</span>
    </div>
  );
}

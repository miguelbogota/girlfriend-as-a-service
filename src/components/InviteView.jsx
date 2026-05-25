export function InviteView({
  name,
  noButtonPlaceholderStyle,
  noButtonRef,
  noButtonStyle,
  onAccept,
  onReject,
  t,
}) {
  return (
    <div className="invite-view">
      <div className="survey-stamp" aria-hidden="true">
        {t("stamp")}
      </div>
      <p className="question">{t("question", { name })}</p>
      <div className="button-row">
        <button className="primary-button" type="button" onClick={onAccept}>
          {t("yes")}
        </button>
        <span className="runaway-slot" style={noButtonPlaceholderStyle}>
          <button
            ref={noButtonRef}
            className="secondary-button runaway-button"
            type="button"
            title={t("noTooltip")}
            style={noButtonStyle}
            onClick={onReject}
          >
            {t("no")}
          </button>
        </span>
      </div>
    </div>
  );
}

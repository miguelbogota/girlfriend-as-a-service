export function NoModal({ gifUrl, onClose, t }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="no-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={gifUrl} alt={t("gifAlt")} />
        <h2 id="no-modal-title">{t("noModalTitle")}</h2>
        <p>{t("noModalBody")}</p>
        <button className="primary-button" type="button" onClick={onClose}>
          {t("noModalClose")}
        </button>
      </div>
    </div>
  );
}

export function DetailsForm({ dateOptions, details, isPhoneReady, onBack, onChange, onSubmit, t }) {
  return (
    <form className="details-view" onSubmit={onSubmit}>
      <p className="step-label">{t("stepLabel")}</p>
      <h2>{t("detailsTitle")}</h2>
      <p>{t("detailsBody")}</p>

      <div className="field-grid">
        <DateSelect
          label={t("dayLabel")}
          options={dateOptions.days}
          value={details.day}
          onChange={(value) => onChange("day", value)}
        />
        <DateSelect
          label={t("timeLabel")}
          options={dateOptions.times}
          value={details.time}
          onChange={(value) => onChange("time", value)}
        />
        <DateSelect
          label={t("placeLabel")}
          options={dateOptions.places}
          value={details.place}
          onChange={(value) => onChange("place", value)}
        />
      </div>

      <div className="button-row form-actions">
        <button className="primary-button" type="submit" disabled={!isPhoneReady}>
          {t("whatsappButton")}
        </button>
        <button className="text-button" type="button" onClick={onBack}>
          {t("backButton")}
        </button>
      </div>
    </form>
  );
}

function DateSelect({ label, options, value, onChange }) {
  return (
    <label>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

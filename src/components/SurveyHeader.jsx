import { supportedLanguages } from "../i18n.js";

export function SurveyHeader({ language, onLanguageChange, t }) {
  return (
    <header className="survey-header">
      <div>
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 id="survey-title">{t("badge")}</h1>
      </div>

      <label className="language-picker">
        <span>{t("languageLabel")}</span>
        <select value={language} onChange={(event) => onLanguageChange(event.target.value)}>
          {supportedLanguages.map((option) => (
            <option key={option.code} value={option.code}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </header>
  );
}

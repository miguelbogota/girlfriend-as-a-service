import { useEffect, useMemo, useState } from "react";
import { ApprovedView } from "./components/ApprovedView.jsx";
import { DetailsForm } from "./components/DetailsForm.jsx";
import { InviteView } from "./components/InviteView.jsx";
import { MissingPhoneNotice } from "./components/MissingPhoneNotice.jsx";
import { NoModal } from "./components/NoModal.jsx";
import { SurveyHeader } from "./components/SurveyHeader.jsx";
import { getLanguage, translate } from "./i18n.js";
import { buildDateOptions, defaultDateDetails } from "./utils/dateOptions.js";
import { noButtonGifs, pickNextGif } from "./utils/gifs.js";
import {
  getCleanPhone,
  getInitialSearchParams,
  getRecipientName,
  replaceQueryParam,
} from "./utils/queryParams.js";
import { useRunawayButton } from "./utils/useRunawayButton.js";

export default function App() {
  const [searchParams, setSearchParams] = useState(getInitialSearchParams);
  const language = getLanguage(searchParams);
  const t = (key, replacements) => translate(language, key, replacements);
  const name = getRecipientName(searchParams, t("fallbackName"));
  const phone = getCleanPhone(searchParams);
  const [step, setStep] = useState("invite");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeGif, setActiveGif] = useState("");
  const {
    buttonRef: noButtonRef,
    buttonStyle: noButtonStyle,
    handleMouseMovement,
    placeholderStyle: noButtonPlaceholderStyle,
    resetRunawayButton,
  } = useRunawayButton({
    repelRadius: 150,
  });

  const dateOptions = useMemo(() => buildDateOptions(language), [language]);

  const [details, setDetails] = useState(defaultDateDetails);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("metaTitle");
  }, [language]);

  function updateLanguage(nextLanguage) {
    setSearchParams(replaceQueryParam(searchParams, "lang", nextLanguage));
  }

  function updateDetail(key, value) {
    setDetails((current) => ({ ...current, [key]: value }));
  }

  function handleNoClick(event) {
    event.preventDefault();
    setActiveGif((currentGif) => pickNextGif(noButtonGifs, currentGif));
    setIsModalOpen(true);
    resetRunawayButton();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!phone) {
      return;
    }

    const selectedDay = dateOptions.days.find((option) => option.key === details.day)?.label || details.day;
    const selectedTime = dateOptions.times.find((option) => option.key === details.time)?.label || details.time;
    const selectedPlace = dateOptions.places.find((option) => option.key === details.place)?.label || details.place;
    const message = t("whatsappMessage", {
      day: selectedDay,
      time: selectedTime,
      place: selectedPlace,
    });
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    setStep("approved");
    window.setTimeout(() => {
      window.location.href = whatsappUrl;
    }, 900);
  }

  return (
    <main className="app-shell" onPointerMove={handleMouseMovement}>
      <div className="background-grid" aria-hidden="true" />
      <section className="survey-panel" aria-labelledby="survey-title">
        <SurveyHeader language={language} onLanguageChange={updateLanguage} t={t} />

        {!phone && <MissingPhoneNotice t={t} />}

        {step === "invite" && (
          <InviteView
            name={name}
            noButtonPlaceholderStyle={noButtonPlaceholderStyle}
            noButtonRef={noButtonRef}
            noButtonStyle={noButtonStyle}
            onAccept={() => setStep("details")}
            onReject={handleNoClick}
            t={t}
          />
        )}

        {step === "details" && (
          <DetailsForm
            dateOptions={dateOptions}
            details={details}
            isPhoneReady={Boolean(phone)}
            onBack={() => setStep("invite")}
            onChange={updateDetail}
            onSubmit={handleSubmit}
            t={t}
          />
        )}

        {step === "approved" && <ApprovedView name={name} t={t} />}
      </section>

      {isModalOpen && <NoModal gifUrl={activeGif} onClose={() => setIsModalOpen(false)} t={t} />}
    </main>
  );
}

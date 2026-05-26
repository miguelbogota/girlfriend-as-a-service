export const supportedLanguages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "it", label: "Italiano" },
  { code: "fr", label: "Français" },
];

const translations = {
  en: {
    metaTitle: "Serious Survey",
    badge: "Official Date Eligibility Survey",
    eyebrow: "Confidential romantic compliance form",
    stamp: "Suspiciously mandatory",
    question: "Would you like to go out with me, {name}?",
    fallbackName: "you",
    yes: "Yes",
    no: "No",
    noTooltip: "Not recommended by the survey committee",
    missingPhoneTitle: "This survey link is incomplete",
    missingPhoneBody:
      "The WhatsApp number is missing. Add ?phone=573001234567 to the URL so the final answer knows where to go.",
    languageLabel: "Language",
    stepLabel: "Step 2 of 2",
    detailsTitle: "Excellent. The board requires details.",
    detailsBody: "Select the official date logistics before the paperwork magically opens WhatsApp.",
    dayLabel: "Day",
    timeLabel: "Time",
    placeLabel: "Place",
    whatsappButton: "File the official answer",
    backButton: "Reconsider the form",
    congratsTitle: "Congratulations, {name}.",
    congratsBody: "Your application has been approved with suspiciously high enthusiasm.",
    redirecting: "Opening WhatsApp...",
    noModalTitle: "Absolutely not.",
    noModalBody: "You cannot do this. The No department has been permanently closed. Try again.",
    noModalClose: "Fine, I will behave",
    gifAlt: "A dramatic refusal meme",
    whatsappMessage:
      "I decided to ignore all the red flags and say yes.\n\nDate package selected:\n- {place}\n- {day}\n- {time}\n\nSee you there, future boyfriend.",
  },
  es: {
    metaTitle: "Encuesta Seria",
    badge: "Encuesta Oficial de Elegibilidad para Cita",
    eyebrow: "Formulario confidencial de cumplimiento romántico",
    stamp: "Sospechosamente obligatoria",
    question: "¿Quieres salir conmigo, {name}?",
    fallbackName: "tú",
    yes: "Sí",
    no: "No",
    noTooltip: "No recomendado por el comité de la encuesta",
    missingPhoneTitle: "Este enlace de encuesta está incompleto",
    missingPhoneBody:
      "Falta el número de WhatsApp. Agrega ?phone=573001234567 a la URL para que la respuesta final sepa a dónde ir.",
    languageLabel: "Idioma",
    stepLabel: "Paso 2 de 2",
    detailsTitle: "Excelente. La junta exige detalles.",
    detailsBody: "Selecciona la logística oficial de la cita antes de que el papeleo abra WhatsApp mágicamente.",
    dayLabel: "Día",
    timeLabel: "Hora",
    placeLabel: "Lugar",
    whatsappButton: "Enviar la respuesta oficial",
    backButton: "Reconsiderar el formulario",
    congratsTitle: "Felicitaciones, {name}.",
    congratsBody: "Tu solicitud fue aprobada con un entusiasmo sospechosamente alto.",
    redirecting: "Abriendo WhatsApp...",
    noModalTitle: "Absolutamente no.",
    noModalBody: "No puedes hacer esto. El departamento del No está cerrado permanentemente. Intenta otra vez.",
    noModalClose: "Está bien, me porto bien",
    gifAlt: "Un meme dramático de rechazo",
    whatsappMessage:
      "Decidí ignorar todas las red flags y decir que sí.\n\nPaquete de cita seleccionado:\n- {place}\n- {day}\n- {time}\n\nNos vemos ahí, futuro novio.",
  },
  it: {
    metaTitle: "Sondaggio Serio",
    badge: "Sondaggio Ufficiale di Idoneità per Appuntamento",
    eyebrow: "Modulo confidenziale di conformità romantica",
    stamp: "Sospettosamente obbligatorio",
    question: "Ti va di uscire con me, {name}?",
    fallbackName: "te",
    yes: "Sì",
    no: "No",
    noTooltip: "Non consigliato dal comitato del sondaggio",
    missingPhoneTitle: "Questo link del sondaggio è incompleto",
    missingPhoneBody:
      "Manca il numero WhatsApp. Aggiungi ?phone=573001234567 all'URL così la risposta finale saprà dove andare.",
    languageLabel: "Lingua",
    stepLabel: "Passo 2 di 2",
    detailsTitle: "Eccellente. Il consiglio richiede dettagli.",
    detailsBody: "Seleziona la logistica ufficiale dell'appuntamento prima che le pratiche aprano magicamente WhatsApp.",
    dayLabel: "Giorno",
    timeLabel: "Ora",
    placeLabel: "Luogo",
    whatsappButton: "Invia la risposta ufficiale",
    backButton: "Riconsidera il modulo",
    congratsTitle: "Congratulazioni, {name}.",
    congratsBody: "La tua candidatura è stata approvata con un entusiasmo sospettosamente alto.",
    redirecting: "Apertura WhatsApp...",
    noModalTitle: "Assolutamente no.",
    noModalBody: "Non puoi farlo. Il reparto No è chiuso permanentemente. Riprova.",
    noModalClose: "Va bene, mi comporto bene",
    gifAlt: "Un meme drammatico di rifiuto",
    whatsappMessage:
      "Ho deciso di ignorare tutte le red flags e dire di sì.\n\nPacchetto appuntamento selezionato:\n- {place}\n- {day}\n- {time}\n\nCi vediamo lì, futuro fidanzato.",
  },
  fr: {
    metaTitle: "Sondage Sérieux",
    badge: "Sondage Officiel d'Éligibilité au Rendez-vous",
    eyebrow: "Formulaire confidentiel de conformité romantique",
    stamp: "Suspicieusement obligatoire",
    question: "Tu veux sortir avec moi, {name} ?",
    fallbackName: "toi",
    yes: "Oui",
    no: "Non",
    noTooltip: "Non recommandé par le comité du sondage",
    missingPhoneTitle: "Ce lien de sondage est incomplet",
    missingPhoneBody:
      "Il manque le numéro WhatsApp. Ajoute ?phone=573001234567 à l'URL pour que la réponse finale sache où aller.",
    languageLabel: "Langue",
    stepLabel: "Étape 2 sur 2",
    detailsTitle: "Excellent. Le conseil exige des détails.",
    detailsBody: "Choisis la logistique officielle du rendez-vous avant que le dossier ouvre WhatsApp comme par magie.",
    dayLabel: "Jour",
    timeLabel: "Heure",
    placeLabel: "Lieu",
    whatsappButton: "Envoyer la réponse officielle",
    backButton: "Reconsidérer le formulaire",
    congratsTitle: "Félicitations, {name}.",
    congratsBody: "Ta candidature a été approuvée avec un enthousiasme étrangement élevé.",
    redirecting: "Ouverture de WhatsApp...",
    noModalTitle: "Absolument pas.",
    noModalBody: "Tu ne peux pas faire ça. Le département Non est fermé définitivement. Réessaie.",
    noModalClose: "D'accord, je me tiens bien",
    gifAlt: "Un meme dramatique de refus",
    whatsappMessage:
      "J’ai décidé d’ignorer tous les red flags et de dire oui.\n\nFormule rendez-vous sélectionnée :\n- {place}\n- {day}\n- {time}\n\nÀ bientôt, futur petit ami.",
  },
};

export function getLanguage(searchParams) {
  const requestedLanguage = searchParams.get("lang")?.toLowerCase();
  return translations[requestedLanguage] ? requestedLanguage : "en";
}

export function translate(language, key, replacements = {}) {
  const dictionary = translations[language] ?? translations.en;
  const template = dictionary[key] ?? translations.en[key] ?? key;

  return Object.entries(replacements).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, value),
    template,
  );
}

export const dateOptionKeys = {
  days: ["dayFriday", "daySaturday", "dayNextWeek"],
  times: ["time5pm", "time6pm", "time7pm", "time8pm", "time9pm"],
  places: ["placeLiveMusic", "placeNapkinFlirting", "placeKaraoke", "placeSurprise"],
};

export const dateOptionTranslations = {
  days: {
    dayFriday: {
      en: "Friday",
      es: "Viernes",
      it: "Venerdì",
      fr: "Vendredi",
    },
    daySaturday: {
      en: "Saturday",
      es: "Sábado",
      it: "Sabato",
      fr: "Samedi",
    },
    dayNextWeek: {
      en: "Next week",
      es: "La próxima semana",
      it: "Settimana prossima",
      fr: "La semaine prochaine",
    },
  },
  times: {
    time5pm: {
      en: "5pm",
      es: "5pm",
      it: "5pm",
      fr: "5pm",
    },
    time6pm: {
      en: "6pm",
      es: "6pm",
      it: "6pm",
      fr: "6pm",
    },
    time7pm: {
      en: "7pm",
      es: "7pm",
      it: "7pm",
      fr: "7pm",
    },
    time8pm: {
      en: "8pm",
      es: "8pm",
      it: "8pm",
      fr: "8pm",
    },
    time9pm: {
      en: "9pm",
      es: "9pm",
      it: "9pm",
      fr: "9pm",
    },
  },
  places: {
    placeLiveMusic: {
      en: "Live music",
      es: "Música en vivo",
      it: "Musica dal vivo",
      fr: "Musique live",
    },
    placeNapkinFlirting: {
      en: "Napkin flirting",
      es: "Coquetear por servilletas",
      it: "Flirt con tovagliolo",
      fr: "Flirter avec des serviettes",
    },
    placeKaraoke: {
      en: "Karaoke",
      es: "Karaoke",
      it: "Karaoke",
      fr: "Karaoké",
    },
    placeSurprise: {
      en: "Surprise me",
      es: "Sorpréndeme",
      it: "Sorprendimi",
      fr: "Surprends-moi",
    },
  },
};

export const defaultDateDetails = {
  day: dateOptionKeys.days[0],
  time: dateOptionKeys.times[2],
  place: dateOptionKeys.places[0],
};

export function buildDateOptions(language) {
  return {
    days: buildOptions(dateOptionKeys.days, dateOptionTranslations.days, language),
    times: buildOptions(dateOptionKeys.times, dateOptionTranslations.times, language),
    places: buildOptions(dateOptionKeys.places, dateOptionTranslations.places, language),
  };
}

function buildOptions(keys, translations, language) {
  return keys.map((key) => ({
    key,
    label: translations[key]?.[language] || translations[key]?.en || key,
  }));
}

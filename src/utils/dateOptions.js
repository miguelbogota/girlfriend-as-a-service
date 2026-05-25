import { translate } from "../i18n.js";

export const dayKeys = ["dayFriday", "daySaturday", "daySunday", "dayNextWeek"];
export const timeKeys = ["timeAfternoon", "timeEvening", "timeNight"];
export const placeKeys = ["placeCoffee", "placeDinner", "placeDrinks", "placeMovie", "placeSurprise"];

export const defaultDateDetails = {
  day: dayKeys[0],
  time: timeKeys[1],
  place: placeKeys[0],
};

export function buildDateOptions(language) {
  return {
    days: buildOptions(dayKeys, language),
    times: buildOptions(timeKeys, language),
    places: buildOptions(placeKeys, language),
  };
}

function buildOptions(keys, language) {
  return keys.map((key) => ({ key, label: translate(language, key) }));
}

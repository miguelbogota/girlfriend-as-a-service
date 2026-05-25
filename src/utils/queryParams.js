export function getInitialSearchParams() {
  return new URLSearchParams(window.location.search);
}

export function getCleanPhone(searchParams) {
  return searchParams.get("phone")?.replace(/\D/g, "") ?? "";
}

export function getRecipientName(searchParams, fallbackName) {
  return searchParams.get("name")?.trim() || fallbackName;
}

export function replaceQueryParam(searchParams, key, value) {
  const nextParams = new URLSearchParams(searchParams);
  nextParams.set(key, value);
  const nextUrl = `${window.location.pathname}?${nextParams.toString()}`;
  window.history.replaceState(null, "", nextUrl);
  return nextParams;
}

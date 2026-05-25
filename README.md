# Serious Survey

A tiny React/Vite date-invite app for Firebase Hosting.

## Local Development

```bash
npm install
npm run dev
```

Open a personalized link like:

```text
http://localhost:5173/?name=Ana&phone=573001234567&lang=en
```

Supported languages are `en`, `es`, `it`, and `fr`. If `lang` is missing or unsupported, the app falls back to English. The WhatsApp number is supplied with the `phone` query parameter in international format, digits only.

## GIFs

Edit the `noButtonGifs` constant in `src/utils/gifs.js` to change the GIFs shown when someone presses No.

## Firebase Hosting

```bash
npm run build
firebase login
firebase use --add
firebase deploy --only hosting
```

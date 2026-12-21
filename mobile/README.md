# Teyro for iPhone

A native app (Expo, React Native). Every screen is native; nothing shows the website.
The plan and what's left before the App Store: [`docs/ios/IOS_APP_PLAN.md`](../docs/ios/IOS_APP_PLAN.md).

## Run it on an iPhone (no Apple membership needed)

1. Install **Expo Go** from the App Store.
2. First time only: in `mobile/`, run `npm install`, then copy `.env.example` to `.env`.
3. Run `npx expo start`.
4. With the phone on the same Wi-Fi, scan the QR code with the Camera app.

If the phone can't connect, run `npx expo start --tunnel` instead.

This talks to the **live** site, so lessons finished here are real.

## Check it

`npx tsc --noEmit`, `npx expo lint`, `npm test`, `npx expo-doctor`

## How it fits together

- `src/app` – screens. `src/components/lesson` – the lesson player.
- `src/components/world` – Tey's living scene (sky, hills, what each answer plants). `src/components/celebrate` – full-screen moments: gates, finish, streak, gift.
- `src/lib/habits.ts` – streak, quests and leagues from the server. `src/lib/league.ts` and `src/lib/afterLesson.ts` hold their tested rules.
- `src/lib/cache.ts` – every answer from the server is kept in on-device storage and shown first on the next open, then refreshed.
- `src/lib/outbox.ts` – lessons finished with no signal, sent when it returns. The server still decides access, XP and Coins.
- `src/lib/code` – all seven coding languages run in one hidden web view, because iOS has no other free way to run them. A second, visible one shows the learner's web page or phone app. Both use the website's own runners, packed by `npm run engine`: run that after changing anything in `frontend/lib/code` (a test fails if you forget). The editor and results are native. The big downloads (Python, TypeScript) come from the internet the first time.
- `@/…` imports are the website's own lesson rules in `frontend/lib`, shared so both grade the same way. Only import files there that don't touch the browser.
- Sounds: `scripts/buy-sounds.mjs` gets real notes, noises and music from ElevenLabs (`sounds-raw.cjs`), `scripts/mix-sounds.mjs` plays Teyro's tunes on them (`sounds.cjs`) into `assets/sounds`, and `scripts/listen-sounds.mjs` builds one page to hear them all.
- `src/lib/pro.ts` – the Pro lock. `src/lib/purchases.ts` – where Apple payments will go.

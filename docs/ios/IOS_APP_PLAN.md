# Teyro iOS app: the plan

Started 2026-12-15. Code: `mobile/`. Decision: fully native (Expo), never a wrapper around the site.

## 1. Built: onboarding and the daily loop

Welcome → topic, name, goal, level, pace, time, promise → a taste of lesson 1 → day 1 streak → gift → email sign-up with a code. One scene (`src/components/world`) stays on screen throughout and every answer is planted in it.
Teyro has no free plan: without Pro the app is one locked screen (`src/app/pro.tsx`), and it opens by itself once the server says Pro is on.
Lessons are Learn → Apply → Reflect. The app has no Deepen step.
Sounds and music on every touch, answer and big moment, with switches for sounds, music and vibration in You. The sounds are Teyro's own scores played on notes and noises recorded with ElevenLabs (`mobile/README.md`), and five music loops made with ElevenLabs Music: welcome, lesson, winning run, duel, rewards.
Five tabs: Learn (the path), Quests, Leagues, Courses (yours, and starting a new one), You.
Sign in with email → home path with real courses → every lesson card and question type → finish, XP, Coins and streak → back on the path.
Kept on the phone: the path, stats, and the next two lessons. Finished lessons are held if there's no signal.
Streak page (calendar, freezes, repair), daily and monthly quests with chests and badges, weekly leagues. After a lesson: quests that moved, then places gained. On the map: streak lost, freeze used, league week over.

Lesson experience (2026-12-17, `mobile/src/components/lesson/run`, rules in `src/lib/lessonRun.ts`): launch, a bar with a flame and an XP pot, sparks, combo moments, part gates, a quit screen, the bar filling, XP broken down, then the next lesson. Every number shown is one the server pays; leaving keeps the place for a day and only ends the run.
Code practice in Python, SQL, JavaScript, TypeScript, HTML & CSS, React Native and C, in lessons and on a free coding page with eight challenges (`src/app/code`). On 2026-12-17 all 2,058 programs in the published coding courses gave the right result in the app's engine, in a desktop browser.

**Before moving on, check on a real iPhone:** the onboarding animations, the keyboard on the name and sign-up steps, staying signed in after closing the app, sounds, haptics, scrolling, video, and running code in all seven languages.
- **Shop (Tey's shop):** power-ups, mystery chests, frames, backdrops, celebrations, XP effects, sets, visit bonus, weekly and seasonal deals. Opens from Coins, the You tab and the streak page. Rules in `mobile/src/lib/shop.ts`. Heart items are hidden while hearts are unlimited.
- **Celebrations:** one stage (`components/celebrate/Stage.tsx`) and one kit (`Glory.tsx`: podium, halo, solid 3D numbers, score rings, Tey's typed bubble). No white cards: prizes and numbers stand in the light. Tey's lines come from the website's own pools through `mobile/src/lib/voice.ts`, never copied.
- **Profile and awards:** You tab (name, @username, level, league, best medals on a shelf), `/awards` (medals per family and level, drawn in `components/prize/Award.tsx`), `/edit-profile` (name, live username check, bio, photo), `/character` (the website's character parts), `/settings`. A won award shows after the lesson, or on the map. Rules in `mobile/src/lib/awards.ts` and `profile.ts`. Server: Sharpshooter now counts first-try answers from `learning_events`, so it can be won (counting starts when it's deployed); the username check refuses reserved names. Helping (`helper`) stays hidden until it has begun, because the app has no community yet.
- **News, help and leaving:** bell on You and Friends with a count, `/notifications` (rules in `lib/notices.ts`: words, art, and website link to app screen), `/help` (four ways to write, conversations, quick answers; `lib/help.ts`), `/delete-account` (Apple requires it; `DELETE /api/profile`, fixed in `backend/src/profile/account-deletion.service.ts`, not deployed). Help and deletion also open from the plan screen, without a plan.
- **Friends and community:** Friends tab (campfire of buddies, squad, duels, feed, communities), `/people`, `/u/[id]`, `/squad`, `/blocked`, `/community/[courseId]` (one community per TOPIC, joined on enrolling), `/post/[id]`, `/compose`, `/duel/[id]`, plus the community welcome after a lesson and the "X is learning too" pill. Needs the server migrations `20261217090000_add_user_blocks` and `20261217120000_topic_communities` deployed with the code.

### Level, proof and friends (2026-12-20, checked in a browser with made-up data, never on an iPhone)

- **Find my level:** in sign-up for courses that have a test, and on lesson 1 of the map. **Jump here** tests out of earlier chapters of any Teyro Original; the skipped lessons stay open, with their XP still to earn.
- **Certificates:** the end of the map, the course-finished moment, the one-time name check, the list, Share and Add to LinkedIn.
- **Share cards:** after a first lesson, round numbers of lessons, a chapter, a course, a streak milestone, a league win and an award. The server draws the picture and pays the Coins.
- **Bring friends (ambassador programme):** seats, link, nudge and cheer, medals for life; the invited friend can join whoever invited them, or type a code in their first week.
- The locked paywall never offers the friends programme (founder rule, 2026-12-14). Someone already in it sees a small link to their friends.
- `NSPhotoLibraryAddUsageDescription` is in `app.json`: without it, "Save Image" in the share sheet crashes the app.
- App Store risk: courses opened by inviting friends are access earned outside Apple's payments. Explain the programme in the review notes before submitting.
- Android, later: React Native's Share ignores pictures there, so share cards will need `expo-sharing`.
- Share sits in the top-right corner of every big moment (founder, 2026-12-21), never in the middle.

### Onboarding for Teyro HQ, and small friend pieces (2026-12-21, browser-checked with made-up data)

- **How did you hear about Teyro?** is an onboarding step after the name, with the website's nine answers; brand tiles use Font Awesome paths (`components/brand`).
- **Every onboarding step goes to Teyro HQ** (`lib/onboardingTrack.ts`): the website's events and step names on `POST /api/onboarding-flow/events`, so the app and the site share one funnel. The account is linked at sign-up through `answers.anonymousId`. The name never leaves the phone.
- **In Python and SQL exercises:** after a failed run, "Ask someone who passed this" opens a question tied to the lesson (the server sends it to people who passed); after passing on your own, "Share with my buddies".
- **Location** on the profile: the website's country list, searchable, or not shown.

## 2. Next: needs the Apple Developer Program ($99 a year)

| Piece | Why |
|---|---|
| Own app build (EAS, works from Windows) | Expo Go can't do Google or Apple sign-in, or push |
| Google sign-in | Many learners have no password today |
| Sign in with Apple | Apple generally requires a privacy-focused option beside Google sign-in |
| Push reminders | Streak and lesson reminders, native tokens on the backend |

## 3. New learners and Pro

- Onboarding steps reported to HQ, and the "how did you find us" question.
- Payments (decided 2026-12-17): the website stays on Stripe; the app charges through Apple, with RevenueCat on top for trials, renewals and refunds. RevenueCat tells our server who has a plan, so it's the same Teyro account either way. The screen is built; `src/lib/purchases.ts` is where Apple's payments plug in. Until then its button says payments open soon.

## 4. The rest of the app

- **Extras:** Home Screen widget.

## 5. App Store

Confirm the app ID (`app.teyro`, permanent once published), screenshots, privacy answers, a review account with Pro, TestFlight, then submit.

### Home rebuilt (2026-12-21, browser-checked with made-up data)

- Clean white map like Duolingo (founder): no road and no scenery; the lessons are deep oval coins with a shine and solid white marks (`PathNodeButton`, `map/NodeIcon`). The next lesson has a ring that fills with the chapter, and a START flag.
- The chapter you're looking at is pinned in a card over the map (`home/UnitCard`); between chapters a quiet line with the next chapter's name. The course's drawing stands halfway down each chapter, never behind Tey.
- Scrolling: lessons roll away over a soft curve at the top and fade into the page (`map/Globe`), one lesson per row so the curve is smooth.
- Top bar: bare marks and numbers; tapping streak, Coins or hearts drops a card (the streak card shows the week, then "See my streak calendar").
- Bottom bar: a round floating bar, drawings only, bigger icons (`TabArt`), your face for You. Tab screens leave `useTabSpace()` room at the end.
- Unlock: the next lesson shows locked, a light flies to it from the lesson just done, the lock shakes and bursts, the colour floods in, then the ring and START.
- Celebrations are one flat colour: no rays, dust or glow behind the hero.

## Launch + waiting screen (2026-12-21)
- Native splash: Tey asleep on brand blue (assets/launch/asleep.png, both phones). LaunchCurtain starts from that same picture: he wakes, breathes in the name, and you go through his mouth into the app (timings in components/launch/wake.ts).
- WaitingScreen replaces the old Tey-on-band overlay while the account is checked (after onboarding or sign-in): sky, clouds, Tey reading (assets/launch/tey-reading.mp4 from Teyro_loading.webm) in a white circle, rotating lines (WAIT_LINES), shown at least 2.2 s.
- Needs a new EAS build to see the native splash.

## Android (2026-12-21)

One app, one set of screens. Android differences are small `Platform` branches in the shared files; the iPhone keeps its old values in every one of them. Never run on an Android phone or emulator yet (this computer has neither): checked by types, lint, tests, reading the Android code of the libraries, and bundling.

### What was iPhone-only, and what Android does now

- **Shadows:** `theme/shadow.ts` gives the iPhone its usual shadow and Android the same one painted as a box shadow. Use it for every new shadow; never `elevation`.
- **Back button:** `lib/back.ts` (`useBack`). A page with its own close button gets the same behaviour from Android's back through `BackButton`, so writing, editing, duels and tests ask before leaving. Lessons ask with the quit sheet; back again means stay. Out of hearts goes back to the path. Results, prizes and streak moments wait for their own button. Sheets slide away. Any tab goes to the map first; only the map leaves the app.
- **Pages** push in from the side, as on the iPhone (`_layout.tsx`).
- **Keyboard:** Android no longer shrinks the page, so every screen with typing (and every sheet) moves up by itself.
- **Edge to edge:** always on in SDK 58. `edgeToEdgeEnabled` is no longer a setting, so it isn't in `app.json`.
- **Splash:** Android only shows a round picture, so sleeping Tey is sized to fit inside it (`assets/launch/asleep.png`); "Teyro" arrives once he wakes.
- **Icon:** adaptive icon and one-colour themed icon in `assets/android`, redrawn with `node scripts/android-art.cjs`.
- **Touch:** crisp Android touch effects in `lib/haptics.ts`. No ripple anywhere: buttons keep Teyro's press.
- **Sounds:** Android can't hold 70 players open, so it keeps 18 and lets the oldest go (`lib/sounds.ts`).
- **Video** is drawn as a texture, or Android would ignore the round corners.
- **Letters:** no extra room above and below (`snug` in `Txt.tsx`), and a code font that exists on Android.
- **Code practice:** the hidden browser recovers if Android takes its memory back, and still can't be sent to another page.
- **Shapes** Android can't slant (the bubble's tail, the light on the lesson bar) are tilted instead.
- **Sharing** pictures uses `expo-sharing` (`lib/shareSheet.android.ts`).
- **Permissions:** background playback and drawing over other apps are blocked, and backups are off so the sign-in never leaves the phone.
- **Words:** "Google Play" instead of "App Store" on the plan page and in "how did you find us" (HQ still counts both as `app-store`).

### Still to do

- **A real Android phone** (ideally one cheap and one recent): splash hand-off, scrolling the map, back in every screen above, typing in every screen and in the invite-code sheet, sounds during a quick run of answers, vibration, code practice, video corners, sharing.
- **Google sign-in:** an Android client for `app.teyro` with the signing key's SHA-1.
- **Payments:** a Play Console account ($25 once), the two plans in Google Play and in RevenueCat, then the steps at the top of `lib/purchases.ts`.
- **Notifications:** `assets/android/notification.png` is ready; it goes into the `expo-notifications` plugin when push is added.
- **Google Play:** listing, screenshots, data safety answers, a test account, and a production build profile (an `.aab`) in `eas.json`.
- `expo-sharing` is new, so both phones need a new build.

### Known limits

- Android shares the picture without the words and the link, and never says whether it was really sent, so opening the share sheet counts for the Coins (the server still allows two a day).
- `expo-audio` asks for background audio on the iPhone and the app doesn't use it. Apple can reject that. Left as it was.

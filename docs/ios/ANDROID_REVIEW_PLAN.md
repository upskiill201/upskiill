# Teyro app: plan from the founder's phone review (2026-12-22)

One shared app, so every change here lands on Android and iPhone. The UI style stays: the founder likes it.

**Rules for all of it**
- Colours from `mobile/src/theme/tokens.ts`; our own drawings only; "Coins", never "gems".
- Everything the app says to a learner is true: no invented numbers, no made-up losses.
- Nothing is called done until it has been tried on the founder's phone.

## Where it stands (2026-12-22)

All seven parts are built and tested in a browser with made-up accounts. None of it has been on a phone yet, and nothing is committed, pushed or deployed. It needs a new build, which waits for the founder's word.

| Part | State | Left over |
|---|---|---|
| 1. Fast | Built | Speed on the phone not measured. Screens growing out of the card you tapped: left out |
| 2. Sounds | Built, 165 files | The founder's ear: `docs/ios/sounds-to-hear.html` |
| 3. Lessons and combo (bar: crazier than Duolingo) | Built | Pot, bank and ride need the server change (`backend/src/course/lesson-pot.util.ts`) deployed. Until then the old combo bonus runs |
| 4. Celebrations | Built | Joining the board, milestone and award screens not seen running |
| 5. Home, bar, cards | Built | No XP card: the top bar has no XP |
| 6. Launch, welcome, onboarding, leaving | Built | Reminders can only be tried on a phone |
| 7. Feed, friends, notifications | Built | New community rule and better suggestions need the server deployed. Saved posts and cleared notifications live on the phone only. Server push needs Firebase and Apple accounts |

## What is really wrong

| Complaint | Cause | Sure? |
|---|---|---|
| Community says "you're in" but you're not | The app expects the new server's answer. Production still runs the old rule (finish 2 lessons), which the app can't read, so it shows the wrong message | Confirmed in code |
| Leagues don't work after a lesson | The page keeps the board it saved before the lesson. It is asked for again once, half a second after the lesson, which can be before the server has added the XP. Opening the tab doesn't ask again; it waits up to 30 seconds | Confirmed gap; needs one check with the founder's account to rule out a second cause |
| No feedback when tapping | Sound and vibration play when the finger lifts, not when it lands. The tab only lights up after the new screen has been worked out | Confirmed in code |
| Tabs take about 2 s | Each tab is built from nothing the first time it is opened, while the map underneath keeps animating | Likely; measure on the phone |
| App feels heavy | About 170 springs, looping animations in 20 files, and hidden screens that keep running. One Android map setting added on 2026-12-21 also costs drawing time and will go | Likely; measure on the phone |
| Shop keeps loading | Data is already saved on the phone, but the first visit always starts empty because nothing fetches it ahead | Confirmed in code |
| Sounds late | Every sound is a full media player that rewinds before it plays | Confirmed in code |
| Pitch doesn't seem to rise | There are only 5 "correct" sounds and they change at 3, 5, 7 and 10 in a row, so answers 1 and 2 are identical, and so are 3 and 4 | Confirmed in code |
| Nothing to lose | The combo bonus is locked in once reached. A wrong answer takes a heart, never the bonus, and the largest combo bonus is 5 XP | Confirmed in code |

## Duolingo's sounds, measured

From the founder's open soundboard. These are fan uploads and the notes come from software, so treat them as close, not exact. We copy the energy, never the sounds: they belong to Duolingo.

| Moment | Duolingo | Teyro today | What we do |
|---|---|---|---|
| Correct | 2 high notes, a wide jump up, 0.12 s apart | 2 to 4 notes squeezed 0.07 s apart, softer shape | Two clear notes with a bigger jump and a hard, bright start |
| Wrong | 2 notes falling, 0.4 s | Low and dull (about a third as bright) | Short falling "bonk" with character |
| 5 in a row | 0.7 s whoosh that peaks at the very end | 1.9 s, peaks early, then fades | Build up, then hit |
| Lesson complete | About 2.3 s, one hit every 0.07 to 0.1 s | About 2 s, fewer hits, slower | Fast run of notes into a big landing |
| Perfect lesson | About 3.3 s, biggest moment last | 1.9 s, biggest moment in the middle | Longer, with the biggest moment last |

Teyro's fanfares also share the same notes, instruments and shape, which is why they all sound like one sound.

---

## Part 1. Fast, and nothing broken

1. **Instant answer to every touch.** Sound, vibration and the press happen as the finger lands, on every button, card, tab and icon. The tab lights up before its screen is ready.
2. **Tabs ready before they're tapped.** Built quietly after the map is up. Hidden tabs stop animating.
3. **More kept on the phone.** Shop, leagues, friends, quests, notifications and the next lessons are fetched ahead. A screen shows the last known version at once and refreshes quietly. Spinners only on a first launch with nothing saved.
4. **Less bounce.** Three levels: *calm* (menus, lists, cards, onboarding), *lively* (taps, answers), *wild* (combos, wins). Other motion takes over: slides, wipes, fills, counters, colour.
5. **Screen transitions.** One smooth slide for pages, a rise for sheets and lessons, the reverse on back, and cards that grow into their page where it fits.
6. **Leagues.** Asked for again whenever the tab opens and until a finished lesson's XP shows. The learner's own XP moves at once.
7. **Community, first step.** The app reads both the old and the new server answer, so it always tells the truth. The full fix is in part 7.

*Done when, on the founder's phone:* a touch is answered in under 0.1 s, a tab shows in under 0.3 s, the map scrolls without stutter, and the shop opens with its shelves already there.

## Part 2. New sound engine, new sounds

1. **Engine:** `react-native-audio-api`. Sounds wait in memory and start with the touch, any sound can change pitch, and music can be built in layers.
2. **Every right answer rings one step higher**, from 1 to 12 in a row, then stays at the top with extra sparkle. A miss drops it back to the start, and you hear the fall.
3. **A family for each place, not one sound everywhere:** touches, Learn, Apply, Reflect, combos, stakes, celebrations, friends, notifications. Apply opens like a game round starting. Reflect opens warm and curious.
4. **Several versions of common sounds**, so none repeats twice in a row.
5. **Louder personality:** plucky, punchy, bright, funny. Not calm.
6. **The founder picks.** A page with 2 or 3 versions of each main sound next to today's one. Nothing goes in without a yes. I can measure sound but not hear it, so this step matters.

## Part 3. The lesson: the heart

1. **Combo.** A meter that reacts to every answer. 2 Warming up, 3 Heating up, 5 On fire, 7 Blazing, 10 Unstoppable, 15 Legendary. Each one changes the colours, background, answer effects and music, and lands with its own moment.
2. **Real stakes: the pot.** Each right answer in a row adds more bonus XP than the one before. A miss cracks the pot and part of it spills out. At 5 and 10 in a row: **Bank it** or **Let it ride**. XP only, never Coins or money. The server has to pay what the pot shows, so this needs a server change.
3. **Music that follows you.** Starts light. Drums, bass and lead join as the combo climbs, tense when the pot is big, and it drops out on a miss.
4. **Answers that play.** Tap a word and it leaps out of the bank, spins along a curve and snaps into the gap while the sentence makes room. Tap it again and it pops out and hops home. Same for building, matching and ordering.
5. **New answer reactions.** Right: a quick squash, a burst from the tile, the pitch step. Wrong: a sharp shake, a crack, the pot spilling. The current bounce goes.
6. **No two lessons the same.** Each lesson draws a mood (colours, effects, music) and one surprise that fits it: a double-pot question, a speed round, a comeback chance after a miss, a last question for everything. Never the same surprise twice running.
7. **Motivation that knows what happened:** first time right, fixed a mistake, beat your best run, one from perfect.
8. **Phase changes** feel like entering the next level.
9. **Starting a course.** A real opening: the topic's own scene, what you'll be able to do, a countdown and its own music.

## Part 4. Celebrations and the streak

1. Each has its own music, build-up and picture: lesson complete, perfect, streak extended, joined the board, moved up, promoted, quest, chest, award, course finished.
2. Every one follows a shape: a second of tension, one huge hit, then the reward counting up with a tick for each step.
3. **Joining the board:** the board drops in, your row slams into place, the others make room.
4. **Streak extended:** the flame catches, the number rolls over, the week fills.
5. A big day feels bigger than a normal one, so not everything shouts equally.

## Part 5. Home, bottom bar and stat cards

1. **One obvious next step.** The next lesson becomes a large, glowing stop with its name, minutes and pot, and a big Start that never leaves the screen. One tap starts it, with no card in between.
2. **A map with life:** each chapter has its own colour, ground and scenery. No heavy scenes behind the lessons.
3. **Chapter headers that scroll and stick.** Each is a proper card in the map: name, progress, chest. It reaches the top and sticks, and the next one pushes it away.
4. **Bottom bar.** Same shape. Its own colour for each tab, icons that act when chosen (the trophy glints, the chest opens a crack), a light that slides between them, and badges with numbers: chests to open, friend requests, places lost in the league, new notifications.
5. **Stat cards open in a blink.** Streak: warm orange with the week and flame. Coins: gold. Hearts: red. XP: blue. White only where text needs it.
6. **Topic icons, not course covers**, everywhere: home, the topic picker, onboarding, courses, friends. Our own drawing for each topic.
7. **No lesson counts until you've started the course.**

## Part 6. Launch, welcome, onboarding, leaving

1. **Launch.** No Tey. The Teyro mark bursts out of the blue, breaks into the things you can learn, and the app opens through it, with one signature sound. Under 1.5 seconds, because it plays every day. Android's very first frame has to be a still picture: the plain mark, so the hand-off can't be seen.
2. **Welcome screen.** Silent until the first tap. A moving scene that shows the app itself: a question answered, the combo climbing, XP flying. One line saying what you get, one big button, a small sign-in link.
3. **Tey comes alive.** There is only still art today. Tey is redrawn in layers so it can blink, wave, look at what you tap and react. The founder approves the drawing first.
4. **Onboarding order:**

| # | Screen | Kind |
|---|---|---|
| 1 | "Hi, I'm Tey! What are we learning?" | Question |
| 2 | Name | Question |
| 3 | A league race: your name climbs past others | Shows something |
| 4 | Why are you learning this? | Question, one already picked |
| 5 | How much do you know? | Question, one already picked |
| 6 | Friends learning together: a shared streak, a cheer | Shows something |
| 7 | Minutes a day, and when | Question, picked |
| 8 | What you'll be able to do, built from your answers | Shows something |
| 9 | Your plan, then the first lesson | **The aha moment** |
| 10 | Streak, gift | Reward |
| 11 | How did you find us? | Question, nothing picked |
| 12 | Save it | Account |

   Tey reacts to each answer and uses the learner's name. "How did you find us" moves to the end, and is the one question with nothing picked: a picked answer would make HQ's numbers wrong. The scenes in 3 and 6 are clearly examples, not claims about real people.
5. **Hard to leave, honestly.**
   - Back during onboarding goes one step back. On its first screen, Tey asks you to stay and shows what's waiting.
   - Back during a lesson: the pot shakes, Tey pleads, and you see exactly what you'd lose.
   - Back on the map when today's lesson isn't done: "Your 6-day streak ends tonight."
   - Home button or swiping away: no app can stop this on Android or iPhone. We save the exact spot and send a reminder a few minutes later: "Your 12 XP pot is still burning."
   - Always one tap to leave, and everything it says is true. Trapping people brings one-star reviews and deletes.

## Part 7. Community, feed, friends, notifications

1. **Community, full fix.** Put the new rule live: start a course and you're in. It's built, but it changes the production database, so it needs its own pull request, a test on staging and the founder's yes.
2. **A real feed.** Posts and discussions from your communities, with friends' wins and questions between them. Pictures, likes, comments, answers, save, and a box to post at the top. Newest and most relevant first, and it opens instantly.
3. **Adding a friend is instant.** The button changes, sounds and celebrates at the tap. If the connection fails it says so and goes back.
4. **Better suggestions.** Today it weighs same course, similar progress, how recently active and a photo. Add friends of friends, people from your community who answered you, similar times of day, and stop showing people you passed over.
5. **Notifications page.** Grouped by today and earlier, with faces and pictures, colours by kind, and an action on each one: cheer back, accept, race. Swipe to clear, and a warm empty page.
6. **Notification sounds:** one for each kind.
7. **Real push notifications** on both phones. Reminders made by the phone itself come first. Messages from the server need Firebase for Android and the Apple account for iPhone.

---

## How we work

1. **One new build first, holding every new native piece:** sound engine, notifications and over-the-air updates. After that most changes reach the phone in minutes without using the EAS quota. Another build is only needed for a new native piece.
2. Parts go in order, and the founder tests each one before the next is called done.
3. The founder chooses before I build them in: sounds, Tey's drawing, the home design, the bottom bar.
4. After every part: types, lint, tests, and both phones' bundles.

## Every comment, and where it's handled

| Comment | Part |
|---|---|
| Boring launch, no Tey, animated and thrilling | 6.1 |
| App slow; save on the phone; shop loading | 1.1 to 1.3 |
| Leagues don't work | 1.6 |
| Lessons boring; more combo, crazier animation, motivation | 3.1, 3.6, 3.7 |
| Pitch rises with each right answer | 2.2 |
| Correct sound not good; answer bounce not good | 2.5, 3.5 |
| Words fly into the sentence and pop back out | 3.4 |
| Apply and Reflect sound the same | 2.3, 3.8 |
| No two lessons alike | 2.4, 3.6 |
| Something to lose; stakes and sound rise | 3.2, 3.3 |
| Web app's rising music, but good | 3.3 |
| Sounds with Duolingo's energy | Part 2 |
| Celebrations, joining the board and streak are flat | Part 4 |
| Community broken | 1.7, 7.1 |
| Feed of community happenings | 7.2 |
| Instant feedback; sound in time with the tap | 1.1, 2.1 |
| Too much bounce, onboarding too | 1.4 |
| Better transitions and back | 1.5 |
| Tabs take 2 s | 1.2 |
| Streak and stat cards: faster, coloured | 5.5 |
| No lesson counts before enrolling | 5.7 |
| No course covers; our own icons | 5.6 |
| Starting a course | 3.9 |
| Notifications: look, use, sound | 7.5 to 7.7 |
| Friends: suggestions, instant add, sound | 7.3, 7.4 |
| Home plain; next lesson must pull you in | 5.1, 5.2 |
| Chapter dividers scroll and stick | 5.3 |
| Bottom bar: same shape, playful, badges | 5.4 |
| Welcome: does it need sound; better look; Tey not static | 6.2, 6.3 |
| "Hi, I'm Tey! What are we learning?" | 6.4 |
| Preselected answers, easy to continue, aha moment | 6.4 |
| Screens that show, not ask | 6.4 |
| Hard to leave | 6.5 |

## Needs the founder

1. Yes to a new build with the new native pieces.
2. Yes, later, to the production community change.
3. Bank it or let it ride: in, or the simpler version where a miss always spills part of the pot?
4. Is there a second problem with leagues? The message ended at "even after starting a l".

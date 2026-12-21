/**
 * Teyro's sounds, loaded once and kept ready. Respects the silent switch and
 * the learner's own settings. They're made, and balanced against
 * each other, by scripts/mix-sounds.mjs.
 */
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { getComboTier } from '@/lib/lesson/comboTier';
import award from '~assets/sounds/award.m4a';
import back from '~assets/sounds/back.wav';
import buy from '~assets/sounds/buy.wav';
import charge from '~assets/sounds/charge.m4a';
import cheer from '~assets/sounds/cheer.wav';
import chestOpen from '~assets/sounds/chestOpen.m4a';
import chestTap1 from '~assets/sounds/chestTap1.wav';
import chestTap2 from '~assets/sounds/chestTap2.wav';
import coins from '~assets/sounds/coins.wav';
import combo from '~assets/sounds/combo.m4a';
import comboBig from '~assets/sounds/comboBig.m4a';
import complete from '~assets/sounds/complete.m4a';
import correct1 from '~assets/sounds/correct1.wav';
import correct2 from '~assets/sounds/correct2.wav';
import correct3 from '~assets/sounds/correct3.wav';
import correct4 from '~assets/sounds/correct4.wav';
import correct5 from '~assets/sounds/correct5.wav';
import count from '~assets/sounds/count.wav';
import course from '~assets/sounds/course.m4a';
import duelLose from '~assets/sounds/duelLose.m4a';
import duelStart from '~assets/sounds/duelStart.m4a';
import duelTie from '~assets/sounds/duelTie.m4a';
import duelWin from '~assets/sounds/duelWin.m4a';
import error from '~assets/sounds/error.wav';
import fill from '~assets/sounds/fill.m4a';
import fixMistakes from '~assets/sounds/fixMistakes.wav';
import fizzle from '~assets/sounds/fizzle.wav';
import fly from '~assets/sounds/fly.wav';
import friend from '~assets/sounds/friend.m4a';
import gate from '~assets/sounds/gate.m4a';
import heartLost from '~assets/sounds/heartLost.wav';
import hint from '~assets/sounds/hint.wav';
import ignite from '~assets/sounds/ignite.wav';
import land from '~assets/sounds/land.wav';
import like from '~assets/sounds/like.wav';
import locked from '~assets/sounds/locked.wav';
import match from '~assets/sounds/match.wav';
import next from '~assets/sounds/next.wav';
import noHearts from '~assets/sounds/noHearts.m4a';
import nudge from '~assets/sounds/nudge.wav';
import perfect from '~assets/sounds/perfect.m4a';
import plant from '~assets/sounds/plant.wav';
import prize from '~assets/sounds/prize.wav';
import pro from '~assets/sounds/pro.m4a';
import promise from '~assets/sounds/promise.m4a';
import promoted from '~assets/sounds/promoted.m4a';
import quest from '~assets/sounds/quest.m4a';
import rankUp from '~assets/sounds/rankUp.m4a';
import saved from '~assets/sounds/saved.wav';
import select from '~assets/sounds/select.wav';
import sent from '~assets/sounds/sent.wav';
import sheetClose from '~assets/sounds/sheetClose.wav';
import sheetOpen from '~assets/sounds/sheetOpen.wav';
import skip from '~assets/sounds/skip.wav';
import start from '~assets/sounds/start.m4a';
import stat from '~assets/sounds/stat.wav';
import stay from '~assets/sounds/stay.wav';
import step1 from '~assets/sounds/step1.wav';
import step2 from '~assets/sounds/step2.wav';
import step3 from '~assets/sounds/step3.wav';
import step4 from '~assets/sounds/step4.wav';
import step5 from '~assets/sounds/step5.wav';
import step6 from '~assets/sounds/step6.wav';
import step7 from '~assets/sounds/step7.wav';
import step8 from '~assets/sounds/step8.wav';
import streak from '~assets/sounds/streak.m4a';
import streakLost from '~assets/sounds/streakLost.m4a';
import streakSaved from '~assets/sounds/streakSaved.m4a';
import tab from '~assets/sounds/tab.wav';
import tap from '~assets/sounds/tap.wav';
import tile from '~assets/sounds/tile.wav';
import toggleOff from '~assets/sounds/toggleOff.wav';
import toggleOn from '~assets/sounds/toggleOn.wav';
import weekDone from '~assets/sounds/weekDone.m4a';
import wrong from '~assets/sounds/wrong.wav';
import { duck } from './music';
import { isOn } from './settings';

const FILES = {
  award, back, buy, charge, cheer, chestOpen, chestTap1, chestTap2, coins, combo, comboBig, complete, correct1, correct2, correct3, correct4, correct5, count, course, duelLose, duelStart,
  duelTie, duelWin, error, fill, fixMistakes, fizzle, fly, friend, gate, heartLost, hint, ignite, land, like, locked, match, next, noHearts, nudge, perfect, plant, prize, pro, promise, promoted, quest, rankUp, saved,
  select, sent, sheetClose, sheetOpen, skip, start, stat, stay, step1, step2, step3, step4, step5, step6, step7, step8, streak, streakLost, streakSaved, tab, tap, tile, toggleOff, toggleOn, weekDone, wrong,
};
export type Sound = keyof typeof FILES;

/** The music bows under these, for this long. */
const BIG: Partial<Record<Sound, number>> = {
  gate: 1500, fill: 1400, complete: 3000, perfect: 3500, streak: 2400, streakSaved: 2000, streakLost: 2200, chestOpen: 2600, promise: 2000, pro: 3200, course: 2200, combo: 1300, comboBig: 1600,
  award: 2600, promoted: 3200, rankUp: 1500, quest: 1500, friend: 1600, duelStart: 1800, duelWin: 2600, duelLose: 2000, duelTie: 1600, weekDone: 1500, noHearts: 1800,
};

const players = new Map<Sound, AudioPlayer>();
let lastAt = 0;

/** Called when the app opens, so the first tap already has its sound. */
export function loadSounds(): void {
  if (players.size > 0) return;
  // Sounds sit on top of the learner's own music instead of stopping it.
  void setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => undefined);
  const all = Object.keys(FILES) as Sound[];
  for (const name of all) if (!BIG[name]) ready(name);
  // The fanfares can wait until the first screen has had its moment.
  setTimeout(() => all.forEach(ready), 2500);
}

function ready(name: Sound): AudioPlayer {
  let p = players.get(name);
  if (!p) {
    p = createAudioPlayer(FILES[name]);
    players.set(name, p);
  }
  return p;
}

export function play(name: Sound): void {
  lastAt = Date.now();
  if (!isOn('sounds')) return;
  const under = BIG[name];
  if (under) duck(under);
  try {
    const p = ready(name);
    void p.seekTo(0).catch(() => undefined);
    p.play();
  } catch {
    // A sound that can't play never gets in the way of a lesson.
  }
}

export function hush(name: Sound): void {
  try {
    players.get(name)?.pause();
  } catch {
    // Already quiet.
  }
}

/** The plain sound of a touch, unless what it did has just made its own. */
export function playTap(name: Sound = 'tap'): void {
  if (Date.now() - lastAt > 40) play(name);
}

/** Each right answer in a row rings higher. */
export const playCorrect = (run: number) => play(`correct${getComboTier(run)}`);
/** Each step through the lesson plays the next note of one rising tune. */
export const playStep = (note: number) => play(`step${Math.max(1, Math.min(8, note)) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`);

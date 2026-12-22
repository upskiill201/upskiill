/**
 * What Tey says on the big moments: the website's own pools, so he is the same
 * character in both places. The app draws its own pictures, so emoji come out.
 */
import { pickLeaderboardMessage, pickLeagueResultMessage, type LeagueResultOutcome } from '@/lib/leaderboard/teyMessages';
import type { Climb } from '@/lib/leaderboard/leagueClimb';
import { streakMoment } from '@/lib/lesson/moments';
import { pickAchievementVoice } from '@/lib/tey/achievementVoice';
import { pickChestRevealLine, pickChestTapHint } from '@/lib/tey/chestVoice';
import { pickMomentLine, pickPhaseUnlockLine, pickStreakLine, pickStreakMilestoneLine } from '@/lib/tey/lessonVoice';
import { pickQuestSpeech } from '@/lib/tey/questVoice';
import { pickCollectionCompleteLine, pickPurchaseLine } from '@/lib/tey/shopEngineVoice';
import { pickStreakSpeech } from '@/lib/tey/streakVoice';
import type { Depth } from './lessonRun';
import type { DuelEnd } from './network';

export const plain = (line: string) =>
  line
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')
    .replace(/\s+[—–]\s+/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

/** A run of right answers worth shouting about, as on the website. */
const FIRE_RUN = 5;

export type FinishKind = 'practice' | 'perfect' | 'onFire' | 'standard';
export const finishKind = (o: { isReview: boolean; perfect: boolean; run: number }): FinishKind => (o.isReview ? 'practice' : o.perfect ? 'perfect' : o.run >= FIRE_RUN ? 'onFire' : 'standard');

/** While he's showing off in the middle of a lesson: by how many in a row. */
const STORM: Record<5 | 7 | 10 | 15, string[]> = {
  5: ['Careful. The floor was new.', "Five? Okay. Now I'm awake.", 'Is it hot in here, or is it you?', 'I felt that one in my wires.'],
  7: ['I meant to do that.', 'Totally fine. I love lightning.', "Tingly. Don't stop.", 'My antenna can hear colours now.'],
  10: ["Ten? Who's helping you?", 'Look at these arms. You did this.', "I'd say don't get cocky. But look at us.", 'Even I would have missed one by now.'],
  15: ['Bow. Or answer the next one.', "Fifteen. I'm not jealous. I'm king.", "You're making the rest of us look bad.", "They'll write songs about this lesson."],
};
export const stormLine = (rung: 5 | 7 | 10 | 15) => pick(STORM[rung]);

export const say = {
  lesson: (kind: FinishKind, run: number) => plain(pickMomentLine(kind, { daysAway: 0, today: 1, run, streak: 0, perfect: kind === 'perfect', fast: false, isReview: kind === 'practice' })),
  phase: (to: 'apply' | 'reflect', perfectRun?: number) => plain(pickPhaseUnlockLine(to, { perfectRun })),
  quit: (depth: Depth, o: { pot: boolean; run: number }) => {
    if (o.run >= 3) return pick([`${o.run} in a row and you want to leave? Now? Wow.`, "You built that fire. And you're just going to walk away from it."]);
    const lines: Record<Depth, string[]> = {
      start: ["We only just sat down. No, no. It's fine.", "I've read ahead. Trust me, you want to see this."],
      middle: ["Halfway. Sure. That's a normal place to stop.", o.pot ? "That pot is filling up nicely. It opens at the end." : "And here I was, thinking we were having fun."],
      late: ["The hard part's behind you, and you pick now?", "I'd already told everyone you'd finish."],
      last: ['I can see the finish from here. Can you?', "Stopping now? My heart can't take it."],
    };
    return pick(lines[depth]);
  },
  testStart: (jump: boolean) => pick(jump ? ['Think you know all that? Show me!', "I'll hold the door. You bring the answers."] : ["Skip what you don't know. Guessing only sends you too far ahead.", "No marks, no pressure. I'm only looking for where the fun starts."]),
  testDone: (how: 'jumped' | 'missed' | 'placed' | 'beginning') =>
    pick(
      {
        jumped: ['Fine. You knew all that. Show-off.', 'I had a feeling. The door is wide open.'],
        missed: ["So now we know what to learn next. I won't tell anyone.", 'The door stays right here. So do I.'],
        placed: ["Found it! That's your level.", 'This is where it gets good for you.'],
        beginning: ["Good. We'll build it properly, from the ground up.", 'Best seat in the house: the beginning.'],
      }[how],
    ),
  chapter: () => pick(["A whole chapter. I'm not impressed. Okay, I am.", 'Look back at that road. You walked all of it.', "That's one less thing you can't do."]),
  course: () => pick(["Every. Single. Lesson. I'm not crying, you are.", 'You started this, and you finished it. Most people never do.']),
  onward: (today: number) => pick(today >= 3 ? ['You are on a roll. I dare you.', "I've run out of fingers to count on. One more?"] : today === 2 ? ['Two down. You know what three is called?', "You're warmed up now. It'd be a shame to waste it."] : ["While it's fresh: the next one builds on this.", "I've already opened the next one. No pressure. Some pressure."]),
  streak: (days: number) => plain(streakMoment(days, null).milestone ? pickStreakMilestoneLine(days, false) : pickStreakLine(days)),
  streakSaved: (days: number) => plain(pickStreakSpeech('SAVED', { days })),
  streakLost: () => plain(pickStreakSpeech('LOST', { days: 0 })),
  level: (level: number) => pick([`Level ${level}. I'd clap, but these are new glasses.`, `${level} already? I was still getting used to ${level - 1}.`, "Up here the view is mostly me. You're welcome.", "Don't look down. Actually do. Look how far that is."]),
  friends: (name: string) => pick([`You and ${name}. I give it a week before you're both better than me.`, `Finally, someone else to watch you. Hi, ${name}.`, `I'm not jealous. ${name} seems nice. I'm fine.`]),
  chestShut: () => plain(pickChestTapHint()),
  chestOpen: (rarity = 'common') => plain(pickChestRevealLine(rarity.toLowerCase())),
  bought: (rarity: string) => plain(pickPurchaseLine(rarity)),
  setDone: () => plain(pickCollectionCompleteLine()),
  quests: (allDone: boolean) => plain(pickQuestSpeech(allDone)),
  award: (tier: number, maxTier: number) => plain(pickAchievementVoice(tier, maxTier).speech),
  badge: () => plain(pickAchievementVoice(1, 1).speech),
  week: (outcome: LeagueResultOutcome, rank: number | null) => plain(pickLeagueResultMessage(outcome, { rank })),
  duel: (end: DuelEnd, name: string) => {
    const lines = {
      won: [`${name} will want a rematch. Say yes. Win again.`, 'Quick brain, steady hands. I was never worried. Mostly.', `That one's yours! Be kind to ${name}. For about a minute.`],
      lost: [`${name} got this one. You got the practice. Rematch?`, 'I had to look away. One lesson, then we try again.', "Losing to a friend still counts as learning. I checked."],
      tied: ['Same score. Suspicious. Very suspicious.', `You and ${name} think alike. One of you blink!`],
      waiting: [`Your score is locked in. Now ${name} has to beat it!`, `Done! I'll go and stare at ${name} until they play.`],
      over: ['The clock got this one. Start another when you are both around.'],
    }[end];
    return lines[Math.floor(Math.random() * lines.length)];
  },
  room: (name: string) => {
    const lines = [`These are the ${name} people. They've been waiting to meet you!`, 'Stuck at midnight? Somebody in here already fixed it.', 'Go on, say hello. I told them all about you.'];
    return lines[Math.floor(Math.random() * lines.length)];
  },
  climb: (c: Climb) => {
    const up = c.fromRank === null ? 0 : c.fromRank - c.toRank;
    const event = c.kind === 'joined' ? 'JOINED' : c.toRank === 1 ? 'REACHED_FIRST' : c.kind === 'zone' ? 'ENTERED_PROMOTION_ZONE' : up >= 3 || !c.passed.length ? 'BIG_JUMP_UP' : 'PASSED_RIVAL';
    return plain(pickLeaderboardMessage(event, { deltaPositions: up, myRank: c.toRank, rivalName: c.passed[0]?.split(' ')[0] }));
  },
};

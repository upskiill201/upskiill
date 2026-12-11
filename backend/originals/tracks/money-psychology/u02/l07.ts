import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 7 — survival: staying in the game is the strategy. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Stay in the Game`,
  summary: `Nora lived through five market crashes. She never made a brilliant trade. She just never got knocked out. That turned out to be everything.`,
  minutes: 12,
  outcomes: [
    `Explain why survival is the most important money strategy`,
    `See how staying in the game lets time do the work`,
    `Choose being unbreakable over chasing the highest return`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Five crashes in a notebook`,
      beats: [
        { speaker: `narrator`, text: `Maya finds a page in Nora's notebook with five dates and five lines.` },
        { speaker: `narrator`, text: `"1987. Market fell by a fifth in one day. Didn't sell. No debt, so nobody could make me."` },
        { speaker: `narrator`, text: `"2001. Shares down for three years. Kept buying a little every month. Still had my cash jar."` },
        { speaker: `narrator`, text: `"2008. Everyone's scared. Victor's in trouble. I'm fine. No loans, a year of costs in the bank, and nothing I need to sell."` },
        { speaker: `narrator`, text: `"2020. World shut. Shares fell a third in a month. Back up by the end of the year."` },
        { speaker: `narrator`, text: `At the bottom: "I never once tried to win big. I only ever tried not to get knocked out."` },
      ],
      choice: {
        prompt: `What let Nora keep going through every crash?`,
        options: [
          { text: `She knew when each crash was coming`, outcome: `She didn't. Her notes show she was as surprised as anyone.` },
          { text: `No debt and cash in the bank, so she never had to sell`, outcome: `That's it. She was unbreakable, so time could keep working for her.`, best: true },
          { text: `She sold before each crash and bought back after`, outcome: `She did the opposite: she held, and kept buying little bits.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Unbreakable beats brilliant`,
      html:
        `<p>If there's one word for how Nora got rich, it's <strong>survival</strong>. Not the best returns. Not the smartest trades. She just never got wiped out, never had to sell at the bottom, never had to give up.</p>` +
        `<p>Growth needs time, and time only works if you're still in the game. A brilliant investor who gets knocked out once loses all the years that would have come after. An ordinary investor who keeps going gets every one of them.</p>` +
        `<p>Nora's goal wasn't to be the best. It was to be <strong>unbreakable</strong>. Being unbreakable is what let her be patient. And patience is what made her rich.</p>`,
    },
  ],
  apply: {
    scenario: `Five crashes, one survivor.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What one word best explains how Nora got rich?`,
        options: [
          { text: `Brilliance`, why: `She never claimed to be brilliant.` },
          { text: `Timing`, why: `She was surprised by every crash.` },
          { text: `Survival` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order Nora's five crashes.`,
        lines: [`1987: a fifth gone in one day`, `2001: three years of falling shares`, `2008: everyone's scared`, `2020: the world shuts down`],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's bottom line.`,
        template: `I never tried to win [[1]]. I only tried not to get knocked [[2]].`,
        blanks: [[`big`], [`out`]],
        distractors: [`fast`, `down`],
      },
      {
        kind: `sortGroups`,
        prompt: `Makes you unbreakable, or breakable?`,
        groups: [`Unbreakable`, `Breakable`],
        items: [
          { text: `No high-interest debt`, group: 0 },
          { text: `A year of costs in cash`, group: 0 },
          { text: `Borrowing to invest`, group: 1 },
          { text: `Needing to sell shares to pay rent`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does survival matter so much for growth?`,
        options: [
          { text: `Growth needs time, and time only works if you're still in the game` },
          { text: `Surviving gives you a bonus return`, why: `It gives you something better: all the years that come after.` },
          { text: `It doesn't; returns matter most`, why: `A great return doesn't help if you're knocked out.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Sam's plan. Which line makes him breakable?`,
        lines: [`I'll invest every month.`, `I'll borrow $10,000 to invest more now.`, `I'll hold for 20 years.`],
        bug: 1,
        fix: `I'll only invest money I won't need.`,
        explanation: `Borrowed money can force you out at the worst possible moment.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many crashes are on Nora's notebook page? (a number)`,
        answers: [`5`, `five`],
        placeholder: `Number`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each investor to what happens to their later years.`,
        pairs: [
          [`Brilliant but knocked out once`, `Loses all the years after`],
          [`Ordinary but never knocked out`, `Gets every year after`],
          [`Forced to sell at the bottom`, `Locks in the loss`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What was Nora's goal?`,
        options: [
          { text: `To beat the market every year`, why: `She never tried.` },
          { text: `To be unbreakable` },
          { text: `To retire early`, why: `She worked into her seventies and liked it.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's motto.`,
        tiles: [`Unbreakable`, `beats`, `brilliant`],
        distractors: [`lucky`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write the one thing that could force you to sell or quit at the worst moment (debt, no cash, a job loss). What's one step to make it less likely?`,
    starters: [`What could knock me out:...`, `One step to protect against it:...`],
  },
  deepen: {
    title: `The quiet power of not dying`,
    summary: `Many of the world's best-known long-term investors weren't the best at any single thing. They simply lasted longer than almost anyone else, through crashes, wars and recessions, without ever being forced out. Their records look like genius. Underneath, they're mostly endurance.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 5 (survival as the cornerstone; "financially unbreakable" over big returns; compounding only works if you stay in the game). Nora's crash notes are Teyro's.`,
};

export default lesson;

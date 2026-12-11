import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 5 (Checkpoint) — the fee, hidden prices, paying gladly, dodges. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: The Ticket`,
  summary: `The ticket, Theo's 190 nos, Ruth and Gary, and the dodges. Check you can pay the fee without flinching.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Treat drops as a fee in any situation`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Drops are a fee, not a fine. Every good thing has a price. Pay it gladly. Anything with no price is hiding it.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 8 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Maya's fund drops 25%. Which thought fits this chapter?`,
        options: [
          { text: `"I'm being punished."`, why: `That's fine thinking.` },
          { text: `"Sell before it gets worse."`, why: `That's dodging.` },
          { text: `"This is the ticket for long-term returns."` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the person to the lesson.`,
        pairs: [
          [`Ruth`, `Paid the fee, kept investing`],
          [`Gary`, `Dodged, bought back higher`],
          [`Theo`, `190 nos, the price of the commission`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The reframe.`,
        template: `A [[1]], not a [[2]].`,
        blanks: [[`fee`], [`fine`]],
        distractors: [`gift`, `loan`],
      },
      {
        kind: `sortGroups`,
        prompt: `Fee or fine thinking?`,
        groups: [`Fee`, `Fine`],
        items: [
          { text: `"Drops come with the returns."`, group: 0 },
          { text: `"I did something wrong."`, group: 1 },
          { text: `"I'll stay for the ride."`, group: 0 },
          { text: `"Investing is a trap."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's usually behind "high returns, never goes down"?`,
        options: [
          { text: `A hidden price, or a scam` },
          { text: `A genius manager`, why: `Very rarely, if ever.` },
          { text: `Government backing`, why: `Not for high returns.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `By what percent did Gary's fund drop before he sold? (a number)`,
        answers: [`40`, `40%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's summary. Which line is wrong?`,
        lines: [`Drops are the price of returns.`, `Smart people avoid the fee by timing it.`, `Hidden prices are still prices.`],
        bug: 1,
        fix: `Even smart people rarely time it; paying the fee is the reliable way.`,
        explanation: `Timing usually backfires.`,
      },
      {
        kind: `mcq`,
        prompt: `Theo got 190 rejections in a week. What were they?`,
        options: [
          { text: `Proof he's bad at sales`, why: `He landed two big clients.` },
          { text: `The hidden price of the commission` },
          { text: `A reason to quit`, why: `Not if the commission is worth it.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the rule.`,
        tiles: [`Pay`, `the`, `fee`, `gladly`],
        distractors: [`fine`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Ruth's crash.`,
        lines: [`Fund drops 40%`, `She writes "this is the ticket"`, `She keeps investing monthly`, `She ends up with far more`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `"Not a fine. A ticket."`, group: 0 },
          { text: `Borrowing to dodge the wait`, group: 1 },
          { text: `Staying through five crashes`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one sentence you'll say to yourself the next time your investments drop.`,
    starters: [`Next time it drops, I'll tell myself...`],
  },
  notes: `Checkpoint for Chapter 8, lessons 1–4.`,
};

export default lesson;

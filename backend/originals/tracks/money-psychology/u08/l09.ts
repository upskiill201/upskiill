import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 9 — how short-term games create bubbles that catch long-term people. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `The Bubble Party`,
  summary: `In 1999, Nora's coworker Gary bought internet shares at 100 times profits "because they keep going up". He was playing a game he didn't know he'd joined.`,
  minutes: 12,
  outcomes: [
    `Explain how a bubble grows step by step`,
    `See how long-term people get pulled into short-term games`,
    `Recognise the signs of a bubble party`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Gary's party`,
      html:
        `<p>In 1999, shares in new internet companies rose almost every week. Traders bought them because they'd rise tomorrow, which they did, for a while. That's a short-term game, and for a while it worked.</p>` +
        `<p>Gary saw the prices rising and assumed the price meant the companies were worth it for the long run. He put his retirement savings in "for the next 20 years". He was paying a price set by people who planned to hold for a week.</p>` +
        `<p>In 2000 and 2001, many of those shares fell 80% or more. The traders had mostly moved on. Gary, holding for 20 years, was left with the bill.</p>` +
        `<p>Nora, next to that year in her notebook: "Gary's at a party he wasn't invited to. Prices made for a week, bought for twenty years."</p>`,
    },
    {
      kind: `check`,
      question: `What was Gary's real mistake?`,
      options: [`Buying any shares at all`, `Paying a short-term game's price for a 20-year hold`, `Not trading fast enough`],
      answer: 1,
      explanation: `He joined a short-term game without realising it.`,
    },
  ],
  apply: {
    scenario: `The 1999 bubble.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order how the bubble caught Gary.`,
        lines: [`Traders buy because prices rise`, `Prices keep rising`, `Gary assumes rising means valuable`, `He buys for 20 years`, `Prices fall 80%`],
      },
      {
        kind: `mcq`,
        prompt: `Why did traders buy internet shares in 1999?`,
        options: [
          { text: `They'd studied the companies for 20 years`, why: `Many planned to hold briefly.` },
          { text: `Because prices would rise tomorrow, for a while` },
          { text: `Because the government told them to`, why: `No.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's note.`,
        template: `Prices made for a [[1]], bought for [[2]].`,
        blanks: [[`week`], [`twenty`, `twenty years`, `20`]],
        distractors: [`decade`, `free`],
      },
      {
        kind: `sortGroups`,
        prompt: `Sign of a bubble party, or normal market?`,
        groups: [`Bubble sign`, `Normal`],
        items: [
          { text: `"It keeps going up, so it must be worth it."`, group: 0 },
          { text: `Ordinary ups and downs in a broad fund`, group: 1 },
          { text: `Friends with no interest in investing suddenly buying`, group: 0 },
          { text: `Prices that rise every week for months`, group: 0 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `By about what percent did many internet shares fall? (a number)`,
        answers: [`80`, `80%`],
        placeholder: `Percent`,
      },
      {
        kind: `mcq`,
        prompt: `Who was left holding the bill?`,
        options: [
          { text: `The traders`, why: `Most had moved on.` },
          { text: `The government`, why: `No.` },
          { text: `Long-term holders like Gary` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Sam about a coin that's risen every week. Which line is the bubble thought?`,
        lines: [`I'll keep my broad fund.`, `It keeps going up, so it must be worth it long-term.`, `I'll only use money I can lose.`],
        bug: 1,
        fix: `Rising prices don't tell me long-term value; they may be a short-term game.`,
        explanation: `That's exactly Gary's 1999 thought.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the player to their part in the bubble.`,
        pairs: [
          [`Traders`, `Bought for tomorrow`],
          [`Gary`, `Bought for 20 years`],
          [`Nora`, `Stayed in her own game`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `How can Maya avoid a bubble party?`,
        options: [
          { text: `Stick to her game and ignore prices set by faster players` },
          { text: `Predict exactly when bubbles burst`, why: `Nobody can reliably.` },
          { text: `Never invest`, why: `That costs decades of growth.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the warning.`,
        tiles: [`Rising`, `isn't`, `the`, `same`, `as`, `valuable`],
        distractors: [`always`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: think of anything you've wanted to buy "because it keeps going up". Ask: whose game set that price?`,
    starters: [`I wanted ... because it kept rising.`, `The game that set the price:...`],
  },
  deepen: {
    title: `Rational players, irrational results`,
    summary: `One unsettling thing about bubbles is that many of the people driving them are acting sensibly for their own game: a trader buying something likely to rise tomorrow isn't crazy. The damage comes when everyone else reads their prices as long-term signals. Bubbles are less about madness and more about games getting mixed up.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 16 (dot-com bubble driven by short-term traders whose prices were then taken as signals by long-term investors). Gary's 1999 is Teyro's retelling.`,
};

export default lesson;

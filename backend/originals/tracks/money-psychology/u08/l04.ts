import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 4 — the ways people try to dodge the fee, and why they backfire. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Dodging the Fee`,
  summary: `Timing the market, chasing "safe" high returns, switching funds after every drop. Each promises a ride without the ticket. Here's what they actually cost.`,
  minutes: 11,
  outcomes: [
    `Spot common ways people try to dodge the fee`,
    `Explain why each one usually backfires`,
    `Recognise offers that claim no price at all`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `You can get out before drops and back in before rises if you watch closely.`, isFact: false, explain: `Very few professionals do this reliably. Most who try miss the best days, which often come right after the worst.` },
        { text: `An investment promising high returns with no ups and downs is probably hiding its price.`, isFact: true, explain: `If the price isn't drops, it's fees, lock-ins or risk you can't see. Some are outright scams.` },
        { text: `Switching to whichever fund did best last year avoids the fee.`, isFact: false, explain: `You usually buy after the rise and sell after the fall: paying the fee twice.` },
        { text: `Some of the best market days in history came within weeks of the worst ones.`, isFact: true, explain: `Being out after a crash often means missing the recovery.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Anything that promises the ride without the ticket is hiding the price somewhere worse.`,
    },
  ],
  apply: {
    scenario: `Ways people dodge the fee.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why does trying to time the market usually backfire?`,
        options: [
          { text: `It's illegal`, why: `It isn't.` },
          { text: `People miss the best days, which often come right after the worst` },
          { text: `It's too expensive to trade`, why: `Not the main reason.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Paying the fee, or trying to dodge it?`,
        groups: [`Paying`, `Dodging`],
        items: [
          { text: `Staying in one broad fund for years`, group: 0 },
          { text: `Switching to last year's best fund every year`, group: 1 },
          { text: `Selling before "the crash everyone's talking about"`, group: 1 },
          { text: `Investing the same amount every month`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The warning.`,
        template: `Anything that promises the ride without the [[1]] is hiding the [[2]].`,
        blanks: [[`ticket`], [`price`]],
        distractors: [`fun`, `profit`],
      },
      {
        kind: `mcq`,
        prompt: `Sam finds "guaranteed 2% a month, never goes down". What's most likely?`,
        options: [
          { text: `A great find`, why: `Too good to be true.` },
          { text: `A normal fund`, why: `Normal funds go up and down.` },
          { text: `The price is hidden: fees, lock-ins, risk, or a scam` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Switching to last year's winner usually means paying the fee how many times? (a number)`,
        answers: [`2`, `two`, `twice`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan. Which line is a dodge?`,
        lines: [`I'll pick one broad fund.`, `I'll move everything to cash whenever the news is scary.`, `I'll invest monthly.`],
        bug: 1,
        fix: `I'll stay invested, scary news or not.`,
        explanation: `The news is often scariest near the bottom.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the dodge to how it backfires.`,
        pairs: [
          [`Timing the market`, `Missing the best days`],
          [`Chasing last year's winner`, `Buying high, selling low`],
          [`"No drops" products`, `Hidden fees or scams`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `When do some of the best market days often happen?`,
        options: [
          { text: `Within weeks of the worst days` },
          { text: `Only in calm years`, why: `Often right after crashes.` },
          { text: `On holidays`, why: `Markets are closed.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the rule.`,
        tiles: [`No`, `ticket,`, `no`, `ride`],
        distractors: [`free`],
      },
      {
        kind: `orderLines`,
        prompt: `Order the "last year's winner" trap.`,
        lines: [`A fund has a great year`, `You buy it after the rise`, `It has a bad year`, `You sell after the fall`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down one way you've tried (or been tempted) to dodge the fee. What would paying it look like instead?`,
    starters: [`I've been tempted to...`, `Paying the fee would mean...`],
  },
  deepen: {
    title: `The cost of the best ten days`,
    summary: `Research on long market histories repeatedly finds that missing only a handful of the best days over decades cuts total returns dramatically. Those best days cluster near the worst ones, which is exactly when people who dodge the fee are sitting in cash.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 15 (people try to get the return without paying the price; tactics that backfire). Paraphrased with general market facts.`,
};

export default lesson;

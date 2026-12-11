import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 5 (Checkpoint) — margin of safety, ranges, single points of failure, ruin. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: The Margin`,
  summary: `The bridge, Nora's low assumptions, Theo's stopped paycheck and Victor's one loss. Check you can build room for error.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Find the missing margin in any plan`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Leave room to be wrong. Plan low. Keep oxygen in the tank. Never risk ruin.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 7 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What does room for error let you do?`,
        options: [
          { text: `Predict the future`, why: `It makes prediction unnecessary.` },
          { text: `Be wrong and still be fine` },
          { text: `Avoid all losses`, why: `Losses still happen; they just don't sink you.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to its picture.`,
        pairs: [
          [`Margin of safety`, `A 10-ton bridge built for 30`],
          [`Single point of failure`, `Theo's paycheck`],
          [`Ruin`, `Victor's one loss`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The plan test.`,
        template: `A plan works across a [[1]] of outcomes. A hope only works at the [[2]].`,
        blanks: [[`range`], [`top`]],
        distractors: [`bank`, `bottom`],
      },
      {
        kind: `sortGroups`,
        prompt: `Adds margin, or removes it?`,
        groups: [`Adds margin`, `Removes margin`],
        items: [
          { text: `Planning on 4% instead of 7%`, group: 0 },
          { text: `Borrowing to invest`, group: 1 },
          { text: `Three months of cash`, group: 0 },
          { text: `A budget with nothing spare`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What turns an ordinary risk into a risk of ruin?`,
        options: [
          { text: `Borrowing` },
          { text: `Keeping cash`, why: `Cash protects you.` },
          { text: `Investing monthly`, why: `That's steady, not risky.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `One word: what is cash, according to this chapter?`,
        answers: [`oxygen`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's plan. Which line has no room for error?`,
        lines: [`I'll keep some cash.`, `I'll plan on 25% a year from my coins.`, `I won't borrow to invest.`],
        bug: 1,
        fix: `I'll plan on a modest return and enjoy any extra.`,
        explanation: `Planning on the best case leaves no margin.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the rule.`,
        tiles: [`Never`, `risk`, `ruin`],
        distractors: [`saving`],
      },
      {
        kind: `mcq`,
        prompt: `A bet wins 90% of the time but loses everything 10% of the time. Should Maya take it?`,
        options: [
          { text: `Yes, 90% is great`, why: `The 10% is permanent.` },
          { text: `Yes, with borrowed money`, why: `Worse still.` },
          { text: `No: the downside is ruin` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order Nora's bridge rules as she wrote them.`,
        lines: [`Plan for the truck that's too heavy`, `Save more than the budget says`, `Expect less from shares than the books say`, `Keep cash for things I can't imagine`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Pleasantly surprised for 30 years`, group: 0 },
          { text: `Everything borrowed against`, group: 1 },
          { text: `A "for whatever" account`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: score your own margin from 1 to 10. What's the one change that would add the most room for error?`,
    starters: [`My margin score:...`, `The biggest improvement:...`],
  },
  notes: `Checkpoint for Chapter 7, lessons 1–4.`,
};

export default lesson;

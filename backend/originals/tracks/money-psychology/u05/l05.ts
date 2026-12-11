import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 5 (Checkpoint) — rich vs wealthy, didn't-buy, the feed, saving rate. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Invisible Wealth`,
  summary: `Jordan's car, Sam's feed, Maya's budget and Nora's old car. Check you can see the wealth nobody shows.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Explain rich vs wealthy to a friend`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Rich is what you show. Wealth is what you don't spend. And the lever you control most is your saving rate.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 5 so far.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each word to its meaning.`,
        pairs: [
          [`Rich`, `High income you can see`],
          [`Wealthy`, `Money not spent`],
          [`Saving rate`, `The share of pay you keep`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `A colleague buys a $70,000 car. What do you know for sure?`,
        options: [
          { text: `They're wealthy`, why: `Nothing about wealth.` },
          { text: `They earn a lot`, why: `Not even that, for sure.` },
          { text: `They have $70,000 less, or $70,000 more debt` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `Spending money to show people how much you have is the fastest way to have [[1]].`,
        blanks: [[`less`]],
        distractors: [`more`, `fun`],
      },
      {
        kind: `sortGroups`,
        prompt: `Visible or invisible?`,
        groups: [`Visible`, `Invisible`],
        items: [
          { text: `A new kitchen`, group: 0 },
          { text: `A growing index fund`, group: 1 },
          { text: `A "didn't buy" list`, group: 1 },
          { text: `A designer bag`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is it hard to learn wealth by copying people?`,
        options: [
          { text: `The wise part, saving and not spending, can't be seen` },
          { text: `Wealthy people are secretive on purpose`, why: `It's more that wealth is invisible by nature.` },
          { text: `Copying is always bad`, why: `Copying good behaviour is great, if you can see it.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Saving $1,100 of $4,400. What's the saving rate, in percent? (a number)`,
        answers: [`25`, `25%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's summary. Which line is wrong?`,
        lines: [`Wealth is money not spent.`, `Posts show spending, not savings.`, `The best way to save more is to cut everything fun.`],
        bug: 2,
        fix: `The best way to save more is to cut waste and show first.`,
        explanation: `Cutting joy rarely lasts.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's line.`,
        tiles: [`Wealth`, `is`, `what`, `you`, `don't`, `see`],
        distractors: [`own`],
      },
      {
        kind: `mcq`,
        prompt: `Which lever builds wealth most reliably for most people?`,
        options: [
          { text: `Picking hot stocks`, why: `Out of your control.` },
          { text: `Raising your saving rate` },
          { text: `Waiting for a big raise`, why: `Partly out of your control, and the goalpost moves.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Looking poorer than you are`, group: 0 },
          { text: `Looking richer than you are`, group: 1 },
          { text: `Keeping most of a small wage`, group: 0 },
          { text: `Spending most of a huge income`, group: 1 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Order how to raise your saving rate.`,
        lines: [`List your spending`, `Mark what's waste or show`, `Cut those, keep the joy`, `Move the difference to saving`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: add up your "didn't buy" list so far. Move that amount into savings today, even if it's small.`,
    starters: [`My didn't-buy total:...`],
  },
  notes: `Checkpoint for Chapter 5, lessons 1–4.`,
};

export default lesson;

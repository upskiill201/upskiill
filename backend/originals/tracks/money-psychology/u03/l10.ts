import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 10 (Unit Challenge) — compounding and tails in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Slow Month`,
  summary: `A losing pick, a scary drop and a "why bother" moment. Can Maya let the slow magic work?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 3 in one month of choices`,
    `Hold on through misses and panics`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's slow month`,
      owner: `Maya, age 28`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4400 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1700 },
        { section: `assets`, label: `Emergency cash`, amount: 8000 },
        { section: `assets`, label: `Index fund`, amount: 11340 },
        { section: `assets`, label: `One company share`, amount: 1000 },
      ],
      moves: [
        {
          prompt: `The one company Maya bought for fun drops 40%. Down $400.`,
          options: [
            { text: `Sell everything, including the fund: I'm bad at this`, changes: [{ section: `assets`, label: `One company share`, amount: -1000 }, { section: `assets`, label: `Index fund`, amount: -11340 }, { section: `assets`, label: `Emergency cash`, amount: 11940 }], note: `One miss made you quit the whole pile, and stop the compounding.` },
            { text: `Shrug: one miss, count the pile`, changes: [{ section: `assets`, label: `One company share`, amount: -400 }], note: `Being wrong is normal. The pile is fine.`, best: true },
          ],
        },
        {
          prompt: `The market falls 15% in two weeks. Headlines scream.`,
          options: [
            { text: `Do exactly what I did last month: invest $300`, changes: [{ section: `assets`, label: `Index fund`, amount: -1401 }, { section: `expenses`, label: `Saving`, amount: 300 }], note: `The ordinary thing when everyone's going crazy. You bought more at lower prices.`, best: true },
            { text: `Pause until the news is good`, changes: [{ section: `assets`, label: `Index fund`, amount: -1701 }], note: `By the time the news is good, prices have usually recovered.` },
          ],
        },
        {
          prompt: `Sam: "$300 a month will never make you rich. Why bother?"`,
          options: [
            { text: `Keep going: the early years are slow, then it curves`, changes: [], note: `The cool summer. Snow is building.`, best: true },
            { text: `Stop and spend it instead`, changes: [{ section: `expenses`, label: `Living costs`, amount: 300 }], note: `Straight-line thinking just cost you hundreds of thousands at 65.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: the slow month.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Maya's single company drops 40%. What's the Chapter 3 view?`,
        options: [
          { text: `Proof she should stop investing`, why: `One miss says little.` },
          { text: `Normal: count the pile, not each pick` },
          { text: `Sell the fund too, to be safe`, why: `That stops the compounding.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Which idea does each choice use?`,
        groups: [`Compounding`, `Tails`],
        items: [
          { text: `Keep the $300 a month going for decades`, group: 0 },
          { text: `Own hundreds of companies to catch the rare winners`, group: 1 },
          { text: `Don't quit in the slow early years`, group: 0 },
          { text: `Expect plenty of losers`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The chapter in one line.`,
        template: `Give it [[1]], expect [[2]], and stay calm in the panic.`,
        blanks: [[`time`], [`misses`, `losers`, `mistakes`]],
        distractors: [`money`, `perfection`],
      },
      {
        kind: `mcq`,
        prompt: `Sam says $300 a month is pointless. What's he missing?`,
        options: [
          { text: `Nothing; it is pointless`, why: `Over decades it can grow into hundreds of thousands.` },
          { text: `That banks pay high interest`, why: `Not the point.` },
          { text: `That compounding curves upward over decades` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Theo starting $300 a month at 23 vs waiting until 33. Roughly how many times bigger is the early snowball at 65? (a number)`,
        answers: [`2`, `two`, `2x`, `twice`, `double`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's panic-day thoughts. Which line breaks her rules?`,
        lines: [`I wrote a panic plan for this.`, `I'll pause and come back when it feels safe.`, `I'll invest the same as last month.`],
        bug: 1,
        fix: `I'll do exactly what I did last month.`,
        explanation: `It never feels safe at the bottom.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the character to the lesson.`,
        pairs: [
          [`Nora's three stars`, `A few wins do most of the work`],
          [`Ruth from the kitchen`, `The panic months decide results`],
          [`Victor's 40% years`, `Big returns that don't last`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did most of Nora's money come after 65?`,
        options: [
          { text: `Growth on a big pile, given decades` },
          { text: `A pension windfall`, why: `She had no big pension.` },
          { text: `She traded more`, why: `She traded less.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's slow month.`,
        lines: [`Her single company drops 40%`, `The market falls 15%`, `She invests $300 as usual`, `Sam asks "why bother?"`, `She keeps going`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the rule for crashes.`,
        tiles: [`Do`, `the`, `ordinary`, `thing`],
        distractors: [`brilliant`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Leaving it alone for decades`, group: 0 },
          { text: `Needing every pick to win`, group: 1 },
          { text: `Investing through panics`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 3?`,
        options: [
          { text: `Find the best stock and go all in`, why: `That ignores tails.` },
          { text: `Get rich quick with high returns`, why: `That ignores time.` },
          { text: `Time does the heavy lifting, and a few wins carry the rest` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: set up (or check) an automatic monthly investment, so the ordinary thing happens even in a panic month without you deciding.`,
    starters: [`My automatic amount:...`, `It goes out on the...`],
  },
  deepen: {
    title: `Next: the best thing money buys`,
    summary: `Nora could have retired at 55. She kept working Saturdays at the hardware store until 74, and said she'd never been happier. Chapter 4 is about what money is really for.`,
  },
  notes: `Unit Challenge for Chapter 3 (whole unit).`,
};

export default lesson;

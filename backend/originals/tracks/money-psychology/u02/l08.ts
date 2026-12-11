import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 8 — optimistic about the future, paranoid about what stops you getting there. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Hopeful and Careful`,
  summary: `Ray is all fear. Sam is all hope. Nora was both at once, and that's the money personality that wins.`,
  minutes: 11,
  outcomes: [
    `Hold optimism and caution at the same time`,
    `Explain why both pure fear and pure hope lose money`,
    `Describe the "hopeful and careful" mindset in your own words`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `You have to pick between being an optimist and a pessimist about money.`, isFact: false, explain: `The best mindset is both: optimistic about the long-term future, paranoid about what could stop you getting there.` },
        { text: `Most things get better over the long run, even though plenty goes wrong along the way.`, isFact: true, explain: `Growth is real, and so are crashes, recessions and setbacks. Both are true at once.` },
        { text: `If you're optimistic, you don't need a cash cushion.`, isFact: false, explain: `Optimism about the long run is exactly why you need protection in the short run, so you're still there to enjoy it.` },
        { text: `Fear can be useful with money.`, isFact: true, explain: `A little fear about what could go wrong is what makes you build a cushion, avoid debt and stay in the game.` },
      ],
    },
    {
      kind: `compare`,
      title: `Three money personalities`,
      before: {
        label: `Ray (all fear) and Sam (all hope)`,
        text: `Ray keeps everything in the bank and misses decades of growth. Sam borrows to buy whatever's rising and gets wiped out by the first big drop.`,
      },
      after: {
        label: `Nora (hopeful and careful)`,
        text: `Nora believed the world would keep growing, so she invested for decades. She also expected bad years, so she kept cash and avoided debt. Hope put her in the game. Caution kept her there.`,
      },
      notes: [
        `Optimistic about the future. Paranoid about what will stop you getting there.`,
      ],
    },
  ],
  apply: {
    scenario: `Fear, hope, and both at once.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each person to their money personality.`,
        pairs: [
          [`Ray`, `All fear`],
          [`Sam`, `All hope`],
          [`Nora`, `Hopeful and careful`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Ray miss out on by being all fear?`,
        options: [
          { text: `Nothing: cash is always safest`, why: `He misses decades of growth.` },
          { text: `Decades of long-term growth` },
          { text: `Tax refunds`, why: `Not the issue.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The winning mindset.`,
        template: `Be [[1]] about the future and paranoid about what will stop you getting [[2]].`,
        blanks: [[`optimistic`, `hopeful`], [`there`]],
        distractors: [`scared`, `rich`],
      },
      {
        kind: `sortGroups`,
        prompt: `Hope or caution?`,
        groups: [`Hope`, `Caution`],
        items: [
          { text: `Investing for 30 years`, group: 0 },
          { text: `Keeping six months of cash`, group: 1 },
          { text: `Believing businesses will keep growing`, group: 0 },
          { text: `Refusing to borrow to invest`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does Sam get wiped out by the first big drop?`,
        options: [
          { text: `He was too cautious`, why: `The opposite.` },
          { text: `He had no hope`, why: `Plenty of hope.` },
          { text: `He had hope with no protection` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Maya's plan. Which line is pure hope with no caution?`,
        lines: [`I'll invest for the long run.`, `I'll keep three months of costs as cash.`, `Shares always recover, so I'll invest my rent money too.`],
        bug: 2,
        fix: `I'll only invest money I won't need for years.`,
        explanation: `Shares have recovered over time, but not always in time to pay this month's rent.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's balance.`,
        tiles: [`Hope`, `put`, `her`, `in`, `the`, `game`],
        distractors: [`out`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Finish the line: "Caution kept her ___."`,
        answers: [`there`, `in the game`, `in it`],
        placeholder: `Word or phrase`,
      },
      {
        kind: `mcq`,
        prompt: `Is a little fear about money a bad thing?`,
        options: [
          { text: `No: it's what makes you build a cushion and avoid debt` },
          { text: `Yes: fear always loses money`, why: `Too much fear does; a little keeps you safe.` },
          { text: `Yes: you should feel nothing about money`, why: `Nobody does.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Which personality said it?`,
        groups: [`All fear`, `All hope`, `Both`],
        items: [
          { text: `"Stocks are a casino."`, group: 0 },
          { text: `"Borrow and buy, it only goes up!"`, group: 1 },
          { text: `"I'll invest, and keep a cushion for the bad years."`, group: 2 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: are you more Ray or more Sam? Write one thing that would add the missing half: some hope, or some caution.`,
    starters: [`I'm more like...`, `To add the missing half, I'll...`],
  },
  deepen: {
    title: `A world of progress, full of setbacks`,
    summary: `Over the last century, living standards rose enormously. Over the same century there were world wars, pandemics, dozens of recessions and many market crashes. Both stories are true. People who only see the setbacks never invest; people who only see the progress don't prepare. The winners hold both in their heads at once.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 5 ("barbelled personality": optimistic about the future, paranoid about what will prevent you from getting there; progress amid many setbacks). Teyro characters.`,
};

export default lesson;

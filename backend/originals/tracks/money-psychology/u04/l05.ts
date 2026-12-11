import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 5 (Checkpoint) — time, control, pay per hour of life, what matters. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Time Is the Prize`,
  summary: `Maya's weekends, Theo's two offers, Victor's missed plays and Nora's Sundays. Check you can see what money is really for.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Explain money's highest dividend in one sentence`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `The greatest thing money buys is control over your time. Spend it on the people and things that matter in the end.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 4 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's money's highest dividend?`,
        options: [
          { text: `Nicer things`, why: `Nice, but not the highest.` },
          { text: `Control over your own time` },
          { text: `Status`, why: `Not the highest dividend.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Buys control, or gives it away?`,
        groups: [`Buys control`, `Gives it away`],
        items: [
          { text: `Six months of savings`, group: 0 },
          { text: `A car loan you can only afford with overtime`, group: 1 },
          { text: `A job that owns your evenings for a bit more pay`, group: 1 },
          { text: `Low fixed costs`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The best way to compare jobs.`,
        template: `Compare pay per hour of your [[1]], not per hour of [[2]].`,
        blanks: [[`life`], [`work`]],
        distractors: [`week`, `sleep`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the person to the lesson.`,
        pairs: [
          [`Nora at 55`, `Worked by choice`],
          [`Victor at his peak`, `Rented out his whole life`],
          [`Maya`, `Can't say no to weekend shifts`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `In the big wellbeing study, what best predicted happiness?`,
        options: [
          { text: `A sense of control over your life` },
          { text: `Income`, why: `Not the strongest link.` },
          { text: `Education`, why: `Not the strongest link.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Finish Nora's line: "It's the ___." (one word)`,
        answers: [`Sundays`, `sundays`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's summary. Which line is wrong?`,
        lines: [`Savings are pieces of freedom.`, `A higher salary always means more freedom.`, `What matters most at the end is people and time.`],
        bug: 1,
        fix: `A higher salary only means more freedom if it doesn't take my time.`,
        explanation: `Victor earned millions and had almost no freedom.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the highest form of wealth.`,
        tiles: [`I`, `can`, `do`, `whatever`, `I`, `want`, `today`],
        distractors: [`have to`],
      },
      {
        kind: `mcq`,
        prompt: `Theo's new job pays $20,000 more but takes 20 more hours a week. What's the honest view?`,
        options: [
          { text: `A clear raise`, why: `Per hour of his life it's about the same.` },
          { text: `A clear pay cut`, why: `It pays more money; it's a trade.` },
          { text: `A trade of time for money, worth it only if he values what the money buys more` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `What older people say: often or rarely?`,
        groups: [`Often`, `Rarely`],
        items: [
          { text: `Friendships`, group: 0 },
          { text: `Nicer things`, group: 1 },
          { text: `Time with children`, group: 0 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Order what savings buy, smallest first.`,
        lines: [`A month without pay`, `Saying no to a bad boss`, `Changing career`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write what you'd do with one extra free day a week. That's the life your savings are building.`,
    starters: [`With one extra free day, I'd...`],
  },
  notes: `Checkpoint for Chapter 4, lessons 1–4.`,
};

export default lesson;

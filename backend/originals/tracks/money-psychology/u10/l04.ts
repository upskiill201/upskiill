import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 4 — time is the most powerful lever; be OK with lots going wrong. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Time Is Your Lever`,
  summary: `If you want to do better as an investor, the most powerful thing you can do is give it more time. And accept that a lot will go wrong along the way.`,
  minutes: 11,
  outcomes: [
    `Explain why time is the strongest money lever`,
    `Accept that many things will go wrong, and still win`,
    `Protect your time horizon`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `To do better as an investor, you need to pick better investments.`, isFact: false, explain: `For most people, adding years does far more than picking cleverly. Time is the lever that makes little things grow large.` },
        { text: `You can be wrong about a lot and still do very well.`, isFact: true, explain: `A few big winners can carry a lifetime of results, just like Nora's three stars among 40 companies.` },
        { text: `Successful investors are right almost all the time.`, isFact: false, explain: `Many are wrong often. They stay in long enough for the few right calls to matter.` },
        { text: `Protecting your time horizon (not being forced out) matters more than any single choice.`, isFact: true, explain: `Cash, low debt and a plan you can keep are what buy you time.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Give it more time. Expect plenty to go wrong. Stay in long enough for the few things that go right to carry you.`,
    },
  ],
  apply: {
    scenario: `The time lever.`,
    items: [
      {
        kind: `mcq`,
        prompt: `For most people, what improves investing results most?`,
        options: [
          { text: `Picking cleverer investments`, why: `Helps less than time.` },
          { text: `Checking prices more`, why: `Usually hurts.` },
          { text: `Giving it more time` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Protects your time horizon, or threatens it?`,
        groups: [`Protects`, `Threatens`],
        items: [
          { text: `Six months of cash`, group: 0 },
          { text: `Borrowing to invest`, group: 1 },
          { text: `A plan you'll keep`, group: 0 },
          { text: `Needing your investments next year`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's stars.`,
        template: `Of 40 companies, [[1]] stars carried about three-quarters of her money.`,
        blanks: [[`3`, `three`]],
        distractors: [`30`, `12`],
      },
      {
        kind: `mcq`,
        prompt: `Do successful investors get almost everything right?`,
        options: [
          { text: `No: many are wrong often, but stay in long enough for the right calls to matter` },
          { text: `Yes, that's why they're successful`, why: `Most aren't right that often.` },
          { text: `Only the lucky ones`, why: `It's about time, not perfection.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many of Nora's 40 companies did she mark with a cross (failures)? (a number)`,
        answers: [`12`, `twelve`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan to do better. Which line pulls the weakest lever?`,
        lines: [`Start at 23, not 33.`, `Spend hours picking the perfect stock.`, `Never be forced to sell.`],
        bug: 1,
        fix: `Own a broad fund and let time do the work.`,
        explanation: `Picking matters far less than starting early and staying in.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to the earlier chapter.`,
        pairs: [
          [`Time makes small things big`, `The Slow Magic`],
          [`A few wins carry the rest`, `Nora's three stars`],
          [`Never be forced out`, `Room for Error`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What buys you time as an investor?`,
        options: [
          { text: `Hot tips`, why: `They don't buy time.` },
          { text: `Cash, low debt and a plan you can keep` },
          { text: `A bigger car`, why: `The opposite.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the lever.`,
        tiles: [`Give`, `it`, `more`, `time`],
        distractors: [`money`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how time does its work.`,
        lines: [`Start early`, `Survive the bad years`, `Let the few winners grow`, `Compounding does the rest`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write how many years your long-term money has left to grow. Then write one thing that could force you out early, and how you'll protect against it.`,
    starters: [`Years to grow:...`, `What could force me out:...`, `My protection:...`],
  },
  deepen: {
    title: `Wrong half the time, rich anyway`,
    summary: `Some of the most successful long-term investors in history have said they were wrong on a large share of their decisions. The secret wasn't accuracy. It was staying in the game for decades, sizing bets so the wrong ones couldn't sink them, and letting the right ones run.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 19 (time horizon is the most powerful tool; become OK with a lot of things going wrong). Paraphrased.`,
};

export default lesson;

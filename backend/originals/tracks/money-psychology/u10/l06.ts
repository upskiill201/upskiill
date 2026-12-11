import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 6 — Nora's own setup, on the notebook's last page. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Nora's Last Page`,
  summary: `The last page of the notebook isn't advice. It's just what Nora did with her own money, and why. Maya reads it slowly.`,
  minutes: 12,
  outcomes: [
    `See how one person put every idea into one setup`,
    `Understand why each choice suited her`,
    `Separate what to copy from what to adapt`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `"What I did, and why" (Nora, age 88)`,
      text: `No debt, ever, after the house. House paid off ten years early. Always more cash than the books said, about a fifth of everything. The rest in broad funds and a few companies I understood. Spent well below what I earned, and let that gap grow as my pay grew. Never sold in a panic. The goal was never the biggest number. The goal was to wake up every day and do what I wanted.`,
      hotspots: [
        { phrase: `No debt, ever, after the house.`, note: `Room for error and no risk of ruin (Chapter 7).` },
        { phrase: `House paid off ten years early.`, note: `Reasonable, not rational: it let her sleep (Chapter 6).` },
        { phrase: `about a fifth of everything`, note: `Much more cash than most advisers suggest. Oxygen, and freedom to never sell (Chapter 7).` },
        { phrase: `a few companies I understood`, note: `Loving what you own, so you can hold it (Chapter 6).` },
        { phrase: `let that gap grow as my pay grew`, note: `Never enough is a choice; the goalpost stayed still (Chapters 2 and 5).` },
        { phrase: `The goal was to wake up every day and do what I wanted.`, note: `Money's highest use: control over your time (Chapter 4).` },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Nora's setup isn't a rule for everyone. It's an example of someone whose money matched what she valued.`,
    },
  ],
  apply: {
    scenario: `Nora's last page.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What was Nora's goal with money?`,
        options: [
          { text: `The biggest possible number`, why: `She said it never was.` },
          { text: `To beat Victor`, why: `Not in the notebook.` },
          { text: `To wake up every day and do what she wanted` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match Nora's choice to the chapter it comes from.`,
        pairs: [
          [`No debt`, `Room for Error`],
          [`House paid off early`, `Reasonable Beats Perfect`],
          [`Wake up and do what she wanted`, `Time Is the Real Prize`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's cash.`,
        template: `Always more cash than the books said, about a [[1]] of everything.`,
        blanks: [[`fifth`]],
        distractors: [`half`, `tenth`],
      },
      {
        kind: `sortGroups`,
        prompt: `Room for error, or control over time?`,
        groups: [`Room for error`, `Control over time`],
        items: [
          { text: `No debt after the house`, group: 0 },
          { text: `Retiring early from the school`, group: 1 },
          { text: `A fifth in cash`, group: 0 },
          { text: `Choosing Saturdays at the hardware store`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Should Maya copy Nora's setup exactly?`,
        options: [
          { text: `No: it's an example of matching money to values; Maya adapts it to hers` },
          { text: `Yes, every detail`, why: `It suited Nora; Maya's life differs.` },
          { text: `No, ignore it completely`, why: `It's full of useful ideas.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years early did Nora pay off her house? (a number)`,
        answers: [`10`, `ten`],
        placeholder: `Years`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's notes on the page. Which line misreads Nora?`,
        lines: [`She kept more cash than advisers suggest.`, `She never sold in a panic.`, `Her goal was the biggest number possible.`],
        bug: 2,
        fix: `Her goal was waking up free to do what she wanted.`,
        explanation: `Nora wrote that the biggest number was never the goal.`,
      },
      {
        kind: `mcq`,
        prompt: `What happened to the gap between Nora's income and spending as her pay grew?`,
        options: [
          { text: `It shrank`, why: `She kept spending steady.` },
          { text: `It grew` },
          { text: `It disappeared`, why: `She always lived below her income.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's goal.`,
        tiles: [`Do`, `what`, `I`, `want,`, `every`, `day`],
        distractors: [`buy`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Nora's setup as she wrote it.`,
        lines: [`No debt after the house`, `House paid off early`, `A fifth in cash`, `The rest in broad funds and companies she understood`, `Spend well below income`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: from Nora's last page, pick one thing to copy, one to adapt, and one that doesn't suit you. Write why for each.`,
    starters: [`Copy:...`, `Adapt:...`, `Doesn't suit me:...`],
  },
  deepen: {
    title: `Matching money to values`,
    summary: `Many thoughtful investors describe their own setups in surprisingly simple terms: no debt, plenty of cash, broad funds, low costs, spending below income. They often admit it isn't "optimal". What makes it work is that it fits what they care about, so they never have reason to abandon it.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 20 (the author's own financial setup: no mortgage, high cash share ~20%, index funds, independence as the goal; retold entirely as Nora's). Paraphrased; no book quoted.`,
};

export default lesson;

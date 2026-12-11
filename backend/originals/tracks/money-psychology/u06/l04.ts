import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 4 — to get the long run, you must survive the short run. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Survive the Short Run`,
  summary: `Everyone says "invest for the long run". But the long run is just a lot of short runs stacked up, and you have to get through each one.`,
  minutes: 11,
  outcomes: [
    `Explain why long-term plans live or die in the short term`,
    `Build short-term safety into a long-term plan`,
    `Spot "long-term" plans that can't survive a bad year`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `If you invest for the long run, short-term drops don't matter.`, isFact: false, explain: `They matter enormously if they force you to sell. The long run only exists if you survive the short runs.` },
        { text: `The long run is made of many short runs.`, isFact: true, explain: `Twenty years is twenty one-year periods, some of them terrible. Each has to be survivable.` },
        { text: `A long-term plan needs short-term safety built in.`, isFact: true, explain: `Cash, low debt and an income cushion are what let long-term money stay invested.` },
        { text: `Checking your investments every day helps you stay long-term.`, isFact: false, explain: `Daily checking magnifies short-term fear. Most long-term investors look far less often.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `The long run is just a lot of short runs. Make each one survivable.`,
    },
  ],
  apply: {
    scenario: `Long runs made of short runs.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What is the long run made of?`,
        options: [
          { text: `One smooth upward line`, why: `It's bumpy.` },
          { text: `Many short runs, some of them terrible` },
          { text: `Only the good years`, why: `It includes the bad ones.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `The long run only exists if you [[1]] the short runs.`,
        blanks: [[`survive`]],
        distractors: [`ignore`, `predict`],
      },
      {
        kind: `sortGroups`,
        prompt: `Short-term safety or short-term danger?`,
        groups: [`Safety`, `Danger`],
        items: [
          { text: `Six months of cash`, group: 0 },
          { text: `Borrowing to invest`, group: 1 },
          { text: `Low monthly costs`, group: 0 },
          { text: `Needing your investments for next year's rent`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Sam checks his account ten times a day. What does that do?`,
        options: [
          { text: `Magnifies short-term fear` },
          { text: `Makes him a better long-term investor`, why: `Usually the opposite.` },
          { text: `Nothing at all`, why: `It feeds panic.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `A 20-year plan has how many one-year short runs inside it? (a number)`,
        answers: [`20`, `twenty`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's "long-term" plan. Which line can't survive a short run?`,
        lines: [`I'll invest for 30 years.`, `I'll keep no cash, so I'd sell shares for any emergency.`, `I'll add a little every month.`],
        bug: 1,
        fix: `I'll keep three to six months of cash for emergencies.`,
        explanation: `Without cash, any bad month can force a sale at the worst time.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the short-run threat to the protection.`,
        pairs: [
          [`Job loss`, `Months of cash`],
          [`Market crash`, `Not needing to sell`],
          [`Panic from daily checking`, `Looking less often`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `How often might a calm long-term investor check their investments?`,
        options: [
          { text: `Every hour`, why: `That feeds fear.` },
          { text: `Every day`, why: `Still a lot.` },
          { text: `Once a month or once a quarter` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reminder.`,
        tiles: [`Make`, `each`, `short`, `run`, `survivable`],
        distractors: [`profitable`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how short-term danger ends a long-term plan.`,
        lines: [`No cash cushion`, `An emergency hits`, `You must sell investments`, `You sell during a drop`, `The long run never arrives`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: decide how often you'll check your investments from now on (monthly? quarterly?). Turn off price alerts if you have them.`,
    starters: [`I'll check my investments every...`],
  },
  deepen: {
    title: `Long-term investors, short-term humans`,
    summary: `Every long-term investing record contains years that felt like the end of the world. The people who earned those long-term returns weren't braver than everyone else. They had set themselves up, with cash, low debt and fewer price checks, so that the scary years were survivable.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 11 (long-term investing requires dealing with short-term volatility; the long run is a series of short runs). Paraphrased.`,
};

export default lesson;

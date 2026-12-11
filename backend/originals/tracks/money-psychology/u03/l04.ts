import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 4 — the snowball math: starting ten years earlier. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Your Snowball`,
  summary: `Theo, 23, can invest $300 a month from today, or wait until he's 33 and "earning more". Ten years' difference, and twice the money.`,
  minutes: 12,
  outcomes: [
    `Work out roughly what starting earlier is worth`,
    `See that start date beats amount`,
    `Start your own snowball, however small`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Two snowballs, same size`,
      steps: [
        { title: `1. Same habit`, body: `Either way, Theo invests $300 a month into a broad fund until 65. Assume about 7% a year on average (real years will be up and down).` },
        { title: `2. Different start`, body: `Start now, at 23: 42 years, $151,200 put in. Start at 33: 32 years, $115,200 put in.` },
        { title: `3. The result`, body: `Starting now ends with roughly $830,000. Waiting ends with roughly $400,000. Only about a third more put in, but more than double at the end.` },
        { title: `4. Why`, body: `The extra ten years come at the start, so they get compounded for the longest. Early dollars are the hardest working dollars you'll ever have.` },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `The best time to start was years ago. The second best is today, with whatever amount you can keep going.`,
    },
  ],
  apply: {
    scenario: `Two snowballs.`,
    items: [
      {
        kind: `typeAnswer`,
        prompt: `$300 a month for 42 years. How much does Theo put in if he starts now, in dollars?`,
        answers: [`151200`, `151,200`, `$151,200`],
        placeholder: `Dollars`,
      },
      {
        kind: `mcq`,
        prompt: `Roughly how much does Theo end with at 65 if he starts now?`,
        options: [
          { text: `$151,200`, why: `That's what he put in.` },
          { text: `About $400,000`, why: `That's if he waits until 33.` },
          { text: `About $830,000` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Why the early years matter.`,
        template: `Early dollars get compounded for the [[1]], so they work the [[2]].`,
        blanks: [[`longest`], [`hardest`]],
        distractors: [`shortest`, `least`],
      },
      {
        kind: `mcq`,
        prompt: `What makes the biggest difference between the two snowballs?`,
        options: [
          { text: `When he starts` },
          { text: `How much goes in each month`, why: `Same amount.` },
          { text: `Which fund he picks`, why: `Same fund.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Helps the snowball, or slows it?`,
        groups: [`Helps`, `Slows`],
        items: [
          { text: `Starting with a small amount now`, group: 0 },
          { text: `Waiting until you "earn enough"`, group: 1 },
          { text: `Never pausing the monthly amount`, group: 0 },
          { text: `Taking money out every time it grows`, group: 1 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Order the steps of the comparison.`,
        lines: [`Same habit`, `Different start`, `The result`, `Why`],
      },
      {
        kind: `findBug`,
        prompt: `Theo's excuse. Which line costs him the most?`,
        lines: [`I'll invest $300 a month.`, `I'll start when I'm 33 and earning more.`, `I'll keep going until 65.`],
        bug: 1,
        fix: `I'll start now, even with $50, and raise it later.`,
        explanation: `Waiting ten years would cost him more than half his final pot.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their numbers.`,
        pairs: [
          [`Start at 23`, `About $830,000`],
          [`Start at 33`, `About $400,000`],
          [`Either way`, `$300 a month`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Theo can only afford $50 a month right now. What's best?`,
        options: [
          { text: `Wait until he can do $300`, why: `Waiting loses the most valuable years.` },
          { text: `Start with $50 now and raise it later` },
          { text: `Skip investing entirely`, why: `Even small early amounts matter.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the tip.`,
        tiles: [`The`, `second`, `best`, `time`, `is`, `today`],
        distractors: [`never`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: choose an amount you could invest every month without stopping, even if it's $20. Write it down and the date you'll start.`,
    starters: [`Every month I'll invest...`, `Starting on...`],
  },
  deepen: {
    title: `A note on the numbers`,
    summary: `These figures assume about 7% a year on average, which is a rough long-run figure for broad share markets before inflation. Real returns swing a lot from year to year, and nobody can promise any number. The point isn't the exact total. It's that the same habit, started ten years sooner, can roughly double the result.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 4 (time as the key lever of compounding). Calculations by Teyro: $300/month at 7% annual, 42 years ≈ $830k, 32 years ≈ $397k.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 3 — more pay can mean less freedom. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `More Pay, Less Freedom`,
  summary: `Theo's been offered a job paying $20,000 more. It's an hour further away, with weekend calls. Is it a raise, or a pay cut in time?`,
  minutes: 11,
  outcomes: [
    `Weigh a raise against the time it costs`,
    `Work out pay per hour of your life, not per hour of work`,
    `Choose freedom when it matters more than money`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Theo's two offers`,
      before: {
        label: `Job A (current)`,
        text: `$48,000 a year. 20-minute drive. Evenings and weekends free. 45 hours a week of his life, including the commute.`,
      },
      after: {
        label: `Job B (new)`,
        text: `$68,000 a year. 80-minute drive each way. Weekend calls "now and then". About 65 hours a week of his life, including the commute and calls.`,
      },
      notes: [
        `Per hour of his life: Job A is about $20. Job B is about $20 too.`,
        `Job B pays more money, and takes almost all the extra back in time.`,
        `Sometimes it's still worth it. But it's a trade, not a pure win.`,
      ],
    },
    {
      kind: `reading`,
      title: `Victor's 80-hour weeks`,
      html:
        `<p>"At my peak I earned $4 million a year," Victor tells Maya. "I also didn't see my daughter's school play for six years. I thought I was rich. I was renting out my whole life."</p>` +
        `<p>Earning more is great when it buys you more control. It's a bad deal when it costs you the very thing money is supposed to buy.</p>`,
    },
  ],
  apply: {
    scenario: `Theo's two offers.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Per hour of Theo's life, roughly what does each job pay?`,
        options: [
          { text: `About $20 for both` },
          { text: `Job A $20, Job B $40`, why: `Job B takes far more hours.` },
          { text: `Job A $10, Job B $20`, why: `Check the hours again.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much more per year does Job B pay, in dollars?`,
        answers: [`20000`, `20,000`, `$20,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `sortGroups`,
        prompt: `Costs of Job B in money, or in time?`,
        groups: [`Money`, `Time`],
        items: [
          { text: `More fuel for the long drive`, group: 0 },
          { text: `80 minutes each way`, group: 1 },
          { text: `Weekend calls`, group: 1 },
          { text: `Eating out because there's no time to cook`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `What Victor learned.`,
        template: `I thought I was [[1]]. I was renting out my whole [[2]].`,
        blanks: [[`rich`], [`life`]],
        distractors: [`free`, `house`],
      },
      {
        kind: `mcq`,
        prompt: `When is more pay a bad deal?`,
        options: [
          { text: `Never: more is always better`, why: `Not if it costs your time and control.` },
          { text: `When it costs the very freedom money is meant to buy` },
          { text: `Only when taxes are high`, why: `Time is the bigger cost here.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Theo's thinking. Which line ignores the time cost?`,
        lines: [`It's $20,000 more.`, `The drive is 80 minutes each way.`, `More money means a better life, full stop.`],
        bug: 2,
        fix: `More money only means a better life if it doesn't eat my time.`,
        explanation: `"Full stop" skips the trade.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to what high pay cost them.`,
        pairs: [
          [`Victor`, `Six years of school plays`],
          [`Theo in Job B`, `20 extra hours a week`],
          [`Maya`, `Her weekends`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Is Job B ever the right choice?`,
        options: [
          { text: `Never`, why: `Sometimes the trade is worth it.` },
          { text: `Always, because it pays more`, why: `It's a trade, not a pure win.` },
          { text: `Sometimes, if Theo values what the extra money buys over the time` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the better way to compare jobs.`,
        tiles: [`Pay`, `per`, `hour`, `of`, `your`, `life`],
        distractors: [`work`],
      },
      {
        kind: `sortGroups`,
        prompt: `More control or less?`,
        groups: [`More control`, `Less control`],
        items: [
          { text: `A shorter commute for slightly less pay`, group: 0 },
          { text: `A bonus that requires weekend calls`, group: 1 },
          { text: `Remote work two days a week`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: work out your pay per hour of your life: take-home pay divided by all the hours work takes, including commute and after-hours messages.`,
    starters: [`My take-home pay per week:...`, `Hours work really takes:...`, `Pay per hour of my life:...`],
  },
  deepen: {
    title: `The hidden hours`,
    summary: `When people compare jobs they look at salary and maybe hours. They rarely count the commute, the evening emails, the Sunday-night dread, or the cost of paying for things they no longer have time to do themselves. Count them, and many "better" jobs turn out to pay about the same, or less, per hour of your life.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 7 (more income doesn't mean more control; work that takes over life). Theo's offers and Victor's quote are Teyro's.`,
};

export default lesson;

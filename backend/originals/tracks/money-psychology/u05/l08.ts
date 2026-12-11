import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 8 — need less: saving is the gap between your ego and your income. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Need Less`,
  summary: `You can grow your savings by earning more, or by needing less. Needing less is faster, more in your control, and it compounds too.`,
  minutes: 12,
  outcomes: [
    `See saving as the gap between income and ego`,
    `Lower your needs without lowering your life`,
    `Make a raise go to savings, not lifestyle`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Widening the gap`,
      steps: [
        { title: `1. See the gap`, body: `Savings = income − spending. You can widen the gap from either side. Most people only ever try the income side.` },
        { title: `2. Lower the floor`, body: `Find the costs you pay every month without thinking: subscriptions, upgrades, the fancier version of things. Each cut is permanent saving, every month, forever.` },
        { title: `3. Hold the line on raises`, body: `When pay rises, keep living the same and send most of the raise to savings. Your floor stays low; your gap grows.` },
        { title: `4. Enjoy the room`, body: `A lower floor means you need less to feel safe. That's freedom you can feel, not just a number.` },
      ],
    },
    {
      kind: `compare`,
      title: `Two raises`,
      before: {
        label: `Jordan's $10,000 raise`,
        text: `Bigger flat, nicer car lease. Within six months his costs rose by $9,000 a year. Saving: almost unchanged. Floor: higher than ever.`,
      },
      after: {
        label: `Maya's $6,000 raise`,
        text: `Same flat, same habits. $400 a month (after tax) straight to saving. Her floor stayed put; her gap grew by $4,800 a year.`,
      },
      notes: [
        `Jordan got a bigger raise and ended up needing more. Maya got a smaller one and ended up freer.`,
      ],
    },
  ],
  apply: {
    scenario: `Needing less.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `The gap.`,
        template: `Savings = income minus [[1]].`,
        blanks: [[`spending`, `expenses`, `costs`]],
        distractors: [`taxes`, `debt`],
      },
      {
        kind: `mcq`,
        prompt: `Who ended up freer after their raise?`,
        options: [
          { text: `Jordan, because his raise was bigger`, why: `His costs ate almost all of it.` },
          { text: `Maya, because her floor stayed low and her gap grew` },
          { text: `Neither`, why: `Maya's gap grew $4,800 a year.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order the steps to widen the gap.`,
        lines: [`See the gap`, `Lower the floor`, `Hold the line on raises`, `Enjoy the room`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Maya saves $400 a month from her raise. How much is that a year, in dollars?`,
        answers: [`4800`, `4,800`, `$4,800`],
        placeholder: `Dollars`,
      },
      {
        kind: `sortGroups`,
        prompt: `Lowers the floor, or raises it?`,
        groups: [`Lowers it`, `Raises it`],
        items: [
          { text: `Cancelling an unused membership`, group: 0 },
          { text: `A bigger flat after a raise`, group: 1 },
          { text: `Keeping your phone an extra year`, group: 0 },
          { text: `A new car lease "because I can afford it now"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is cutting a monthly cost so powerful?`,
        options: [
          { text: `It saves money every month, forever` },
          { text: `It saves money once`, why: `A recurring cut saves every month.` },
          { text: `It's tax-free income`, why: `Not exactly the point.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan for his next raise. Which step raises his floor?`,
        lines: [`Keep my rent the same.`, `Send half the raise to saving.`, `Upgrade to a nicer car lease with the rest.`],
        bug: 2,
        fix: `Put the rest towards paying off my current car.`,
        explanation: `A new lease is a new permanent cost. The floor goes up.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to what their raise did.`,
        pairs: [
          [`Jordan`, `Raised his floor`],
          [`Maya`, `Widened her gap`],
          [`Victor at 44`, `Built a mansion-sized floor`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does a lower floor give you, beyond money?`,
        options: [
          { text: `A smaller life`, why: `Not if you cut waste and ego.` },
          { text: `More stress`, why: `Less, usually.` },
          { text: `Needing less to feel safe: freedom you can feel` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the raise rule.`,
        tiles: [`Live`, `the`, `same,`, `save`, `the`, `raise`],
        distractors: [`spend`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: decide now what happens to your next raise. Write the percentage that will go straight to saving.`,
    starters: [`Of my next raise, ...% goes to saving`],
  },
  deepen: {
    title: `Needing less compounds too`,
    summary: `Every permanent cut doesn't just save money once. It lowers how much you need every month for the rest of your life, which lowers how much you'd need saved to be free. A $100 a month cost removed means about $1,200 a year more saved, and one less $1,200 a year you'd ever need to fund. It works from both ends.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 10 (savings = gap between ego and income; you can build savings by spending less; lifestyle inflation). Jordan and Maya's raises are Teyro's.`,
};

export default lesson;

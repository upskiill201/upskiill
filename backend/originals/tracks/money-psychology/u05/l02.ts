import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 2 — wealth is what you didn't buy: spending to show money is the fastest way to have less. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Wealth Is What You Didn't Buy`,
  summary: `Spending money to show people how much money you have is the fastest way to have less money. It sounds obvious. Almost everyone does it anyway.`,
  minutes: 11,
  outcomes: [
    `Explain why showing money destroys it`,
    `See wealth as options you haven't used yet`,
    `Notice the "not bought" as a win`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The fastest way to have less`,
      html:
        `<p>Here's a rule that sounds too simple to need saying: <strong>spending money to show people how much money you have is the fastest way to have less money.</strong></p>` +
        `<p>Wealth is the option to buy something later that you haven't used yet. A savings account full of money is a bag of future choices: a career change, a house deposit, a year off, help for a parent. Every time you spend to impress, you swap one of those choices for a moment of being seen.</p>` +
        `<p>Nora had a line for it: "Every time I didn't buy something to impress somebody, I bought a little bit of my freedom instead."</p>` +
        `<p>The hard part is that "not buying" doesn't feel like anything. Nobody congratulates you for the car you didn't buy. So you have to learn to count it yourself.</p>`,
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Keep a "didn't buy" list. Write down each impulse you skipped and the price. Watch your invisible wealth grow.`,
    },
  ],
  apply: {
    scenario: `The money you didn't spend.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `Spending money to show people how much money you have is the fastest way to have [[1]] money.`,
        blanks: [[`less`]],
        distractors: [`more`, `no`],
      },
      {
        kind: `mcq`,
        prompt: `What is wealth, in options terms?`,
        options: [
          { text: `Things you've bought`, why: `Those are options used up.` },
          { text: `The choice to buy something later that you haven't used yet` },
          { text: `Your salary`, why: `That's income.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Option kept or option spent?`,
        groups: [`Option kept`, `Option spent`],
        items: [
          { text: `$5,000 still in savings`, group: 0 },
          { text: `A $5,000 watch for a work dinner`, group: 1 },
          { text: `Skipping an upgrade you don't need`, group: 0 },
          { text: `Upgrading so friends notice`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is "not buying" so hard to stick with?`,
        options: [
          { text: `It's illegal not to spend`, why: `No.` },
          { text: `It costs more`, why: `It costs nothing.` },
          { text: `It doesn't feel like anything, and nobody congratulates you` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Maya skips a $40 dinner out and a $260 handbag this week. How much goes on her "didn't buy" list, in dollars?`,
        answers: [`300`, `$300`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan to look successful. Which line is the fastest way to have less?`,
        lines: [`Save 15% of commission.`, `Buy a watch so clients think I'm doing well.`, `Keep my old phone another year.`],
        bug: 1,
        fix: `Let my work show clients I'm good.`,
        explanation: `Spending to show money is the fastest way to have less of it.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match what you skip to what you keep.`,
        pairs: [
          [`The car upgrade`, `A deposit on a home`],
          [`The status watch`, `Three months of runway`],
          [`The impress-them holiday`, `A year of investing`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did Nora say she bought each time she skipped something to impress?`,
        options: [
          { text: `A little bit of her freedom` },
          { text: `A new book`, why: `Her line was bigger than that.` },
          { text: `Nothing`, why: `She saw it as buying freedom.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the tip.`,
        tiles: [`Keep`, `a`, `didn't`, `buy`, `list`],
        distractors: [`wish`],
      },
      {
        kind: `sortGroups`,
        prompt: `Visible spending or invisible wealth?`,
        groups: [`Visible spending`, `Invisible wealth`],
        items: [
          { text: `A new kitchen to show guests`, group: 0 },
          { text: `A paid-off credit card`, group: 1 },
          { text: `Money growing quietly in a fund`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: start a "didn't buy" list today. Add one thing you skipped this week and its price.`,
    starters: [`Didn't buy:... ($...)`],
  },
  deepen: {
    title: `The quiet millionaire next door`,
    summary: `Studies of people who build real wealth over a lifetime keep finding the same surprise: many live in ordinary homes, drive ordinary cars and look nothing like the rich people on TV. Their wealth is invisible precisely because they didn't spend it on being visible.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 9 ("spending money to show people how much money you have is the fastest way to have less money"; wealth as options not yet taken). Teyro characters.`,
};

export default lesson;

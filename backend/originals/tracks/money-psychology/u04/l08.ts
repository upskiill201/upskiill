import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 8 — price purchases in freedom: how many free days does it cost? */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Buy Time, Not Things`,
  summary: `Maya turns prices into free days. The $62,000 car is 18 months of not working. The phone upgrade is ten days. Suddenly the choices look different.`,
  minutes: 12,
  outcomes: [
    `Convert any price into days of freedom`,
    `Compare things against time`,
    `Choose purchases you'd still make in free days`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `The free-days price tag`,
      steps: [
        { title: `1. Find your daily cost of living`, body: `Maya's good month costs $3,400. That's about $112 a day.` },
        { title: `2. Divide the price by it`, body: `A $1,100 phone upgrade ÷ $112 ≈ 10 days. Theo's $62,000 car ÷ his $95 a day ≈ 650 days, about 21 months.` },
        { title: `3. Ask the real question`, body: `"Would I give up 10 days of freedom for this phone?" Sometimes yes. Often no.` },
        { title: `4. Keep the ones that pass`, body: `This isn't about never spending. It's about spending on purpose, knowing what you're trading.` },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Every price is also a number of days you could live without working. Look at both.`,
    },
  ],
  apply: {
    scenario: `Free-days price tags.`,
    items: [
      {
        kind: `typeAnswer`,
        prompt: `Maya's daily cost is about $112. Roughly how many free days is a $560 weekend trip? (a number)`,
        answers: [`5`, `five`],
        placeholder: `Days`,
      },
      {
        kind: `orderLines`,
        prompt: `Order the steps.`,
        lines: [`Find your daily cost of living`, `Divide the price by it`, `Ask if it's worth those days`, `Keep the ones that pass`],
      },
      {
        kind: `mcq`,
        prompt: `About how many free days is Theo's $62,000 car, at $95 a day?`,
        options: [
          { text: `About 65 days`, why: `Ten times that.` },
          { text: `About 6,500 days`, why: `Ten times too many.` },
          { text: `About 650 days` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The idea.`,
        template: `Every price is also a number of [[1]] you could live without [[2]].`,
        blanks: [[`days`], [`working`, `work`]],
        distractors: [`dollars`, `spending`],
      },
      {
        kind: `sortGroups`,
        prompt: `Worth the days, for most people?`,
        groups: [`Often worth it`, `Often not worth it`],
        items: [
          { text: `A visit to a sick parent (3 days)`, group: 0 },
          { text: `A new phone when yours works fine (10 days)`, group: 1 },
          { text: `A course that raises your pay (8 days)`, group: 0 },
          { text: `A second streaming service you never watch (2 days a year)`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Is the free-days tag about never spending?`,
        options: [
          { text: `No: it's about spending on purpose, knowing the trade` },
          { text: `Yes: freedom always wins`, why: `Some things are worth the days.` },
          { text: `Yes: spending is bad`, why: `Spending isn't bad. Spending blindly is.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Maya's maths for a $1,100 phone. Which step is wrong?`,
        lines: [`My month costs $3,400.`, `So a day costs about $112.`, `$1,100 ÷ $112 is about 100 days.`],
        bug: 2,
        fix: `$1,100 ÷ $112 is about 10 days.`,
        explanation: `It's about 10 days, not 100.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the purchase to its free-days price (at $112 a day).`,
        pairs: [
          [`$1,120 phone`, `About 10 days`],
          [`$336 concert`, `About 3 days`],
          [`$3,360 holiday`, `About 30 days`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Theo sees the car as 21 months of freedom. What's a sensible next step?`,
        options: [
          { text: `Buy it anyway, today`, why: `He hasn't weighed it yet.` },
          { text: `Price a cheaper safe car and compare the days saved` },
          { text: `Never drive again`, why: `He needs a car for work.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question.`,
        tiles: [`Is`, `it`, `worth`, `those`, `days?`],
        distractors: [`dollars`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: work out your daily cost of living. Then price the next thing you want to buy in free days, and decide.`,
    starters: [`My daily cost:...`, `The thing I want costs ... days`, `My decision:...`],
  },
  deepen: {
    title: `Two currencies`,
    summary: `Prices are shown in dollars because that's how shops count. But you live in days. Learning to see both numbers on every price tag is one of the simplest habits for protecting your freedom, and it doesn't make spending joyless. It makes the spending you do choose feel more deliberate and more satisfying.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 7 and 8 (money's value as control over time; spending for others' admiration). The free-days tool is Teyro's practical framing.`,
};

export default lesson;

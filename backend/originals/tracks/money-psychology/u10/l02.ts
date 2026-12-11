import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 2 — less ego, more wealth. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Less Ego, More Wealth`,
  summary: `Two nurses at Maya's clinic earn the same. One spends to look successful. One doesn't care how she looks. Ten years apart, one has freedom and one has stuff.`,
  minutes: 11,
  outcomes: [
    `Explain how ego and saving pull against each other`,
    `Spot spending that's really about being seen`,
    `Shrink the gap between your ego and your income`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Kayla and Hana`,
      before: {
        label: `Kayla: spends to be seen`,
        text: `$72,000 a year. New car every three years, a flat in the "right" area, the latest phone. She looks like she's doing very well. She has $4,000 saved at 38.`,
      },
      after: {
        label: `Hana: doesn't need to be seen`,
        text: `$72,000 a year. Ten-year-old car, a flat she likes, a phone that works. Nobody's impressed. She has $210,000 saved at 38 and could take a year off tomorrow.`,
      },
      notes: [
        `Same income. The difference is how much they need others to see.`,
        `Savings are what's left after your ego takes its share.`,
      ],
    },
    {
      kind: `reading`,
      title: `The gap`,
      html:
        `<p>You met this in Chapter 5: wealth is what you don't see. Here's the habit behind it. Every dollar spent to look rich is a dollar that can't make you rich.</p>` +
        `<p>Lower your ego's demands and you raise your savings, without earning a dollar more. It's one of the few money levers almost everyone can pull.</p>`,
    },
  ],
  apply: {
    scenario: `Kayla and Hana.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Kayla and Hana earn the same. What makes the difference?`,
        options: [
          { text: `Hana got a big inheritance`, why: `Not in the story.` },
          { text: `Kayla works fewer hours`, why: `Same job, same pay.` },
          { text: `How much each needs others to see` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `Savings are what's left after your [[1]] takes its share.`,
        blanks: [[`ego`]],
        distractors: [`boss`, `rent`],
      },
      {
        kind: `sortGroups`,
        prompt: `Spending to be seen, or spending for yourself?`,
        groups: [`To be seen`, `For yourself`],
        items: [
          { text: `A new car every three years to look successful`, group: 0 },
          { text: `Good running shoes because you run every day`, group: 1 },
          { text: `A flat in the "right" area to impress`, group: 0 },
          { text: `A train trip to see your sister`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `How much had Hana saved at 38?`,
        options: [
          { text: `$210,000` },
          { text: `$4,000`, why: `That's Kayla.` },
          { text: `$72,000`, why: `That's their salary.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much had Kayla saved at 38, in dollars?`,
        answers: [`4000`, `4,000`, `$4,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's reasoning. Which line is ego talking?`,
        lines: [`I earn $3,200 a month after tax.`, `I need the $62,000 car so clients see I'm successful.`, `I want to save more.`],
        bug: 1,
        fix: `Clients care about my service, not my car.`,
        explanation: `That's spending to be seen, dressed up as a business reason.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the person to what their money bought.`,
        pairs: [
          [`Kayla`, `Looking successful`],
          [`Hana`, `A year off, any time`],
          [`Nora`, `A 14-year-old car and $2.4 million`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is lowering ego such a useful lever?`,
        options: [
          { text: `It's the only way to get rich`, why: `Not the only way.` },
          { text: `It raises savings without earning a dollar more` },
          { text: `It makes you popular`, why: `Often the opposite, at first.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's line.`,
        tiles: [`Less`, `ego,`, `more`, `wealth`],
        distractors: [`stuff`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how ego drains savings.`,
        lines: [`A raise comes in`, `Ego asks for a bigger show`, `Spending rises to match`, `Savings stay the same`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: find one regular cost that's mostly about being seen. Cut or shrink it, and send that money to savings.`,
    starters: [`The cost:...`, `I'll shrink it to...`],
  },
  deepen: {
    title: `Nobody is watching as closely as you think`,
    summary: `Psychologists have found that people greatly overestimate how much others notice them, from their clothes to their mistakes. The audience for your car, your phone and your flat is mostly in your head. That makes the ego's spending even less worth it.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 10 and ch. 19 (less ego, more wealth; savings = gap between ego and income). Kayla and Hana are Teyro's.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 6 — you'll change more than you think (the end-of-history illusion). */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `The Future You`,
  summary: `At 18, Maya was certain she'd be a lawyer in New York. Ten years on, she's a physical therapist in Denver who hates big cities. Her money plan needs to expect that.`,
  minutes: 12,
  outcomes: [
    `Explain why people underestimate how much they'll change`,
    `See how that trips up long-term money plans`,
    `Plan for a future you who wants different things`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The five-year letters`,
      beats: [
        { speaker: `narrator`, text: `In Nora's notebook, Maya finds a habit: every five years, Nora wrote down what she wanted from life. Then, five years later, she read it back.` },
        { speaker: `narrator`, text: `Age 30: "Move to Florida. Open a diner." Age 35: "Florida's too hot. Diner's too much work. Stay in Dayton." Age 45: "Travel the world." Age 50: "Turns out I like home. Train trips are plenty."` },
        { speaker: `narrator`, text: `Under the last one: "Every time, I was sure. Every time, I changed. So I never locked my money into one future."` },
        { speaker: `narrator`, text: `Maya laughs. At 18 she was certain she'd be a lawyer in New York. Theo, at 16, swore he'd be a pro skateboarder. Neither happened, and neither of them minds.` },
      ],
      choice: {
        prompt: `What did Nora learn from her five-year letters?`,
        options: [
          { text: `That she was bad at making decisions`, outcome: `Her decisions were fine. She just kept changing, like everyone.` },
          { text: `That she'd change, so her money shouldn't be locked into one future`, outcome: `That's it. If you know you'll change, you keep your money flexible.`, best: true },
          { text: `That planning is useless`, outcome: `She planned constantly. She just made her plans flexible.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The illusion that we're finished`,
      html:
        `<p>Psychologists have found that people of every age admit they changed a lot over the past ten years, yet expect to change very little over the next ten. It's called the <strong>end-of-history illusion</strong>: we think who we are now is who we'll always be.</p>` +
        `<p>It's a problem for money because long-term plans are made by today's you and lived by a future you who may want something quite different. A 20-year commitment chosen by an 18-year-old can feel like a trap at 30.</p>`,
    },
  ],
  apply: {
    scenario: `The five-year letters.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What is the end-of-history illusion?`,
        options: [
          { text: `Thinking history is over`, why: `It's about ourselves, not history books.` },
          { text: `Expecting to change very little in the future, despite having changed a lot in the past` },
          { text: `Forgetting the past`, why: `People remember changing; they just don't expect more.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order Nora's five-year letters.`,
        lines: [`30: Move to Florida, open a diner`, `35: Stay in Dayton`, `45: Travel the world`, `50: Train trips are plenty`],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's conclusion.`,
        template: `Every time, I was [[1]]. Every time, I [[2]].`,
        blanks: [[`sure`, `certain`], [`changed`]],
        distractors: [`wrong`, `stayed`],
      },
      {
        kind: `sortGroups`,
        prompt: `Flexible for a future you, or locked in?`,
        groups: [`Flexible`, `Locked in`],
        items: [
          { text: `Savings you can use for any goal`, group: 0 },
          { text: `A huge loan for a career you chose at 18`, group: 1 },
          { text: `A broad fund you can sell any time`, group: 0 },
          { text: `A 30-year commitment based on today's dream`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is the illusion a problem for money plans?`,
        options: [
          { text: `Today's you makes the plan, but a different future you has to live with it` },
          { text: `It makes people save too much`, why: `It's about being locked in, not saving too much.` },
          { text: `It isn't a problem`, why: `It can trap people in old plans.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Every how many years did Nora write down what she wanted? (a number)`,
        answers: [`5`, `five`],
        placeholder: `Years`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan at 23. Which line assumes he'll never change?`,
        lines: [`Save some cash for whatever comes.`, `Sign a 10-year contract for a boat because I'll always love fishing.`, `Invest a little each month.`],
        bug: 1,
        fix: `Rent a boat when I want one, and see if I still love it in five years.`,
        explanation: `Ten years is a long time to bet that today's passion will last.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the future they were sure about.`,
        pairs: [
          [`Maya at 18`, `Lawyer in New York`],
          [`Theo at 16`, `Pro skateboarder`],
          [`Nora at 30`, `A diner in Florida`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Is the answer to stop planning?`,
        options: [
          { text: `Yes, plans are pointless`, why: `Nora planned constantly.` },
          { text: `Yes, just live for today`, why: `That ignores the future you completely.` },
          { text: `No: plan, but keep plans flexible enough for a future you` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reminder.`,
        tiles: [`You'll`, `change`, `more`, `than`, `you`, `think`],
        distractors: [`less`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write what you wanted from life five years ago. How much has it changed? Write one money commitment you'd rethink knowing you'll change again.`,
    starters: [`Five years ago I wanted...`, `A commitment I'd rethink:...`],
  },
  deepen: {
    title: `Everyone thinks they're done changing`,
    summary: `In studies, 20-year-olds, 40-year-olds and 60-year-olds all report big changes in their values and tastes over the past decade, and all predict small changes over the next one. Every age group is wrong in the same way. Knowing that about yourself is a small superpower for long-term planning.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 14 (people underestimate how much they'll change; the end-of-history illusion; long-term plans made by one self and lived by another). Nora's letters are Teyro's.`,
};

export default lesson;

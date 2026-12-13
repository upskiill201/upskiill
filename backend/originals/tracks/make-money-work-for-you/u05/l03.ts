import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 3 — two dads, two scoreboards: government rewarded for spending, business for efficiency. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Two Dads, Two Scoreboards`,
  summary: `Leo's dad ran a big government department. Mr. Grant ran his own companies. Both worked hard and both were respected. But they were measured on opposite scoreboards, and that difference explains a lot about where tax money goes.`,
  minutes: 11,
  outcomes: [
    `Explain how government and business measure success differently`,
    `Say why government budgets tend to grow, in Mr. Grant's view`,
    `Recognise both dads' valid points`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Opposite scoreboards`,
      before: {
        label: `Leo's dad: government`,
        text: `"He gets paid to spend money and hire people." The bigger his organisation, the more respected it is. Fail to spend this year's budget, and you risk losing it next year. Nobody rewards you for being efficient.`,
      },
      after: {
        label: `Mr. Grant: business`,
        text: `"The fewer people I hire and the less money I spend, the more I'm respected by my investors." Excess money is rewarded. Efficiency is applauded.`,
      },
      notes: [
        `Mr. Grant: "As the government grows, more and more tax dollars are needed to support it."`,
        `Leo's dad sincerely believed government should help people. He and Leo's mother even worked for the Peace Corps, training volunteers.`,
        `"Both sides had valid points," Leo writes.`,
      ],
    },
  ],
  apply: {
    scenario: `Two scoreboards.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Which scoreboard rewards it?`,
        groups: [`Government (Leo's dad)`, `Business (Mr. Grant)`],
        items: [
          { text: `Spending the whole budget`, group: 0 },
          { text: `Spending less and keeping the excess`, group: 1 },
          { text: `A bigger department`, group: 0 },
          { text: `Fewer people doing more`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happens to a government department that doesn't spend its budget, according to Leo?`,
        options: [
          { text: `It's rewarded for efficiency`, why: `He said the opposite.` },
          { text: `It risks losing that money in the next budget` },
          { text: `It gets a bonus`, why: `Not in his telling.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Mr. Grant on growth.`,
        template: `As the government grows, more and more tax [[1]] are needed to support it.`,
        blanks: [[`dollars`, `money`]],
        distractors: [`workers`, `laws`],
      },
      {
        kind: `mcq`,
        prompt: `What did Leo's dad sincerely believe?`,
        options: [
          { text: `That government should help people` },
          { text: `That taxes punish producers`, why: `That's Mr. Grant.` },
          { text: `That money is power`, why: `That's Mr. Grant too.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Which volunteer programme did Leo's dad and Leo's mother work for? (two words)`,
        answers: [`peace corps`, `the peace corps`],
        placeholder: `Two words`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build how Leo's dad was paid, in Mr. Grant's words.`,
        tiles: [`He`, `gets`, `paid`, `to`, `spend`, `money`, `and`, `hire`, `people.`],
        distractors: [`save`],
      },
      {
        kind: `mcq`,
        prompt: `Who respected Mr. Grant more when he spent less?`,
        options: [
          { text: `The government`, why: `His investors.` },
          { text: `His employees`, why: `His investors.` },
          { text: `His investors` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Which line misreads this lesson?`,
        lines: [`Government and business are measured on different scoreboards.`, `Mr. Grant said Leo's dad was wrong about everything.`, `Leo says both sides had valid points.`],
        bug: 1,
        fix: `Leo says both dads had valid points.`,
        explanation: `He found the capitalist view made more financial sense, but didn't dismiss Leo's dad.`,
      },
      {
        kind: `orderLines`,
        prompt: `How budgets grow, in Mr. Grant's view.`,
        lines: [`Spend this year's budget`, `Ask for more next year`, `Hire more people`, `Need more tax money`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each dad to his scoreboard.`,
        pairs: [
          [`Leo's dad`, `Respected for a bigger organisation`],
          [`Mr. Grant`, `Respected for spending less`],
          [`Both`, `Hardworking and influential`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: which scoreboard do you use at home? Do you feel successful when you spend more, or when you need less? Write one example.`,
    starters: [`At home I tend to feel successful when...`, `An example:...`],
  },
  deepen: {
    title: `Hard to know whom to believe`,
    summary: `Leo went to work for one of the biggest capitalists in town and came home to a father who was a prominent government leader. "It was not easy to know which dad to believe." The history of taxes, and the corporation, tipped him toward Mr. Grant's view. The corporation is next.`,
  },
  notes: `Source: source book, Lesson 4: Mr. Grant on government bureaucrat vs capitalist ("he gets paid to spend money and hire people", "the fewer people I hire and the less money I spend, the more I am respected by my investors"), "as the government grows, more and more tax dollars are needed", government ideal of avoiding excess money and losing unspent budgets, business rewarded for efficiency, Leo's dad's belief in helping people, JFK and the Peace Corps, "both sides had valid points". Retold in our own words.`,
};

export default lesson;

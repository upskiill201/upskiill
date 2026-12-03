import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 8 — the four technical skills of financial IQ. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `The Four Pillars`,
  summary: `Robert calls it financial IQ, and says it isn't one talent but four skills working together. Have all four and he says it's like the difference between walking and flying.`,
  minutes: 12,
  outcomes: [
    `Name the four skills of financial IQ`,
    `Match real situations to the skill they need`,
    `Pick the pillar you need most`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Financial IQ`,
      text: `Financial IQ is made up of four areas. Accounting: financial literacy, the ability to read numbers. Investing: the science of money making money. Understanding markets: the science of supply and demand. The law: tax advantages and protection, wrapped around the other three.`,
      hotspots: [
        { phrase: `Accounting`, note: `Reading financial statements so you can spot the strengths and weaknesses of any business. "The more money you are responsible for, the more accuracy is required."` },
        { phrase: `Investing`, note: `Strategies and formulas for making money make money: the creative side.` },
        { phrase: `Understanding markets`, note: `Supply and demand, plus the emotional side of markets. Does this investment make sense in today's conditions?` },
        { phrase: `The law`, note: `Tax advantages and protection from lawsuits. Robert compares someone who uses them to an employee as "the difference between someone walking and someone flying".` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Accounting, investing, markets, law: together they make financial IQ.`,
    },
  ],
  apply: {
    scenario: `The four pillars.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Robert's four pillars, in the order he lists them.`,
        lines: [`Accounting`, `Investing`, `Understanding markets`, `The law`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each pillar to its definition.`,
        pairs: [
          [`Accounting`, `Reading the numbers`],
          [`Investing`, `Money making money`],
          [`Markets`, `Supply and demand`],
          [`Law`, `Tax advantages and protection`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Which pillar does this situation need most?`,
        groups: [`Accounting`, `Markets`],
        items: [
          { text: `Checking whether a rental's income beats its costs`, group: 0 },
          { text: `Noticing more people want to rent near a new factory`, group: 1 },
          { text: `Reading a company's income statement`, group: 0 },
          { text: `Seeing prices fall because everyone's selling in a panic`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say the law pillar is like, compared with being an employee?`,
        options: [
          { text: `Walking vs running`, why: `He said flying.` },
          { text: `Walking vs flying` },
          { text: `Sitting vs standing`, why: `He said flying.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Investing, in Robert's words.`,
        template: `Investing is the science of money making [[1]].`,
        blanks: [[`money`]],
        distractors: [`friends`, `noise`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many pillars of financial IQ does Robert name? (a number)`,
        answers: [`4`, `four`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Leo thinks he's ready to invest. Which belief is missing a pillar?`,
        lines: [`I can read a balance sheet.`, `I don't need to know anything about supply and demand.`, `I'll learn the tax rules for property.`],
        bug: 1,
        fix: `I'll learn how the market for this asset works.`,
        explanation: `Understanding markets is one of the four. Without it, a good-looking deal can be badly timed.`,
      },
      {
        kind: `mcq`,
        prompt: `Which pillar did Robert call "financial literacy"?`,
        options: [
          { text: `Accounting` },
          { text: `Law`, why: `Accounting.` },
          { text: `Markets`, why: `Accounting.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line about accuracy.`,
        tiles: [`The`, `more`, `money`, `you`, `manage,`, `the`, `more`, `accuracy`, `you`, `need.`],
        distractors: [`luck`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say great wealth needs?`,
        options: [
          { text: `One pillar mastered completely`, why: `He said the combination.` },
          { text: `A lucky break`, why: `He said the combination of skills.` },
          { text: `The combination of all four skills` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: score yourself 1 to 10 on each pillar. Pick the lowest one and write one way you'll start learning it this month.`,
    starters: [`Accounting: /10, Investing: /10, Markets: /10, Law: /10`, `My weakest pillar is...`, `This month I'll...`],
  },
  deepen: {
    title: `Synergy`,
    summary: `Robert says financial IQ is the synergy of many skills. A corporation wrapped around the technical skills of accounting, investing and markets, he writes, "can contribute to explosive growth". The pillars come back in Chapter 6, where he uses them to invent money out of a depressed property market.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lessons 4–5: financial IQ made of four areas — accounting (financial literacy, reading numbers, "the more money you are responsible for, the more accuracy is required"), investing ("money making money"), understanding markets (supply and demand, technical and fundamental), the law (tax advantages and protection from lawsuits; "the difference between someone walking and someone flying"); synergy; the combination amplifying financial intelligence. Retold in our own words.`,
};

export default lesson;

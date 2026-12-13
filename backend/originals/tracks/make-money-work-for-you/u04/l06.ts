import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 6 — buy what you love: "If you don't love it, you won't take care of it." */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Buy What You Love`,
  summary: `Leo's dad told Leo to find a safe job. Mr. Grant told him to start buying assets he loved. Why does love matter for something as cold as an investment? Mr. Grant had a one-line answer.`,
  minutes: 12,
  outcomes: [
    `Explain why Mr. Grant said to buy assets you love`,
    `Describe Leo's two strategies: real estate and small stocks`,
    `Match an asset type to the kind of person who'd care for it`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `The best investment is whatever everyone else is buying.`, isFact: false, explain: `Mr. Grant said buy what you love and understand. Following the crowd is the opposite.` },
        { text: `If you don't love an asset, you won't take care of it.`, isFact: true, explain: `Mr. Grant's exact words. Problems will come; love is what keeps you from giving up on the asset when they do.` },
        { text: `Small, young companies are risky, and Leo admits it.`, isFact: true, explain: `"Many people are afraid of small-cap companies and call them risky, and they are." But the risk shrinks if you love it, understand it and know the game.` },
        { text: `You should buy real estate even if you hate buildings.`, isFact: false, explain: `"For people who hate real estate, they shouldn't buy it."` },
      ],
    },
    {
      kind: `reading`,
      title: `What Leo loves`,
      html:
        `<p>Leo collects real estate "simply because I love buildings and land". He loves shopping for them and could look at them all day. When problems come, they're never bad enough to change his love for it.</p>` +
        `<p>He also loves the stock of small companies, especially start-ups, because he's an entrepreneur, not a corporate person. He worked at big organisations (an oil company, the Marine Corps, Copyline) and enjoyed it, but "deep down I am not a company man. I like starting companies, not running them."</p>` +
        `<p>His two strategies, in his words: with small companies, be out of the stock in about a year. With real estate, start small and keep trading up for bigger properties, delaying tax on the gains. He generally held a property for less than seven years.</p>`,
    },
  ],
  apply: {
    scenario: `Assets you love.`,
    items: [
      {
        kind: `tapBuild`,
        prompt: `Build Mr. Grant's line.`,
        tiles: [`If`, `you`, `don't`, `love`, `it,`, `you`, `won't`, `take`, `care`, `of`, `it.`],
        distractors: [`buy`],
      },
      {
        kind: `mcq`,
        prompt: `What did Leo's dad encourage Leo to find?`,
        options: [
          { text: `Assets he loved`, why: `That was Mr. Grant.` },
          { text: `A safe job` },
          { text: `A rich wife`, why: `That's not what happened.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the asset they'd care for.`,
        pairs: [
          [`Loves buildings and land`, `Real estate`],
          [`Loves start-ups`, `Small company shares`],
          [`Loves writing songs`, `Music royalties`],
          [`Loves fixing machines`, `Vending or laundry machines`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Leo's real estate strategy.`,
        template: `Start [[1]] and keep trading up for bigger properties.`,
        blanks: [[`small`]],
        distractors: [`big`, `late`],
      },
      {
        kind: `mcq`,
        prompt: `What did Leo say about his small-company stock strategy?`,
        options: [
          { text: `Hold forever`, why: `He said out in about a year.` },
          { text: `Buy only large companies`, why: `He loves small ones.` },
          { text: `Be out of the stock in about a year` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Leo generally held a property for less than how many years? (a number)`,
        answers: [`7`, `seven`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Tia's plan for her first asset. Which line breaks Mr. Grant's advice?`,
        lines: [`I love food, so I'll learn about owning a small café space.`, `My cousin says crypto is hot, so I'll buy some though I don't understand it.`, `I'll study the numbers before I commit.`],
        bug: 1,
        fix: `I'll put money only into things I love and understand.`,
        explanation: `Mr. Grant's risk-shrinker is loving it, understanding it and knowing the game.`,
      },
      {
        kind: `mcq`,
        prompt: `How can a risky investment become less risky, according to Leo?`,
        options: [
          { text: `If you love it, understand it and know the game` },
          { text: `If a friend recommends it`, why: `That's noise, not knowledge.` },
          { text: `If you buy a lot of it`, why: `That raises the risk.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Good reason to buy, or bad reason?`,
        groups: [`Good reason`, `Bad reason`],
        items: [
          { text: `I understand it and enjoy studying it`, group: 0 },
          { text: `It was on the news today`, group: 1 },
          { text: `I'd happily handle its problems`, group: 0 },
          { text: `Everyone at work bought it`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did Leo call himself "not a company man"?`,
        options: [
          { text: `He hated his jobs`, why: `He enjoyed them.` },
          { text: `He likes starting companies, not running them` },
          { text: `He was fired`, why: `He resigned to learn new skills.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: list three things you could happily study for hours. For each, write one kind of asset connected to it.`,
    starters: [`1. I love... connected asset:...`, `2.`, `3.`],
  },
  deepen: {
    title: `Love and problems`,
    summary: `Every asset has bad days: tenants leave, shares fall, machines break. Mr. Grant's point was that love is what keeps you from selling in a panic or neglecting it. Leo says the problems of real estate never got bad enough to change his love for it, which is exactly why he kept going and kept growing.`,
  },
  notes: `Source: source book, Lesson 3: Leo's dad's safe job vs Mr. Grant's "begin acquiring assets that I loved", "if you don't love it, you won't take care of it", Leo's love of buildings and land, "for people who hate real estate, they shouldn't buy it", small-cap/start-up stocks ("risky, and they are", risk diminished if you love it, understand it and know the game), not a company man (Harbor Oil, Marine Corps, Copyline), out of small stocks in a year, real estate start small and trade up to delay taxes, holding under seven years. Retold in our own words.`,
};

export default lesson;

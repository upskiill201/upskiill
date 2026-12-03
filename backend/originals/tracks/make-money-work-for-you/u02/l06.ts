import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 6 — the three cash-flow patterns: poor, middle class, rich, played on one statement. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Three Patterns`,
  summary: `Rich dad drew three pictures: how money moves through a poor person's life, a middle-class life, and a rich one. Watch one person move through all three, and see the one line that changes everything.`,
  minutes: 13,
  outcomes: [
    `Describe the poor, middle-class and rich cash-flow patterns`,
    `Spot which pattern a statement shows`,
    `Explain what the rich pattern has that the others don't`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `One life, three patterns`,
      owner: `Alex, over twenty years`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary`, amount: 2400 },
        { section: `expenses`, label: `Taxes`, amount: 400 },
        { section: `expenses`, label: `Rent`, amount: 900 },
        { section: `expenses`, label: `Food`, amount: 500 },
        { section: `expenses`, label: `Transport and clothes`, amount: 600 },
      ],
      moves: [
        {
          prompt: `This is rich dad's "poor" pattern: a job, a salary, and every dollar out the door on living costs. Nothing on the balance sheet. Alex gets promoted. What does the middle-class pattern look like?`,
          options: [
            { text: `Bigger salary, then a mortgage, car loan, cards and a school loan`, changes: [{ section: `income`, label: `Salary`, amount: 2600 }, { section: `expenses`, label: `Taxes`, amount: 700 }, { section: `expenses`, label: `Rent`, amount: -900 }, { section: `expenses`, label: `Mortgage payment`, amount: 1400 }, { section: `expenses`, label: `Car, card and school loan payments`, amount: 900 }, { section: `expenses`, label: `Transport and clothes`, amount: 500 }, { section: `liabilities`, label: `Mortgage`, amount: 280000 }, { section: `liabilities`, label: `Car, card and school loans`, amount: 40000 }], note: `That's rich dad's middle-class picture. More income, and liabilities on the balance sheet that the middle class think are assets. Cash flow grew a little; the debts grew a lot.`, best: true },
          ],
        },
        {
          prompt: `Now the rich pattern. Rich dad's drawing had income from rent, dividends, interest and royalties, and a balance sheet full of real estate, stocks, bonds, notes and intellectual property. Alex starts buying assets with the extra.`,
          options: [
            { text: `Buy a rental, dividend stocks and a small note over the years`, changes: [{ section: `assets`, label: `Rental property`, amount: 150000 }, { section: `assets`, label: `Stocks and bonds`, amount: 60000 }, { section: `income`, label: `Rental income`, amount: 700, passive: true }, { section: `income`, label: `Dividends and interest`, amount: 300, passive: true }], note: `There it is: income that comes from the asset column, not from Alex's job. That's the line the poor and middle-class pictures never have.`, best: true },
          ],
        },
        {
          prompt: `Look at all three stages. What does the rich pattern have that the other two never did?`,
          options: [
            { text: `A bigger salary`, changes: [], note: `The salary stopped growing after the promotion. The difference is the second box.` },
            { text: `Income flowing up from the asset column`, changes: [], note: `Exactly. Poor: income from work, spent. Middle class: income from work, plus debts. Rich: income from assets.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `The rich buy assets. The poor only have expenses. The middle class buy liabilities they think are assets.`,
    },
  ],
  apply: {
    scenario: `The three patterns.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each pattern to its picture.`,
        pairs: [
          [`Poor`, `Salary in, living costs out, nothing kept`],
          [`Middle class`, `Salary in, loan payments out, debts piling up`],
          [`Rich`, `Rent, dividends and royalties flowing in`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Which pattern's income?`,
        groups: [`Poor or middle class`, `Rich`],
        items: [
          { text: `Salary from a job`, group: 0 },
          { text: `Rental income`, group: 1 },
          { text: `Overtime pay`, group: 0 },
          { text: `Royalties`, group: 1 },
          { text: `Dividends`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's summary.`,
        template: `The rich buy [[1]]. The poor only have [[2]]. The middle class buy liabilities they think are assets.`,
        blanks: [[`assets`], [`expenses`]],
        distractors: [`houses`, `jobs`],
      },
      {
        kind: `mcq`,
        prompt: `On Alex's statement, what did the promotion mainly add to the balance sheet?`,
        options: [
          { text: `Assets`, why: `It added debts: mortgage, car, cards, school loan.` },
          { text: `Liabilities` },
          { text: `Nothing`, why: `It added a lot, all on the wrong side.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `On Alex's final statement, how much money a month was working for Alex? (a number)`,
        answers: [`1000`, `$1000`, `1,000`, `$1,000`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `A couple describes their finances. Which line shows the middle-class pattern?`,
        lines: [`We both earn good salaries.`, `Our biggest asset is our house.`, `We want income from assets one day.`],
        bug: 1,
        fix: `Our house is where we live; it costs us every month.`,
        explanation: `Treating the home as the main asset is rich dad's middle-class picture exactly.`,
      },
      {
        kind: `mcq`,
        prompt: `Which assets did rich dad draw in the rich person's balance sheet?`,
        options: [
          { text: `Real estate, stocks, bonds, notes and intellectual property` },
          { text: `A big house, a car and a boat`, why: `Those take money out.` },
          { text: `Cash in a current account only`, why: `His list was income-producing assets.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Alex's journey, in order.`,
        lines: [`Salary, all spent`, `Promotion and a mortgage`, `Loans on top`, `First asset bought`, `Income from assets`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the middle-class mistake.`,
        tiles: [`They`, `buy`, `liabilities`, `they`, `think`, `are`, `assets.`],
        distractors: [`never`],
      },
      {
        kind: `mcq`,
        prompt: `The rich pattern still has a mortgage and some loans. Why isn't that the same as the middle class?`,
        options: [
          { text: `Rich people's loans are interest-free`, why: `That's not the point.` },
          { text: `They don't pay them`, why: `They pay them.` },
          { text: `Their asset column brings in income to pay them` },
        ],
        answer: 2,
        explanation: `Rich dad's rich picture still had a mortgage, consumer loans and credit cards. The difference is the income flowing up from assets.`,
      },
    ],
  },
  reflect: {
    prompt: `Money move: which of the three pictures looks most like your money today: poor, middle class or rich? Write the one line you'd need to add to move to the next picture.`,
    starters: [`My statement looks most like the... pattern`, `The line I need to add:...`],
  },
  deepen: {
    title: `Oversimplified, on purpose`,
    summary: `Robert admits the drawings are oversimplified: everyone needs food, shelter and clothes. But they show the flow of cash through a poor, middle-class and wealthy life, and the flow is what tells you how someone handles money. That's why he starts there, before any numbers.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: the cash-flow patterns of a poor person (salary → taxes, rent, food, transportation, clothes), middle class (taxes, mortgage, car, credit card and school loan payments; liabilities: mortgage, car loans, credit card debt, school loans), and rich person (rental income, dividends, interest, royalties; real estate, stocks, bonds, notes, intellectual property, still with mortgage and loans); "the rich buy assets, the poor only have expenses, the middle class buy liabilities they think are assets"; "oversimplified". Alex's numbers are our worked example. Retold in our own words.`,
};

export default lesson;

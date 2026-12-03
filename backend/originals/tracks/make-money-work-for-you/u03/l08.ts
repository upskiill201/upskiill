import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 8 — why the rich get richer and why the middle class struggle. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Why the Rich Get Richer`,
  summary: `It's not a conspiracy, Robert says. It's a loop. One loop keeps feeding the asset column; the other keeps feeding the expense column. And when a deal of a lifetime comes along, only one of them can say yes.`,
  minutes: 12,
  outcomes: [
    `Explain the reinvestment loop that makes the rich richer`,
    `Explain why the middle class has to "play it safe"`,
    `Say why some investments are risky for one person and not another`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two loops`,
      before: {
        label: `Why the middle class struggle`,
        text: `Income comes mainly from salary. As wages rise, taxes rise. Expenses rise in step with pay. The home is treated as the main asset. Retirement depends on a fund or the state. One job loss away from trouble.`,
      },
      after: {
        label: `Why the rich get richer`,
        text: `The asset column produces more than enough to cover expenses. The extra goes back into the asset column. The column grows, so the income it pays grows. Repeat.`,
      },
      notes: [
        `"The rich get richer" is a loop, not a mystery: assets pay, payments buy assets.`,
        `The middle class "play it safe" because their position is shaky: balance sheets full of liabilities, and one source of income.`,
      ],
    },
    {
      kind: `reading`,
      title: `Too busy for the deal of a lifetime`,
      html:
        `<p>Average middle-class people, Robert says, are too busy working to pay taxes and mortgages, save for college and pay off cards. They don't have time to study investing, so they rely on fund managers and on being "diversified".</p>` +
        `<p>The real tragedy: <strong>it's the lack of early financial education that creates the risk.</strong> Their only income is a paycheck, their livelihood depends entirely on an employer, and when a genuine "deal of a lifetime" comes along, they can't take it. They're working too hard, taxed to the max and loaded with debt.</p>` +
        `<p>Build the asset column first, keep liabilities and expenses down, and in time the base is deep enough to take bigger swings, investments the middle class call "too risky". <strong>"The investment is not risky for the financially literate."</strong></p>`,
    },
  ],
  apply: {
    scenario: `Two loops.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The rich-get-richer loop.`,
        lines: [`Assets pay income`, `Income covers expenses`, `The extra buys more assets`, `Bigger asset column, bigger income`],
      },
      {
        kind: `mcq`,
        prompt: `Why do the middle class have to "play it safe", according to Robert?`,
        options: [
          { text: `Their finances are shaky: liabilities and one income` },
          { text: `Safe investments always pay best`, why: `He says the opposite.` },
          { text: `The law requires it`, why: `It's their position, not the law.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Which loop?`,
        groups: [`Middle-class struggle`, `Rich get richer`],
        items: [
          { text: `Raise, bigger mortgage`, group: 0 },
          { text: `Rent, reinvested in another property`, group: 1 },
          { text: `Home counted as the main asset`, group: 0 },
          { text: `Dividends buying more shares`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on risk.`,
        template: `The investment is not risky for the financially [[1]].`,
        blanks: [[`literate`]],
        distractors: [`lucky`, `rich`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say really creates the middle-class risk?`,
        options: [
          { text: `The stock market`, why: `He said lack of education.` },
          { text: `The rich`, why: `Not the rich.` },
          { text: `The lack of early financial education` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `When a great investment comes, Robert says the middle class can't take the "deal of a ______". (one word)`,
        answers: [`lifetime`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Rob's plan. Which step keeps him on the middle-class loop?`,
        lines: [`Keep expenses and liabilities low.`, `Each raise, move to a bigger home.`, `Send extra cash flow back into assets.`],
        bug: 1,
        fix: `Each raise, buy another asset.`,
        explanation: `Raises into a bigger house are the middle-class loop: expenses rising with pay.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reason the rich get richer.`,
        tiles: [`The`, `extra`, `goes`, `back`, `into`, `the`, `asset`, `column.`],
        distractors: [`expense`],
      },
      {
        kind: `mcq`,
        prompt: `Why can a rich person take investments the middle class call "too risky"?`,
        options: [
          { text: `They don't care about losing`, why: `Nobody likes losing.` },
          { text: `A deep asset base and the knowledge to judge the deal` },
          { text: `The rules are different for them`, why: `It's their foundation and education.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the habit to the loop it feeds.`,
        pairs: [
          [`Spending each raise`, `Expense column`],
          [`Reinvesting asset income`, `Asset column`],
          [`Relying on one paycheck`, `Fragile position`],
          [`Learning to judge deals`, `Lower risk`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: which loop are you on? Write one thing in your life that feeds the expense column automatically, and one thing you could set up to feed the asset column automatically.`,
    starters: [`Feeds my expense column automatically:...`, `Could feed my asset column automatically:...`],
  },
  deepen: {
    title: `Pensions and paychecks`,
    summary: `When Robert wrote the book, company pensions were being replaced by riskier personal retirement plans, and he warned that state pensions couldn't be relied on. His point wasn't about one country's system. It was that a life resting on one employer and one paycheck is the riskiest position of all, whatever it looks like from outside.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: "Why the Rich Get Richer" (asset column generates more than expenses, balance reinvested), "Why the Middle Class Struggle" (salary, taxes rise with wages, expenses rise with salary, home as primary asset), mutual funds and "diversified", lack of early financial education creating the risk, one paycheck and dependence on an employer, missing "deals of a lifetime", building a deep asset base before speculative investments, "the investment is not risky for the financially literate", pensions replaced by 401(k)s. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 4 — the two pages: income statement and balance sheet, and the arrows between them. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Two Pages`,
  summary: `Rich dad's whole money education fits on two simple drawings: one shows money coming in and going out, the other shows what you own and owe. The secret isn't either page. It's the arrows that connect them.`,
  minutes: 12,
  outcomes: [
    `Name the four boxes of rich dad's drawing`,
    `Explain how the income statement and balance sheet connect`,
    `Draw the arrows for an asset and for a liability`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Rich dad's drawing`,
      text: `The top page is the Income Statement: Income and Expenses, money in and money out. The bottom page is the Balance Sheet: Assets and Liabilities. An asset sends an arrow up into Income. A liability sends an arrow up into Expenses. The arrows are the cash flow, and the cash flow tells the story.`,
      hotspots: [
        { phrase: `Income Statement`, note: `Often called a profit-and-loss statement. It measures money in and money out over a month or a year.` },
        { phrase: `Balance Sheet`, note: `What you own and what you owe. It's meant to balance assets against liabilities.` },
        { phrase: `An asset sends an arrow up into Income`, note: `That's how you spot an asset: follow its arrow. It puts money in the income column.` },
        { phrase: `A liability sends an arrow up into Expenses`, note: `A loan, a car, a house you live in: each one shows up as a payment in expenses.` },
        { phrase: `the cash flow tells the story`, note: `Rich dad: "It's not the numbers, but what the numbers are telling you." Reading statements is looking for the plot.` },
      ],
    },
    {
      kind: `reading`,
      title: `Why the connection matters`,
      html:
        `<p>Many beginners don't know that the two pages are connected, Robert says, and it's vital to understand how.</p>` +
        `<p>Buy a rental flat: it appears on your balance sheet as an asset, and its rent appears on your income statement as income. Buy a car on credit: the loan appears on your balance sheet as a liability, and the payment appears every month in your expenses.</p>` +
        `<p>So every time you buy something, ask which way its arrow will point. <strong>Income or expenses?</strong> That's the whole skill.</p>`,
    },
  ],
  apply: {
    scenario: `Reading rich dad's two pages.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each box to what goes in it.`,
        pairs: [
          [`Income`, `Money coming in`],
          [`Expenses`, `Money going out`],
          [`Assets`, `Things that pay you`],
          [`Liabilities`, `What you owe`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which page is the income statement?`,
        options: [
          { text: `Assets and liabilities`, why: `That's the balance sheet.` },
          { text: `Income and expenses` },
          { text: `Savings and debt`, why: `Those are lines, not the page.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Where does its arrow point?`,
        groups: [`Into income`, `Into expenses`],
        items: [
          { text: `Rental flat with good tenants`, group: 0 },
          { text: `Mortgage on the house you live in`, group: 1 },
          { text: `Shares paying dividends`, group: 0 },
          { text: `Student loan`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on numbers.`,
        template: `It's not the numbers, but what the numbers are [[1]] you.`,
        blanks: [[`telling`]],
        distractors: [`costing`, `hiding`],
      },
      {
        kind: `orderLines`,
        prompt: `Follow a rental flat through the pages.`,
        lines: [`Buy the flat`, `It sits in Assets`, `Tenants pay rent`, `Rent lands in Income`],
      },
      {
        kind: `typeAnswer`,
        prompt: `What do the arrows on rich dad's drawing show? (two words)`,
        answers: [`cash flow`, `the cash flow`, `cashflow`],
        placeholder: `Two words`,
      },
      {
        kind: `findBug`,
        prompt: `Jo explains the drawing. Which line is wrong?`,
        lines: [`The income statement shows money in and out.`, `A car loan's arrow points into income.`, `A dividend share's arrow points into income.`],
        bug: 1,
        fix: `A car loan's arrow points into expenses.`,
        explanation: `The loan sits in liabilities and its payment comes out of expenses every month.`,
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert say beginners must understand how the two pages connect?`,
        options: [
          { text: `Because everything you own or owe shows up as money in or out` },
          { text: `Because accountants require it`, why: `It's about seeing where your money goes.` },
          { text: `Because the pages must be equal`, why: `It's the arrows that matter.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question to ask before any purchase.`,
        tiles: [`Which`, `way`, `will`, `its`, `arrow`, `point?`],
        distractors: [`price`],
      },
      {
        kind: `mcq`,
        prompt: `A phone on a two-year contract appears where?`,
        options: [
          { text: `Assets, with income`, why: `It pays you nothing.` },
          { text: `Income only`, why: `It's money out.` },
          { text: `Liabilities, with a payment in expenses` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: on paper, draw rich dad's two boxes, one above the other. Put your biggest monthly payment in expenses, and draw the arrow back down to whatever caused it.`,
    starters: [`My biggest monthly payment is...`, `It comes from (the liability):...`],
  },
  deepen: {
    title: `Like reading a story`,
    summary: `Rich dad compared it to reading words: "It's not the words, but the story the words are telling you." Numbers alone mean little, just like words out of context. Reading a statement is looking for the plot: where is the cash going? In about 80 percent of families, Robert says, the plot is hard work to get ahead, undone by buying liabilities instead of assets.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: the cash-flow drawings of an asset and a liability, income statement (profit-and-loss) and balance sheet, the relationship between them, arrows as cash flow, "it's not the numbers but what the numbers are telling you", "it's the story that counts", 80 percent of families. Retold in our own words.`,
};

export default lesson;

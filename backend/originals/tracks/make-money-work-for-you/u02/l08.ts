import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 8 — build your own statement: rich dad's drawing, filled in with your real numbers. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Build Your Statement`,
  summary: `You've read Robert's, Dana's, Alex's and Dr. Hale's. Now it's yours. Rich dad started the boys on simple drawings. Here's the same drawing, step by step, with your own numbers. Nobody sees it but you.`,
  minutes: 14,
  outcomes: [
    `Fill in your own income statement and balance sheet`,
    `Test every "asset" with rich dad's rule`,
    `Find your cash flow and your money-working-for-you number`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Your statement, in six steps`,
      steps: [
        { title: `1. Income`, body: `Write every source of money that comes in each month: salary, side work, rent, dividends. Mark the ones that come in even if you stop working.` },
        { title: `2. Expenses`, body: `Write every monthly cost: taxes, rent or mortgage, food, transport, phone, subscriptions, loan and card payments. Use last month's bank statement, not your memory.` },
        { title: `3. Assets`, body: `List what you own that puts money in your pocket. Then test each with rich dad's rule: is there an arrow up into income? If not, it doesn't go here.` },
        { title: `4. Liabilities`, body: `List everything you owe: car loan, student loan, cards, phone contracts, mortgage. Each should match a payment in step 2.` },
        { title: `5. Cash flow`, body: `Income minus expenses. This is what's left each month, and it's the money you can send into the asset column.` },
        { title: `6. Money working for you`, body: `Add up only the income that would keep coming if you stopped working tomorrow. For most people, this starts at zero. That's fine: this is your starting line.` },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Things like your car, your phone and the house you live in go under liabilities if they cost you every month. Rich dad's drawing is honest even when a loan form isn't.`,
    },
  ],
  apply: {
    scenario: `Building your own statement.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Put the six steps in order.`,
        lines: [`Income`, `Expenses`, `Assets`, `Liabilities`, `Cash flow`, `Money working for you`],
      },
      {
        kind: `mcq`,
        prompt: `Where should you get your expense numbers?`,
        options: [
          { text: `From memory`, why: `Memory always guesses low.` },
          { text: `From a real bank statement` },
          { text: `From a budgeting app's averages`, why: `Use your own real numbers.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Your list. Asset column or liability column?`,
        groups: [`Assets`, `Liabilities`],
        items: [
          { text: `Shares that pay dividends`, group: 0 },
          { text: `The car you drive to work, with a loan`, group: 1 },
          { text: `A room you rent to a lodger`, group: 0 },
          { text: `Phone contract`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Step 5.`,
        template: `Cash flow is [[1]] minus [[2]].`,
        blanks: [[`income`], [`expenses`]],
        distractors: [`assets`, `debt`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Income $3,000. Expenses $2,600. What's the cash flow, in dollars? (a number)`,
        answers: [`400`, `$400`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Leah's first statement. Which entry breaks rich dad's rule?`,
        lines: [`Income: salary $2,800`, `Assets: my wardrobe and my laptop`, `Liabilities: student loan $18,000`],
        bug: 1,
        fix: `Assets: none yet that pay me.`,
        explanation: `Clothes and a laptop don't send an arrow into income. Leaving the box empty is more honest, and more useful.`,
      },
      {
        kind: `mcq`,
        prompt: `What goes in step 6, "money working for you"?`,
        options: [
          { text: `Income that keeps coming if you stop working` },
          { text: `Your savings balance`, why: `That's a pile, not a flow.` },
          { text: `Your salary after tax`, why: `That stops if you stop.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the test for every asset.`,
        tiles: [`Does`, `it`, `put`, `money`, `in`, `my`, `pocket?`],
        distractors: [`cost`],
      },
      {
        kind: `mcq`,
        prompt: `Your money-working-for-you number is $0. What does that mean?`,
        options: [
          { text: `You've failed`, why: `It's where nearly everyone starts.` },
          { text: `You should give up on assets`, why: `It's the reason to start.` },
          { text: `It's your starting line` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each liability to its expense line.`,
        pairs: [
          [`Car loan`, `Car payment`],
          [`Credit card balance`, `Card payment`],
          [`Mortgage`, `Mortgage payment`],
          [`Student loan`, `Loan repayment`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: build your statement now, with real numbers from last month. Write your four totals, your cash flow, and your money-working-for-you number. This is the statement you'll update at the end of every chapter.`,
    starters: [`Income: $... Expenses: $...`, `Assets that pay me: ... Liabilities: $...`, `Cash flow: $... Money working for me: $...`],
  },
  deepen: {
    title: `What you count as assets`,
    summary: `Robert noticed that most people count their house, their savings and their retirement plan as everything in their asset column. With nothing left to invest, they never invest, so they never get investment experience. Your statement is the first step out of that loop: you can't fix a column you've never looked at honestly.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: rich dad's income statement and balance sheet, asset/liability test, cash flow, "most people count their house and savings and retirement plans as all they have in their asset column" and so never gain investment experience. The six-step build is our practical application of rich dad's drawings. Retold in our own words.`,
};

export default lesson;

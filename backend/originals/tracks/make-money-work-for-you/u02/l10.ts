import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 10 (Unit Challenge) — read a month of statements, play a doodad card; all of Chapter 2. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: Whose Statement Is This?`,
  summary: `Four statements, four people, no names. Can you tell the poor pattern from the middle class from the rich, find the liability pretending to be an asset, and survive a doodad card? This is everything from Chapter 2.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Diagnose any statement's pattern`,
    `Apply Rule #1 under pressure`,
    `Update your own statement`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Mystery statement`,
      owner: `Someone you might know`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary`, amount: 6000 },
        { section: `expenses`, label: `Taxes`, amount: 1500 },
        { section: `expenses`, label: `Mortgage payment`, amount: 2200 },
        { section: `expenses`, label: `Two car payments`, amount: 900 },
        { section: `expenses`, label: `Cards and school loan`, amount: 800 },
        { section: `expenses`, label: `Living costs`, amount: 600 },
        { section: `liabilities`, label: `Mortgage`, amount: 420000 },
        { section: `liabilities`, label: `Car loans`, amount: 35000 },
      ],
      moves: [
        {
          prompt: `First, diagnose. Which of rich dad's three patterns is this?`,
          options: [
            { text: `Poor`, changes: [], note: `Not quite: there's a balance sheet full of loans. The poor pattern has no balance sheet at all.` },
            { text: `Middle class`, changes: [], note: `Right: a good salary, and liabilities they probably call assets. Cash flow: zero.`, best: true },
            { text: `Rich`, changes: [], note: `No income flows up from assets. That's the missing piece.` },
          ],
        },
        {
          prompt: `Doodad card! The boat dealer offers "only $350 a month" on a weekend boat. Their friends just bought one.`,
          options: [
            { text: `Sign: they work hard, they deserve it`, changes: [{ section: `expenses`, label: `Boat payment`, amount: 350 }, { section: `liabilities`, label: `Boat loan`, amount: 28000 }], note: `Cash flow just went negative. A doodad with a monthly arrow out, and a new liability.` },
            { text: `Pass: nothing pays for it yet`, changes: [], note: `That's Rule #1 under pressure. Luxuries come after an asset can pay for them.`, best: true },
          ],
        },
        {
          prompt: `Last move. One of the cars could be sold for $12,000, clearing its $450 payment and leaving $4,000. What turns this into the start of the rich pattern?`,
          options: [
            { text: `Sell it and put the $4,000 into a dividend fund paying $15 a month`, changes: [{ section: `expenses`, label: `Two car payments`, amount: -450 }, { section: `liabilities`, label: `Car loans`, amount: -8000 }, { section: `assets`, label: `Dividend fund`, amount: 4000 }, { section: `income`, label: `Dividends`, amount: 15, passive: true }], note: `Two arrows flipped: $450 stopped leaving, and $15 started arriving. Small numbers, big change in direction.`, best: true },
            { text: `Keep both cars: they're assets`, changes: [], note: `They cost $900 a month between them. By rich dad's rule, they're liabilities.` },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 2 in one line: an asset puts money in your pocket, a liability takes it out, and the arrows tell the story.`,
    },
  ],
  apply: {
    scenario: `Chapter 2 challenge.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each statement to its pattern.`,
        pairs: [
          [`Salary in, rent and food out, no balance sheet`, `Poor`],
          [`Salary in, mortgage and loans out`, `Middle class`],
          [`Rent and dividends in from assets`, `Rich`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Asset or liability?`,
        groups: [`Asset`, `Liability`],
        items: [
          { text: `A boat on finance`, group: 1 },
          { text: `A parking space rented out`, group: 0 },
          { text: `Royalties from an online course`, group: 0 },
          { text: `The house you live in, with a mortgage`, group: 1 },
          { text: `Bonds paying interest`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What was the one line missing from the mystery statement?`,
        options: [
          { text: `A bigger salary`, why: `$6,000 is a good salary.` },
          { text: `Income from assets` },
          { text: `More savings`, why: `Savings help, but the missing line is income from assets.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rule #1.`,
        template: `An asset puts money [[1]] your pocket. A liability takes money [[2]].`,
        blanks: [[`in`, `into`], [`out`]],
        distractors: [`back`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Income $4,200, expenses $4,500. Cash flow in dollars? (a number, include the minus sign)`,
        answers: [`-300`, `-$300`, `minus 300`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Which of these lines about Chapter 2 is wrong?`,
        lines: [`It's how much you keep, not how much you make.`, `A high salary protects you from money trouble.`, `Money accentuates the pattern in your head.`],
        bug: 1,
        fix: `Financial intelligence protects you, not salary.`,
        explanation: `Dr. Hale earned $25,000 a month with nothing working for her.`,
      },
      {
        kind: `orderLines`,
        prompt: `Order the 1923 story.`,
        lines: [`The richest men meet in Chicago`, `The 1929 crash`, `Twenty-five years pass`, `Most end broke or worse`],
      },
      {
        kind: `mcq`,
        prompt: `Which saying did Robert use about windfalls?`,
        options: [
          { text: `"A penny saved is a penny earned."`, why: `Not his line.` },
          { text: `"Time is money."`, why: `Not this one.` },
          { text: `"A fool and his money is one big party."` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's warning.`,
        tiles: [`Money`, `without`, `financial`, `intelligence`, `is`, `money`, `soon`, `gone.`],
      },
      {
        kind: `sortGroups`,
        prompt: `Arrow into income or expenses?`,
        groups: [`Income`, `Expenses`],
        items: [
          { text: `Boat payment`, group: 1 },
          { text: `Vending machine share`, group: 0 },
          { text: `School loan`, group: 1 },
          { text: `Rental flat with good tenants`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's financial aptitude?`,
        options: [
          { text: `What you do with money once you make it` },
          { text: `How much you earn`, why: `That's making money.` },
          { text: `Your credit score`, why: `Not Robert's definition.` },
        ],
        answer: 0,
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A friend says: "My car is an asset, the bank counted it on my loan form." Best reply from Chapter 2?`,
        options: [
          { text: `"Then it's an asset."`, why: `The bank's form isn't rich dad's rule.` },
          { text: `"Does it put money in your pocket, or take it out every month?"` },
          { text: `"Sell it today."`, why: `Maybe, maybe not. The question comes first.` },
        ],
        answer: 1,
        explanation: `Rich dad's test is the arrow, not the form.`,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: update the statement you built in lesson 8. Did anything move? Write your cash flow and your money-working-for-you number again.`,
    starters: [`Cash flow now: $...`, `Money working for me now: $...`, `One arrow I want to flip next:...`],
  },
  deepen: {
    title: `Next: the race`,
    summary: `You can now read the numbers. Chapter 3 shows what happens when a happy, hardworking young couple doesn't: a dream home, two incomes, a credit card in the post, and a loan that looks like the smart thing to do. It's the most common money story in the world.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2 (whole chapter so far): 1923 meeting, "it's how much you keep", Rule #1, asset/liability definitions, income statement and balance sheet, the three patterns, financial aptitude, windfalls, "a fool and his money". The mystery statement, doodad card (CASHFLOW game term from the book) and car sale are our challenge scenario. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 2 — who you work for: the company, the government, the bank, and finally (maybe) yourself. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Who Are You Working For?`,
  summary: `You go to work every day. But who are you really working for? Rich dad's answer: first the company's owners, then the government, then the bank. Watch one paycheck get divided up, and see what's left for you.`,
  minutes: 12,
  outcomes: [
    `Name the three groups most employees work for`,
    `Explain why working harder gives each of them more`,
    `Find the part of your paycheck that works for you`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `One paycheck, three bosses`,
      owner: `Sam, employee and homeowner`,
      period: `one month`,
      start: [
        { section: `income`, label: `Gross salary`, amount: 5000 },
      ],
      moves: [
        {
          prompt: `Before Sam even sees the money, who takes their share first?`,
          options: [
            { text: `The government, through taxes`, changes: [{ section: `expenses`, label: `Work for the government: taxes`, amount: 1500 }], note: `Right. The government takes its share before the paycheck arrives. Robert says most people work from January to May just to pay it.`, best: true },
            { text: `The landlord`, changes: [{ section: `expenses`, label: `Work for the government: taxes`, amount: 1500 }], note: `Even before rent, the government takes its share straight out of the paycheck.` },
          ],
        },
        {
          prompt: `After taxes, Sam's next biggest cost?`,
          options: [
            { text: `The bank: mortgage and card payments`, changes: [{ section: `expenses`, label: `Work for the bank: mortgage and cards`, amount: 1900 }, { section: `liabilities`, label: `Mortgage and cards`, amount: 300000 }], note: `Rich dad's third boss. After taxes, the mortgage and credit cards are usually the biggest expense.`, best: true },
          ],
        },
        {
          prompt: `Food, bills and transport take $1,400. Sam is offered more overtime. If Sam works harder, who gets more?`,
          options: [
            { text: `Sam, mostly`, changes: [{ section: `expenses`, label: `Food, bills and transport`, amount: 1400 }], note: `Each boss takes a bigger share of the extra effort: the owners profit, taxes rise, and the bank is happy to lend more. Rich dad wanted the boys' extra effort to benefit them directly.` },
            { text: `The owners, the government and the bank`, changes: [{ section: `expenses`, label: `Food, bills and transport`, amount: 1400 }], note: `Exactly. Look at the box on the right: $0 working for Sam. Every hour still goes to the three bosses first.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `The three bosses`,
      html:
        `<p>"If you do what the masses do," Robert writes, you work for three groups:</p>` +
        `<p><strong>1. The company.</strong> Employees make the business owner or the shareholders rich, not themselves.</p>` +
        `<p><strong>2. The government.</strong> It takes its share before you see your pay. Work harder, and you simply hand over more tax.</p>` +
        `<p><strong>3. The bank.</strong> After taxes, the next biggest bill is usually the mortgage and credit cards.</p>` +
        `<p>"The problem with simply working harder is that each of these three levels takes a greater share of your increased efforts." The answer is to make your extra effort benefit you and your family directly.</p>`,
    },
  ],
  apply: {
    scenario: `Your three bosses.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Who gets paid from Sam's salary, in order?`,
        lines: [`The government (taxes)`, `The bank (mortgage and cards)`, `Living costs`, `Whatever is left for Sam`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each boss to how you work for them.`,
        pairs: [
          [`The company`, `Your work makes the owners rich`],
          [`The government`, `Taxes taken before you're paid`],
          [`The bank`, `Mortgage and card payments`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Roughly which months does Robert say most people work just for the government?`,
        options: [
          { text: `January to May` },
          { text: `June to August`, why: `He said the first months of the year.` },
          { text: `Only December`, why: `It's much longer.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Why working harder isn't enough.`,
        template: `Each of these three levels takes a greater [[1]] of your increased efforts.`,
        blanks: [[`share`]],
        distractors: [`salary`, `bonus`],
      },
      {
        kind: `typeAnswer`,
        prompt: `On Sam's statement, what was the cash flow at the end, in dollars? (a number)`,
        answers: [`200`, `$200`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Who benefits from your extra overtime?`,
        groups: [`One of the three bosses`, `You directly`],
        items: [
          { text: `Extra tax on the overtime`, group: 0 },
          { text: `Profit for the company's owners`, group: 0 },
          { text: `Overtime pay put into an asset you own`, group: 1 },
          { text: `A bigger loan the bank now offers you`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say employees make their business owners?`,
        options: [
          { text: `Nervous`, why: `Not the point.` },
          { text: `Grateful`, why: `Maybe, but his point is about money.` },
          { text: `Rich` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Chris's plan to get ahead. Which line only feeds the three bosses?`,
        lines: [`Keep my job and do it well.`, `Work every weekend and spend the extra on a bigger loan.`, `Put part of every paycheck into something I own that pays me.`],
        bug: 1,
        fix: `Put the extra into an asset I own.`,
        explanation: `More work, more tax, more debt: the company, the government and the bank all win.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the goal.`,
        tiles: [`Make`, `your`, `effort`, `benefit`, `you`, `and`, `your`, `family`, `directly.`],
        distractors: [`boss`],
      },
      {
        kind: `mcq`,
        prompt: `After taxes, what's usually the next biggest expense, according to Robert?`,
        options: [
          { text: `Food`, why: `He named the mortgage and credit cards.` },
          { text: `Mortgage and credit-card debt` },
          { text: `Holidays`, why: `Not the biggest.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: split your last paycheck into the three bosses. How much went to taxes, to the bank (loans, cards, mortgage), and how much ended up working for you?`,
    starters: [`Government (taxes): $...`, `Bank (loans and cards): $...`, `Working for me: $...`],
  },
  deepen: {
    title: `Mind your own business`,
    summary: `Once you decide to focus your effort on buying assets instead of chasing a bigger paycheck, Robert says, you're starting to "mind your own business". Most people keep their jobs and use their wages to buy those assets. Chapter 4 is all about that business, and Ray Kroc of McDonald's explains it better than anyone.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: "if you do what the masses do" diagram (work for the company/salary, the government/taxes, the bank/mortgage), employees make owners rich, government takes its share first, January to May, mortgage and credit-card debt as the next largest expense, "each of these three levels takes a greater share of your increased efforts", making your efforts benefit you directly, minding your own business. Sam's numbers are our worked example. Retold in our own words.`,
};

export default lesson;

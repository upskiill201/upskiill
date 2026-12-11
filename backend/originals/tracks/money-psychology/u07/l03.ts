import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 3 — avoid single points of failure: the paycheck with no savings. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Cash Is Oxygen`,
  summary: `For most people, the biggest single point of failure is their paycheck. When it stops, everything stops. Unless there's oxygen in the tank.`,
  minutes: 12,
  outcomes: [
    `Spot the single points of failure in your money`,
    `Explain why cash is oxygen, not dead weight`,
    `Protect against your paycheck stopping`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Theo's paycheck stops`,
      owner: `Theo, age 23`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3200 },
        { section: `expenses`, label: `Rent`, amount: 1100 },
        { section: `expenses`, label: `Car payment`, amount: 780 },
        { section: `expenses`, label: `Living costs`, amount: 1120 },
        { section: `assets`, label: `Cash`, amount: 400 },
        { section: `liabilities`, label: `Credit card`, amount: 1500 },
      ],
      moves: [
        {
          prompt: `Theo's company delays pay by a month after a systems error. What now?`,
          options: [
            { text: `Put the whole month on the credit card`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -3200 }, { section: `liabilities`, label: `Credit card`, amount: 3000 }], note: `One delayed paycheck tripled his card debt. His paycheck was a single point of failure.` },
            { text: `Ask Maya for help and cut everything he can`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -3200 }, { section: `assets`, label: `Cash`, amount: -400 }, { section: `liabilities`, label: `Loan from Maya`, amount: 2000 }, { section: `liabilities`, label: `Credit card`, amount: 600 }], note: `He gets through, but only by borrowing. No oxygen in the tank.`, best: true },
          ],
        },
        {
          prompt: `Pay arrives. Theo decides to fix the weak point.`,
          options: [
            { text: `Build cash: $400 a month until he has three months of costs`, changes: [{ section: `assets`, label: `Cash`, amount: 400 }, { section: `expenses`, label: `Saving`, amount: 400 }, { section: `expenses`, label: `Living costs`, amount: -400 }], note: `Next time, the paycheck stopping won't stop everything.`, best: true },
            { text: `Go back to normal`, changes: [], note: `The single point of failure is still there.` },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `No single point of failure`,
      html:
        `<p>Engineers try to avoid a <strong>single point of failure</strong>: one part that, if it breaks, brings everything down. In personal money, the most common one is a paycheck with no savings behind it.</p>` +
        `<p>Cash is often called dead weight because it earns little. Think of it as oxygen instead. You don't notice it most days. When you need it, nothing else matters.</p>`,
    },
  ],
  apply: {
    scenario: `Theo's paycheck stops.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What was Theo's single point of failure?`,
        options: [
          { text: `His car`, why: `The car payment made it worse, but the paycheck was the point of failure.` },
          { text: `His paycheck, with almost no savings behind it` },
          { text: `His rent`, why: `Rent is a cost, not the failure point.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The idea.`,
        template: `Cash isn't dead weight. It's [[1]].`,
        blanks: [[`oxygen`]],
        distractors: [`trash`, `profit`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much cash did Theo have when his pay was delayed, in dollars?`,
        answers: [`400`, `$400`],
        placeholder: `Dollars`,
      },
      {
        kind: `sortGroups`,
        prompt: `Single point of failure, or backup?`,
        groups: [`Single point of failure`, `Backup`],
        items: [
          { text: `One income, no savings`, group: 0 },
          { text: `Three months of costs in cash`, group: 1 },
          { text: `All savings in one company's shares`, group: 0 },
          { text: `A skill you could earn from elsewhere`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do people call cash "dead weight"?`,
        options: [
          { text: `It earns little interest` },
          { text: `It's heavy`, why: `Not literally.` },
          { text: `It's illegal to keep`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Theo's new plan. Which line keeps a single point of failure?`,
        lines: [`Build three months of cash.`, `Keep investing for the long run.`, `Put every spare dollar into my company's shares, too.`],
        bug: 2,
        fix: `Invest in a broad fund, not my own employer.`,
        explanation: `If the company struggles, he'd lose his job and his savings at once.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the weak point to the fix.`,
        pairs: [
          [`Paycheck with no savings`, `Months of cash`],
          [`Savings in your employer's shares`, `A broad fund`],
          [`One client pays all your bills`, `More than one client`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did one delayed paycheck do to Theo's card debt when he put the month on it?`,
        options: [
          { text: `Nothing`, why: `It ballooned.` },
          { text: `Halved it`, why: `Opposite.` },
          { text: `Roughly tripled it` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the engineer's rule.`,
        tiles: [`No`, `single`, `point`, `of`, `failure`],
        distractors: [`success`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how a single point of failure breaks.`,
        lines: [`Everything depends on one paycheck`, `The paycheck stops`, `Bills keep coming`, `Debt fills the gap`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list everything your money depends on (one job, one client, one account). Circle the single point of failure. Write one backup.`,
    starters: [`My money depends on...`, `My single point of failure:...`, `My backup:...`],
  },
  deepen: {
    title: `Payroll in the bank`,
    summary: `A famous software founder is said to have insisted, in the company's early years, on keeping enough cash to pay everyone for a year even with no revenue. On paper it looked too cautious. It meant one bad year could never end the company. The same idea scales down to a household.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 13 (avoid single points of failure; biggest is relying on a paycheck with no savings; a tech founder kept a year of payroll in cash). Theo's month is Teyro's.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 4 — earn, spend, then pay tax: the corporation and the order of the rich. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Earn, Spend, Then Tax`,
  summary: `Rich dad called it the biggest secret of the rich. It isn't a trick or a loophole. It's the order in which three things happen to your money, and employees and business owners do them in a different order.`,
  minutes: 13,
  outcomes: [
    `State the order for employees and for business owners`,
    `Explain where corporations came from`,
    `Run the same income through both orders`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Sailing ships`,
      html:
        `<p>The rich knew about corporations, which became popular in the days of sailing ships. Investors put money into a corporation to finance a voyage to look for treasure. If the ship was lost, the crew lost their lives, but the investors' loss was limited to the money they put into that one voyage.</p>` +
        `<p>When "take from the rich" taxes arrived, Robert says, true capitalists went back to the corporation. Corporate tax rates were lower than personal ones, and <strong>some expenses could be paid by the corporation with pre-tax money.</strong></p>` +
        `<p>Rich dad summed it up in two lines:</p>` +
        `<p><strong>Business owners with corporations: 1. Earn. 2. Spend. 3. Pay taxes.</strong><br><strong>Employees who work for corporations: 1. Earn. 2. Pay taxes. 3. Spend.</strong></p>`,
    },
    {
      kind: `statement`,
      title: `Same $10,000, two orders`,
      owner: `One month of income, two ways`,
      period: `one month`,
      start: [
        { section: `income`, label: `Earned`, amount: 10000 },
      ],
      moves: [
        {
          prompt: `As an employee: earn, pay tax, then spend. Say tax takes 35%. What's left to live on?`,
          options: [
            { text: `$6,500, and every expense is paid from that`, changes: [{ section: `expenses`, label: `Tax (taken first)`, amount: 3500 }], note: `The employee order: the government is paid before you are. Car, phone, training, meals: all paid with what's left after tax.`, best: true },
          ],
        },
        {
          prompt: `Now the business-owner order: earn, spend, then pay tax. Say $4,000 of genuine business costs (a car used for the business, insurance, equipment) are paid first. Tax is then worked out on what's left.`,
          options: [
            { text: `Run it the business-owner way`, changes: [{ section: `expenses`, label: `Tax (taken first)`, amount: -3500 }, { section: `expenses`, label: `Business costs (paid before tax)`, amount: 4000 }, { section: `expenses`, label: `Tax on what's left`, amount: 2100 }], note: `Same $10,000. Tax is now $2,100 instead of $3,500, because it's charged on what's left after costs. That's rich dad's "earn, spend, then pay tax". Rules differ by country, which is why rich dad paid good accountants.`, best: true },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `The order of the rich.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The order for a business owner with a corporation.`,
        lines: [`Earn`, `Spend`, `Pay taxes`],
      },
      {
        kind: `orderLines`,
        prompt: `Now the order for an employee.`,
        lines: [`Earn`, `Pay taxes`, `Spend`],
      },
      {
        kind: `mcq`,
        prompt: `Why were corporations first popular, in Robert's telling?`,
        options: [
          { text: `To limit investors' risk on sailing voyages` },
          { text: `To avoid taxes on ships`, why: `It was about limiting risk.` },
          { text: `To pay sailors more`, why: `The crew took the biggest risk.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Why the order matters.`,
        template: `A corporation can pay certain expenses with [[1]]-tax dollars.`,
        blanks: [[`pre`, `before`]],
        distractors: [`after`],
      },
      {
        kind: `typeAnswer`,
        prompt: `On the statement, how much tax did the business-owner order pay, in dollars? (a number)`,
        answers: [`2100`, `2,100`, `$2100`, `$2,100`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `What did rich dad call this?`,
        options: [
          { text: `A loophole for crooks`, why: `He called it the biggest secret of the rich, done legally.` },
          { text: `The biggest secret of the rich` },
          { text: `Bad business`, why: `He used it his whole life.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Employee order or business-owner order?`,
        groups: [`Employee`, `Business owner`],
        items: [
          { text: `Tax is taken from the paycheck first`, group: 0 },
          { text: `Genuine costs are paid, then tax on the rest`, group: 1 },
          { text: `Car paid with after-tax money`, group: 0 },
          { text: `Earn, spend, pay taxes`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Jo explains the two orders. Which line is wrong?`,
        lines: [`Employees earn, pay tax, then spend.`, `Business owners pay tax first, then spend.`, `Business owners earn, spend, then pay tax on what's left.`],
        bug: 1,
        fix: `Business owners spend before tax is worked out.`,
        explanation: `That's the whole difference between the two lines.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the business owner's order.`,
        tiles: [`Earn,`, `spend,`, `then`, `pay`, `taxes.`],
        distractors: [`save,`],
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad pay so much for smart accountants and lawyers?`,
        options: [
          { text: `He liked spending`, why: `He was famously careful.` },
          { text: `The law required it`, why: `It was a choice.` },
          { text: `It was less expensive than paying the government more than he had to` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: list three costs you pay from after-tax income that are connected to how you earn (equipment, phone, travel, training). These are the costs a business owner might pay first. Write one question to ask an accountant where you live.`,
    starters: [`Three costs connected to how I earn:...`, `A question for an accountant:...`],
  },
  deepen: {
    title: `What a corporation really is`,
    summary: `People who've never formed one imagine a big building full of people. Robert says a corporation is merely a file folder with some legal documents in it, sitting in a lawyer's office and registered with a government agency: "a legal body without a soul". Next lesson: what that folder can do.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 4: corporations from the days of sailing ships limiting investors' risk to each voyage, capitalists returning to corporations after taxes on the rich, lower corporate tax rates, expenses paid with pre-tax dollars, "Business owners with corporations: earn, spend, pay taxes; employees who work for corporations: earn, pay taxes, spend", "the biggest secret of the rich", rich dad paying smart tax accountants and attorneys because it was less expensive than paying the government. The $10,000 example is our illustration; tax rates vary by country. Retold in our own words.`,
};

export default lesson;

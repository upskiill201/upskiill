import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 1 — the Phoenix foreclosure deal: $40,000 invented in five hours. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Five Hours, $40,000`,
  summary: `Phoenix, early 1990s. The economy is terrible, and a financial planner on TV tells everyone to save $100 a month for 40 years. Robert does something else, borrows $2,000 from a friend, and creates $40,000 in about five hours.`,
  minutes: 14,
  outcomes: [
    `Walk through Robert's Phoenix deal step by step`,
    `Find where the money was "invented"`,
    `Compare it with saving $100 a month`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `The deal`,
      steps: [
        { title: `1. A terrible market`, body: `Phoenix's economy is in a slump. Houses once worth $100,000 sell for $75,000. For investors, Robert says, it's the perfect market.` },
        { title: `2. Shop where others don't`, body: `Instead of estate agents, he shops at the bankruptcy lawyer's office and on the courthouse steps. There, a $75,000 house can sometimes be bought for $20,000 or less.` },
        { title: `3. Borrow the deposit`, body: `A friend lends him $2,000 for 90 days, for a $200 fee. He gives the lawyer a cashier's check as the down payment.` },
        { title: `4. Advertise`, body: `While the purchase goes through, he runs an ad: a $75,000 house for only $60,000, no money down. The phone rings hard and heavy.` },
        { title: `5. Sell`, body: `Once the house is legally his, buyers come to look. It sells in minutes. He charges a $2,500 processing fee, which buyers gladly pay. The title company handles the rest.` },
        { title: `6. The result`, body: `He pays back the $2,000, plus $200. The buyer owes him $40,000 on a promissory note at 10% interest: $4,000 a year in cash flow. Total working time: about five hours.` },
      ],
    },
    {
      kind: `statement`,
      title: `Where the money appeared`,
      owner: `Robert, one deal`,
      period: `one year`,
      start: [],
      moves: [
        {
          prompt: `He bought for $20,000 and sold for $60,000. The buyer paid with a promissory note. What lands in Robert's asset column?`,
          options: [
            { text: `A $40,000 note paying 10%`, changes: [{ section: `assets`, label: `Promissory note from the buyer`, amount: 40000 }, { section: `income`, label: `Interest on the note (10%)`, amount: 4000, passive: true }], note: `$40,000 created in the asset column, untaxed, paying $4,000 a year. "An example of money being invented."`, best: true },
          ],
        },
        {
          prompt: `How much of his own money is left in the deal after he repays his friend?`,
          options: [
            { text: `None`, changes: [], note: `He repaid the $2,000 loan, so technically he has no money in it. His return on investment is infinite: no money making a lot of money.`, best: true },
            { text: `$2,000`, changes: [], note: `He repaid the friend from the deal, so none of his own money stayed in.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `The Phoenix deal.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Put the deal in order.`,
        lines: [`Find a house on the courthouse steps`, `Borrow $2,000 for the deposit`, `Advertise it for $60,000, no money down`, `Sell it in minutes`, `Hold a $40,000 note at 10%`],
      },
      {
        kind: `mcq`,
        prompt: `Where did Robert shop for houses instead of estate agents?`,
        options: [
          { text: `Online auctions`, why: `The bankruptcy lawyer's office and the courthouse steps.` },
          { text: `The bankruptcy lawyer's office and the courthouse steps` },
          { text: `His friends`, why: `He borrowed from a friend, but bought elsewhere.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many dollars a year did the $40,000 note pay at 10%? (a number)`,
        answers: [`4000`, `4,000`, `$4000`, `$4,000`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `The friend's loan.`,
        template: `$2,000 for [[1]] days, for a fee of $[[2]].`,
        blanks: [[`90`, `ninety`], [`200`]],
        distractors: [`30`, `20`],
      },
      {
        kind: `mcq`,
        prompt: `Why does Robert say his return on investment was "infinity"?`,
        options: [
          { text: `He had none of his own money left in the deal` },
          { text: `The house was worth infinitely more`, why: `It's about money invested.` },
          { text: `He never paid tax`, why: `It's about having no money in it.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `The planner's advice, or Robert's move?`,
        groups: [`The TV planner`, `Robert`],
        items: [
          { text: `Save $100 a month for 40 years`, group: 0 },
          { text: `Buy at a bargain and create a note`, group: 1 },
          { text: `Play it safe in a slump`, group: 0 },
          { text: `See a terrible market as perfect for investors`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's description.`,
        tiles: [`No`, `money`, `making`, `a`, `lot`, `of`, `money.`],
        distractors: [`work`],
      },
      {
        kind: `mcq`,
        prompt: `What did Robert say happens if a buyer stops paying?`,
        options: [
          { text: `He loses everything`, why: `He called it good news.` },
          { text: `He sues the bank`, why: `Not in the book.` },
          { text: `He takes the house back, resells it and collects another fee` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `A friend describes the deal. Which line is wrong?`,
        lines: [`He bought a $75,000 house for about $20,000.`, `He saved for years to buy it with cash.`, `The buyer gave him a $40,000 note.`],
        bug: 1,
        fix: `He borrowed $2,000 from a friend for the deposit.`,
        explanation: `No years of saving: a short loan and financial intelligence.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each number to the deal.`,
        pairs: [
          [`$20,000`, `What he paid`],
          [`$60,000`, `What he sold it for`],
          [`$2,500`, `Processing fee from the buyer`],
          [`Five hours`, `Total working time`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: in the Phoenix deal, which of the four pillars (accounting, investing, markets, law) did Robert use? Write one example of each, then the one you'd most need to learn.`,
    starters: [`Accounting:... Investing:... Markets:... Law:...`, `The one I'd most need to learn:...`],
  },
  deepen: {
    title: `Six of them`,
    summary: `Robert and Kim did six of these deals in their spare time during that slump, creating more than $190,000 in notes at 10%: about $19,000 a year, much of it sheltered through their corporation. How long would it take to save $190,000? "It may be safe, but it's not smart." He also warned: it may not work in your area. Markets differ. The idea is what matters: money as an agreement.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: Phoenix in the early 1990s, the TV planner ("put $100 away every month… in 40 years you'll be a multimillionaire"), houses down from $100,000 to $75,000, shopping at the bankruptcy attorney's office and courthouse steps for $20,000, $2,000 borrowed for 90 days for $200, ad for a $75,000 house at $60,000 no money down, $2,500 processing fee, $40,000 promissory note at 10% ($4,000 a year), five hours, ROI infinity, taking back and reselling if unpaid, six transactions creating $190,000 in notes, "it may not work in your area". Retold in our own words.`,
};

export default lesson;

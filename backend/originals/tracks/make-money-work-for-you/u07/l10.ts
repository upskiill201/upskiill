import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 10 (Unit Challenge) — deal month: find, fund, organise; all of Chapter 7. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: Deal Month`,
  summary: `A slump in your city, a neighbourhood you've watched for a year, a deal the bank won't fund, and an adviser to choose. Robert says on ten investments he hits two or three home runs, five or six do nothing, and two or three lose. Play the month.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use all three type-2 skills in one month`,
    `Make offers, fund deals and choose advisers`,
    `Update your Freedom Days`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Deal month`,
      owner: `You, a year into watching one neighbourhood`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4000 },
        { section: `income`, label: `Existing asset income`, amount: 200, passive: true },
        { section: `expenses`, label: `Living costs`, amount: 3200 },
        { section: `assets`, label: `Savings`, amount: 6000 },
        { section: `assets`, label: `Existing assets`, amount: 18000 },
      ],
      moves: [
        {
          prompt: `Local factory closures have scared buyers off. But you've noticed a new transit line being built nearby. A small duplex has had a For Sale sign up for a year.`,
          options: [
            { text: `It's a bad area, everyone says so`, changes: [], note: `That's the news talking. A bargain plus change is exactly what Robert looks for.` },
            { text: `Bargain plus change: make an offer, well below asking, with an escape clause`, changes: [], note: `Seller accepts $70,000 on a duplex asking $95,000. You've learned the price by offering.`, best: true },
          ],
        },
        {
          prompt: `The bank will only lend $56,000. You need $14,000 down and have $6,000.`,
          options: [
            { text: `Give up: no money, no deal`, changes: [], note: `The wall that stops most people.` },
            { text: `Partner with a colleague who puts in $8,000 for a half share of the profit`, changes: [{ section: `assets`, label: `Savings`, amount: -6000 }, { section: `assets`, label: `Duplex (your share)`, amount: 35000 }, { section: `liabilities`, label: `Duplex mortgage (your share)`, amount: 28000 }, { section: `income`, label: `Duplex cash flow (your share)`, amount: 180, passive: true }], note: `Skill two: raise money. The deal happened because you didn't stop at the bank.`, best: true },
          ],
        },
        {
          prompt: `You need a property manager. Two candidates: the cheapest in town, or a pricier one who owns rentals herself and hears about deals first.`,
          options: [
            { text: `The cheapest`, changes: [{ section: `income`, label: `Duplex cash flow (your share)`, amount: -40 }], note: `Saved a little, but vacancies and repairs drag. "If all you can think about is cutting their commissions, why should they want to help you?"` },
            { text: `The one who owns rentals and minds her own business`, changes: [{ section: `expenses`, label: `Manager's fee (your share)`, amount: 30 }], note: `Skill three: organise smart people. Fewer empty months, and she's already told you about another deal.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 7 in one line: find what others miss, fund it without waiting for the bank, organise smart people, and make offers.`,
    },
  ],
  apply: {
    scenario: `Chapter 7 challenge.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The three skills of the type-2 investor.`,
        lines: [`Find an opportunity others missed`, `Raise money`, `Organise smart people`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each story to its skill.`,
        pairs: [
          [`The spooky house with four lots`, `Find what others missed`],
          [`The $1.2 million building`, `Raise money`],
          [`Lunch with the tax-office clerk`, `Organise smart people`],
          [`Six offers at half price`, `Make offers`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `On ten investments, how many home runs does Robert say he usually hits?`,
        options: [
          { text: `Two or three` },
          { text: `All ten`, why: `He also loses on some.` },
          { text: `None`, why: `Two or three.` },
        ],
        answer: 0,
        explanation: `Five or six do nothing, and two or three lose. He limits losses to the money he has in at the time.`,
      },
      {
        kind: `fillBlank`,
        prompt: `Two rules.`,
        template: `Profits are made in the [[1]]. A profitable deal needs a bargain and [[2]].`,
        blanks: [[`buying`], [`change`]],
        distractors: [`selling`, `luck`],
      },
      {
        kind: `typeAnswer`,
        prompt: `In the Phoenix deal, what was the promissory note worth, in dollars? (a number)`,
        answers: [`40000`, `40,000`, `$40,000`, `$40000`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Type-1 or type-2 move?`,
        groups: [`Type 1`, `Type 2`],
        items: [
          { text: `Buying a fund from a planner`, group: 0 },
          { text: `Partnering to fund a duplex`, group: 1 },
          { text: `Buying a bond off the shelf`, group: 0 },
          { text: `Tying up land and selling a piece first`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say "secure" investments often are?`,
        options: [
          { text: `The fastest-growing`, why: `Sanitized: gains are less.` },
          { text: `Sanitized: made so safe the gains are less` },
          { text: `Illegal`, why: `No.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 7 is wrong?`,
        lines: [`Investing is more knowing than buying.`, `Wait for the perfect deal before making any offer.`, `Start small and plant seeds.`],
        bug: 1,
        fix: `Make lots of offers.`,
        explanation: `Robert's friend waited for the perfect deal and was still looking years later.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the gold miner's line.`,
        tiles: [`There`, `is`, `gold`, `everywhere.`],
        distractors: [`nowhere.`],
      },
      {
        kind: `mcq`,
        prompt: `What's Robert's line between gambling and investing?`,
        options: [
          { text: `How much money you put in`, why: `It's what you know.` },
          { text: `Whether a broker sold it to you`, why: `It's what you know.` },
          { text: `Whether you know what you're doing, or are just praying` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Consumer or investor?`,
        groups: [`Consumer`, `Investor`],
        items: [
          { text: `Runs from a market crash`, group: 0 },
          { text: `Shops the crash for bargains`, group: 1 },
          { text: `Buys after it's on the front page`, group: 0 },
          { text: `Watches an area for a year`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A deal looks great, but you don't understand how the business makes money. Robert's rule?`,
        options: [
          { text: `Buy it fast before someone else does`, why: `That's praying, not knowing.` },
          { text: `If I don't understand the investment, I don't do it` },
          { text: `Buy a small piece to be safe`, why: `Small or not, he doesn't do what he doesn't understand.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: update your statement and Freedom Days. Then write the one deal-making skill you'll practise this month: finding, funding, organising, or making offers.`,
    starters: [`My Freedom Days today: ...`, `The skill I'll practise:...`, `How:...`],
  },
  deepen: {
    title: `Next: work to learn`,
    summary: `Chapter 8 starts in a hotel lobby in Singapore with a talented young reporter who wants to be a best-selling author. Robert gives her one piece of advice, and she storms out. Rich dad's sixth lesson is about why.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5 (second half) and the to-do list: the Phoenix note, two kinds of investor and three skills, gambling vs knowing, "if I don't understand the investment, I don't do it", sanitized investments, profits in the buying, bargain plus change, making offers, "on an average 10 investments, I hit home runs on two or three, five or six do nothing, and I lose on two or three", gold everywhere. The deal month is our challenge scenario. Retold in our own words.`,
};

export default lesson;

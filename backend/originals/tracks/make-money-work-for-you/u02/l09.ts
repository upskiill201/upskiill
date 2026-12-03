import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 9 (Pressure) — the windfall: money only accentuates the cash-flow pattern in your head. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `The Windfall`,
  summary: `An inheritance, a bonus, a win. Ten thousand dollars lands in your account. Robert says sudden money usually puts people back in the same mess, or worse. Here's why, and what to do instead.`,
  minutes: 13,
  outcomes: [
    `Explain why a windfall follows your existing cash-flow pattern`,
    `Choose where a windfall goes using rich dad's rule`,
    `Spot "I need more money" when the real problem is the pattern`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Ten thousand dollars`,
      owner: `Jordan, 34`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3400 },
        { section: `expenses`, label: `Rent`, amount: 1300 },
        { section: `expenses`, label: `Food and bills`, amount: 1000 },
        { section: `expenses`, label: `Card payment`, amount: 300 },
        { section: `expenses`, label: `Everything else`, amount: 800 },
        { section: `liabilities`, label: `Credit card`, amount: 6000 },
      ],
      moves: [
        {
          prompt: `Jordan's aunt leaves her $10,000. Jordan's pattern so far: spend whatever comes in. What happens?`,
          options: [
            { text: `A new car deposit and a holiday: "I deserve it"`, changes: [{ section: `expenses`, label: `New car payment`, amount: 400 }, { section: `liabilities`, label: `Car loan`, amount: 22000 }], note: `The $10,000 is gone in a month, and it left a new $400 monthly payment behind. Robert: money only accentuates the cash-flow pattern running in your head.` },
            { text: `Clear the credit card first`, changes: [{ section: `liabilities`, label: `Credit card`, amount: -6000 }, { section: `expenses`, label: `Card payment`, amount: -300 }, { section: `assets`, label: `Cash set aside for an asset`, amount: 4000 }], note: `That frees $300 a month and keeps $4,000 to work with. The arrows just changed direction.`, best: true },
          ],
        },
        {
          prompt: `Say Jordan kept $4,000. A friend offers a share in her vending machines: $4,000 for a slice that pays about $60 a month. What does rich dad's rule say?`,
          options: [
            { text: `Buy it: an arrow into income`, changes: [{ section: `assets`, label: `Cash set aside for an asset`, amount: -4000 }, { section: `assets`, label: `Share of vending machines`, amount: 4000 }, { section: `income`, label: `Vending income`, amount: 60, passive: true }], note: `Small, but it's the first money that works without Jordan. The pattern in her head is changing, not just the balance.`, best: true },
            { text: `Keep it as cash, just in case`, changes: [], note: `Safe, but the cash sends no arrow anywhere. Rich dad would say it's not working yet. Cash is a tool for buying assets.` },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `"I'm in debt, so I need to make more money"`,
      html:
        `<p>Robert hears it all the time. But more money often doesn't solve the problem. It may make it worse. <strong>Money shines a spotlight on what we don't know.</strong></p>` +
        `<p>That's why so many people who get a sudden windfall (an inheritance, a pay rise, lottery winnings) soon end up in the same financial mess, or worse. If your pattern is to spend everything you get, more cash most likely just means more spending.</p>` +
        `<p>Hence the saying, as Robert tells it: <em>"A fool and his money is one big party."</em></p>`,
    },
  ],
  apply: {
    scenario: `Windfalls under pressure.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why do windfalls so often disappear, according to Robert?`,
        options: [
          { text: `Banks take most of it`, why: `It's the person's own pattern.` },
          { text: `Money only accentuates the cash-flow pattern in your head` },
          { text: `People are unlucky`, why: `It's habit, not luck.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's line.`,
        template: `Money often makes obvious our human flaws, putting a [[1]] on what we don't know.`,
        blanks: [[`spotlight`]],
        distractors: [`price`, `tax`],
      },
      {
        kind: `sortGroups`,
        prompt: `A $10,000 windfall. Old pattern or new pattern?`,
        groups: [`Old pattern`, `New pattern`],
        items: [
          { text: `Upgrade the car`, group: 0 },
          { text: `Clear high-interest debt, then buy an asset`, group: 1 },
          { text: `A big party for everyone`, group: 0 },
          { text: `Learn before spending anything`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `On Jordan's best path, how many dollars a month were working for her at the end? (a number)`,
        answers: [`60`, `$60`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Ben's bonus plan. Which line is the spotlight on what he doesn't know?`,
        lines: [`Write my statement before I touch the bonus.`, `Since I've got extra now, I'll take on a bigger car loan.`, `Pay off the card first.`],
        bug: 1,
        fix: `Use the bonus to buy something that pays me.`,
        explanation: `A windfall turned into a bigger monthly payment: the old pattern, louder.`,
      },
      {
        kind: `mcq`,
        prompt: `"I'm in debt, so I need to make more money." What does Robert say?`,
        options: [
          { text: `"Yes, more income is the answer."`, why: `He says more money often doesn't solve it.` },
          { text: `"Declare bankruptcy."`, why: `Not in the book.` },
          { text: `"More money will often not solve the problem; it may make it worse."` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `A windfall, rich dad's way.`,
        lines: [`Don't spend it yet`, `Look at your statement`, `Kill payments that drain you`, `Buy an asset that pays`, `Let it pay for luxuries later`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the saying.`,
        tiles: [`A`, `fool`, `and`, `his`, `money`, `is`, `one`, `big`, `party.`],
        distractors: [`soon`],
      },
      {
        kind: `mcq`,
        prompt: `Jordan kept $4,000 as cash "just in case". Rich dad would say:`,
        options: [
          { text: `Cash isn't working until it buys an asset` },
          { text: `Perfect, cash is the best asset`, why: `It sends no arrow into income.` },
          { text: `She should spend it before inflation does`, why: `Spending it isn't the answer either.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the windfall to the likely result.`,
        pairs: [
          [`Spent on a car`, `A new monthly payment`],
          [`Used to clear the card`, `Money freed each month`],
          [`Put into an asset`, `Income without your hours`],
          [`Left idle`, `No arrow anywhere`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your windfall plan now, before any money arrives. If $1,000 landed tomorrow, where would each part go? Be specific.`,
    starters: [`If $1,000 landed tomorrow:...`, `The part that would end up working for me:...`],
  },
  deepen: {
    title: `Every raise is a small windfall`,
    summary: `You don't need to win the lottery to face this test. Every raise, bonus and tax refund is a small windfall, and Robert says most people's pattern is to spend the increase. Rich dad's question is the same at every size: will this money end up in the expense column or the asset column?`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: "I'm in debt, so I need to make more money", more money may compound the problem, money puts a spotlight on what we don't know, windfalls (inheritance, pay raise, lottery) returning people to the same mess, "money only accentuates the cash-flow pattern running in your head", "a fool and his money is one big party". Jordan's numbers and the vending share are our worked example. Retold in our own words.`,
};

export default lesson;

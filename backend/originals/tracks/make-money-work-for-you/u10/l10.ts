import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 10 (Unit Challenge, course finale) — your freedom plan: every lesson in one five-year statement. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Your Freedom Plan`,
  summary: `The last lesson. A nine-year-old once took a job for ten cents an hour and learned that the rich don't work for money. Now it's your turn: five years, every lesson in the course, one statement. Then the only number that matters.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use lessons from every chapter in one plan`,
    `Watch money working for you grow from zero`,
    `Leave with your own 90-day plan`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Back on the front step`,
      beats: [
        { speaker: `narrator`, text: `Remember the boy in the plaster dust, holding a lead nickel? His father told him: "You're only poor if you give up. Most people only talk and dream of getting rich. You've done something."` },
        { speaker: `narrator`, text: `Thirty years of lessons later, Robert put it in one sentence for the end of his book: "It's what is in your head that determines what is in your hands."` },
      ],
      choice: {
        prompt: `Which line best sums up the whole course?`,
        options: [
          { text: `"Work hard, save, and you'll be fine."`, outcome: `That's the one formula most people know, and the one this course set out to replace.` },
          { text: `"The poor and middle class work for money. The rich have money work for them."`, outcome: `Lesson 1, and the whole course. Everything since has been how: read the numbers, buy assets, mind your own business, learn the rules, create options, make deals, learn to sell, beat the obstacles.`, best: true },
          { text: `"Money is the root of all evil."`, outcome: `That was poor dad. Rich dad said the lack of money is.` },
        ],
      },
    },
    {
      kind: `statement`,
      title: `Your next five years`,
      owner: `You`,
      period: `one month, five years from now`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3500 },
        { section: `expenses`, label: `Rent`, amount: 1200 },
        { section: `expenses`, label: `Living costs`, amount: 1700 },
        { section: `expenses`, label: `Card payment`, amount: 200 },
        { section: `liabilities`, label: `Credit card`, amount: 4000 },
      ],
      moves: [
        {
          prompt: `Year 1. You write your reason, clear the card, and start paying yourself first: $300 a month to the asset column. (Chapters 2, 9 and 10.)`,
          options: [
            { text: `Do it`, changes: [{ section: `liabilities`, label: `Credit card`, amount: -4000 }, { section: `expenses`, label: `Card payment`, amount: -200 }, { section: `assets`, label: `Asset column`, amount: 3600 }], note: `A liability gone and $3,600 of dollar employees hired. Fort Assets is built.`, best: true },
          ],
        },
        {
          prompt: `Year 2. You master one formula and buy your first real asset: a small share in a business run by a manager. Then a doodad card: a $40,000 car on finance. (Chapters 4 and 7.)`,
          options: [
            { text: `Buy the asset, skip the car`, changes: [{ section: `income`, label: `First asset income`, amount: 150, passive: true }], note: `Luxuries last. The car can come when an asset pays for it.`, best: true },
            { text: `Buy both`, changes: [{ section: `income`, label: `First asset income`, amount: 150, passive: true }, { section: `expenses`, label: `Car payment`, amount: 650 }, { section: `liabilities`, label: `Car loan`, amount: 38000 }], note: `The asset pays $150; the car takes $650. The Rat Race wins this round.` },
          ],
        },
        {
          prompt: `Year 3. A raise of $500 a month, and a new job offer that teaches you to sell. (Chapters 3 and 8.)`,
          options: [
            { text: `Take the learning job; put the raise into a second asset`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 500 }, { section: `income`, label: `Second asset income`, amount: 300, passive: true }], note: `Work to learn, and the raise has a job. The rich-get-richer loop is turning.`, best: true },
            { text: `Spend the raise on a bigger flat`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 500 }, { section: `expenses`, label: `Rent`, amount: 500 }], note: `As incomes go up, expenses go up as well: the dream couple's year.` },
          ],
        },
        {
          prompt: `Year 4. The market crashes. Everyone's selling and the news is terrifying. (Chapters 6, 7 and 9.)`,
          options: [
            { text: `Sell everything before it gets worse`, changes: [{ section: `income`, label: `First asset income`, amount: -150 }], note: `Chicken Little won. Doubt is expensive.` },
            { text: `It's a sale: make offers on bargains with change coming`, changes: [{ section: `income`, label: `Bargain rental (bought in the crash)`, amount: 450, passive: true }], note: `Profit is made in the buying. You did your homework, offered low, and someone said yes.`, best: true },
          ],
        },
        {
          prompt: `Year 5. Look at the top-right box. Count your Freedom Days: what's working for you, divided by your expenses, times 30. (Chapter 3.)`,
          options: [
            { text: `About a third of every month is covered`, changes: [], note: `On the best path, about $900 a month works for you against about $2,900 of expenses: roughly nine days in every month bought back from work, from a start of zero. And it grows every time you reinvest. Robert took until 47. You've started.`, best: true },
            { text: `Still zero`, changes: [], note: `Only if every move went the other way. Look at the box: on the rich dad path, about $900 a month is working for you.` },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `"Today, don't play it safe. Play it smart."`,
    },
  ],
  apply: {
    scenario: `The final challenge: the whole course.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did rich dad pay Robert after he complained about ten cents an hour?`,
        options: [
          { text: `Twenty-five cents`, why: `Less, not more.` },
          { text: `Nothing at all` },
          { text: `A dollar`, why: `He tested them with offers later, but paid nothing.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rule #1.`,
        template: `An asset puts money [[1]] my pocket. A liability takes money [[2]] of my pocket.`,
        blanks: [[`in`, `into`], [`out`]],
        distractors: [`near`, `away`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each chapter's story to its lesson.`,
        pairs: [
          [`The comic library`, `Money working without you`],
          [`Ray Kroc`, `Mind your own business`],
          [`Robin Hood`, `Learn the rules of tax`],
          [`The Phoenix note`, `Money is an agreement`],
          [`The Singapore reporter`, `Learn to sell`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Rich dad or poor dad?`,
        groups: [`Poor dad`, `Rich dad`],
        items: [
          { text: `"Our home is our biggest investment."`, group: 0 },
          { text: `"How can I afford it?"`, group: 1 },
          { text: `"Study hard and find a good company to work for."`, group: 0 },
          { text: `"Why not own the ladder?"`, group: 1 },
          { text: `"When I have extra money, I'll give."`, group: 0 },
          { text: `"Pay yourself first."`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Assets pay $1,200 a month. Expenses are $2,400. Freedom Days in a 30-day month? (a number)`,
        answers: [`15`, `fifteen`],
        placeholder: `Days`,
      },
      {
        kind: `orderLines`,
        prompt: `Rich dad's six lessons, in order.`,
        lines: [`The rich don't work for money`, `Financial literacy`, `Mind your own business`, `Taxes and corporations`, `The rich invent money`, `Work to learn`],
      },
      {
        kind: `mcq`,
        prompt: `What is the key to financial freedom, in rich dad's words?`,
        options: [
          { text: `Converting earned income into passive and portfolio income` },
          { text: `A bigger salary`, why: `That's more earned income.` },
          { text: `A paid-off house`, why: `That's still in expenses.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `A friend summarises your course. Which line is wrong?`,
        lines: [`Buy luxuries last, paid for by assets.`, `Avoid failure and you'll avoid losses, so you'll get rich.`, `Profits are made in the buying.`],
        bug: 1,
        fix: `People who avoid failure also avoid success.`,
        explanation: `Failure inspires winners. Losing is part of the process.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's closing line.`,
        tiles: [`Don't`, `play`, `it`, `safe.`, `Play`, `it`, `smart.`],
        distractors: [`slow.`],
      },
      {
        kind: `mcq`,
        prompt: `Which five obstacles stop even financially literate people?`,
        options: [
          { text: `Taxes, debt, bosses, banks and markets`, why: `They're inside us.` },
          { text: `Fear, cynicism, laziness, bad habits and arrogance` },
          { text: `Age, luck, family, country and school`, why: `Robert named five inner obstacles.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Which pillar of financial IQ?`,
        groups: [`Accounting`, `Law`],
        items: [
          { text: `Reading an income statement`, group: 0 },
          { text: `Earn, spend, then pay tax`, group: 1 },
          { text: `Spotting a liability on a loan form`, group: 0 },
          { text: `Protection from lawsuits`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the sophisticated investor's first question?`,
        options: [
          { text: `"How much can I borrow?"`, why: `How fast do I get my money back?` },
          { text: `"What's everyone else buying?"`, why: `That's the crowd.` },
          { text: `"How fast do I get my money back?"` },
        ],
        answer: 2,
      },
      {
        kind: `mcq`,
        prompt: `The hardest one. Tomorrow you get your first $1,000 windfall. Which single move uses the most of this course?`,
        options: [
          { text: `Spend it: you've earned a reward`, why: `Luxuries last.` },
          { text: `Leave it in your current account, just in case`, why: `Your dollar employees haven't been hired.` },
          { text: `Pay yourself first, buy a small asset you understand, and let its income buy the reward later` },
        ],
        answer: 2,
        explanation: `Pay yourself first, Rule #1, mind your own business, luxuries last, and money working for you, all in one choice.`,
      },
    ],
  },
  reflect: {
    prompt: `Your freedom plan. Update your statement one last time and write today's Freedom Days. Then write your plan for the next 90 days: your reason, how much you'll pay yourself first, the formula you'll learn, and the first asset you'll buy.`,
    starters: [`My Freedom Days today: ...`, `My reason:...`, `I'll pay myself first: $... a month`, `The formula I'll learn:...`, `My first (or next) asset:...`],
  },
  deepen: {
    title: `Two gifts`,
    summary: `Robert ends the book with two gifts we all have: our minds and our time. "With each dollar bill that enters your hand, you, and only you, have the power to determine your destiny. Spend it foolishly, and you choose to be poor. Spend it on liabilities, and you join the middle class. Invest it in your mind and learn how to acquire assets, and you will be choosing wealth." Every day, with every dollar, you decide. Come back to this course whenever a big money decision arrives.`,
  },
  notes: `Course finale: synthesis of the whole book — the lead nickels and "you're only poor if you give up" (Lesson 1), "it's what is in your head that determines what is in your hands" and "today, don't play it safe, play it smart" (Final Thoughts), the six lessons, Rule #1, the patterns, three bosses, Kroc, Robin Hood, the Phoenix note, the reporter, the five obstacles, the ten steps, three incomes, and "Take Action!" (two gifts: mind and time; every dollar a choice to be rich, poor or middle class). The five-year statement is our challenge scenario. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 9 (Pressure) — the side business at tax time, and the dinner-table argument. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Tax Time`,
  summary: `Your side business made $20,000 this year, on top of your job. Tax time is here, your accountant has questions, and at Sunday dinner your uncle says the rich should just pay more. Chapter 5, all at once.`,
  minutes: 13,
  outcomes: [
    `Apply the business-owner order to side income`,
    `Use the four pillars under pressure`,
    `Answer the "tax the rich" argument calmly`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The side business`,
      owner: `Ana: nurse, and weekend photographer`,
      period: `one year`,
      start: [
        { section: `income`, label: `Photography business`, amount: 20000 },
      ],
      moves: [
        {
          prompt: `Ana's first instinct: treat the $20,000 like wages. Earn, pay tax, then spend. At 30%, what's left?`,
          options: [
            { text: `$14,000, and all her business costs come out of that`, changes: [{ section: `expenses`, label: `Tax on all of it`, amount: 6000 }], note: `The employee order applied to a business. Cameras, lenses, travel to shoots and her phone all get paid with after-tax money.`, best: true },
          ],
        },
        {
          prompt: `Her accountant asks: "Did you pay for equipment, travel to shoots, software, a share of your phone?" Robert lists the kinds of costs a business can pay first: car costs, insurance, repairs, some meals. Ana's genuine business costs come to $7,000.`,
          options: [
            { text: `Earn, spend, then pay tax on what's left`, changes: [{ section: `expenses`, label: `Tax on all of it`, amount: -6000 }, { section: `expenses`, label: `Business costs (paid first)`, amount: 7000 }, { section: `expenses`, label: `Tax on what's left`, amount: 3900 }], note: `Same year, same work. Tax falls from $6,000 to $3,900 because it's charged on what's left after real costs. The law pillar at work, done legally, with an accountant who knows the local rules.`, best: true },
          ],
        },
        {
          prompt: `She has $9,100 left after costs and tax. What does she do with it?`,
          options: [
            { text: `Put it into an asset that pays her`, changes: [{ section: `assets`, label: `Dividend shares`, amount: 9100 }, { section: `income`, label: `Dividends`, amount: 450, passive: true }], note: `The business funds the asset column. Each dollar becomes an employee.`, best: true },
            { text: `A holiday: she earned it`, changes: [{ section: `expenses`, label: `Holiday`, amount: 9100 }], note: `She did earn it. But in rich dad's order, the asset buys the holiday, not the other way round.` },
          ],
        },
      ],
    },
    {
      kind: `story`,
      title: `Sunday dinner`,
      beats: [
        { speaker: `narrator`, text: `At dinner, Ana's uncle bangs the table. "The rich don't pay their fair share. They should be taxed until it hurts!"` },
      ],
      choice: {
        prompt: `What's the reply closest to Chapter 5?`,
        options: [
          { text: `"You're right, tax them more!"`, outcome: `That's the Robin Hood idea. Rich dad said that every time it's tried, the rich react, and the bill lands on the middle class.` },
          { text: `"In rich dad's view, the rich find legal ways round it and the middle class end up paying. I'd rather learn the rules."`, outcome: `Calm, and true to the book. You're not defending anyone: you're refusing to stay uninformed.`, best: true },
          { text: `"Taxes are theft, I won't pay."`, outcome: `Rich dad was law-abiding. He knew the law because not knowing it was expensive. He played by the rules, smarter.` },
        ],
      },
    },
  ],
  apply: {
    scenario: `Tax time, under pressure.`,
    items: [
      {
        kind: `mcq`,
        prompt: `On Ana's statement, why did her tax fall from $6,000 to $3,900?`,
        options: [
          { text: `She hid income`, why: `Nothing was hidden. Her real costs were paid first.` },
          { text: `Tax was charged on what was left after genuine business costs` },
          { text: `She paid it late`, why: `It's about order, not timing.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Ana's business, done the rich dad way.`,
        lines: [`Earn`, `Pay genuine business costs`, `Pay tax on what's left`, `Buy an asset with the rest`],
      },
      {
        kind: `sortGroups`,
        prompt: `Which pillar is Ana using?`,
        groups: [`Accounting`, `Law`],
        items: [
          { text: `Tracking every cost of the business`, group: 0 },
          { text: `Knowing which costs can be paid before tax`, group: 1 },
          { text: `Reading her year-end numbers`, group: 0 },
          { text: `Asking an accountant about local rules`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many dollars did Ana have left to invest after costs and tax? (a number)`,
        answers: [`9100`, `9,100`, `$9100`, `$9,100`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on the law.`,
        template: `He knew the law because it was [[1]] not to know it.`,
        blanks: [[`expensive`]],
        distractors: [`illegal`, `easy`],
      },
      {
        kind: `mcq`,
        prompt: `What's the uncle's view called in this chapter?`,
        options: [
          { text: `The Robin Hood idea` },
          { text: `The 1031 rule`, why: `That's a property tax rule.` },
          { text: `The scoreboard`, why: `That's how government and business are measured.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Ana's friend has a side business too. Which line breaks rich dad's rules?`,
        lines: [`I'll keep records of every business cost.`, `I'll just not declare the cash jobs.`, `I'll ask an accountant what I can pay before tax.`],
        bug: 1,
        fix: `I'll declare everything and use the legal rules.`,
        explanation: `Rich dad played the game smarter, not dishonestly. He was law-abiding.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reply to the uncle.`,
        tiles: [`I'd`, `rather`, `learn`, `the`, `rules.`],
        distractors: [`break`],
      },
      {
        kind: `mcq`,
        prompt: `Why does the $9,100 belong in an asset first, by Chapter 4 and 5 logic?`,
        options: [
          { text: `Holidays are wasteful`, why: `Rich dad loved luxuries, bought last.` },
          { text: `Assets are tax-free`, why: `Not the point.` },
          { text: `So the asset can pay for luxuries later, and keep working` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each moment to its lesson.`,
        pairs: [
          [`Treating side income like wages`, `The employee order`],
          [`Paying real costs first`, `Earn, spend, pay taxes`],
          [`The uncle's outburst`, `The Robin Hood idea`],
          [`Asking the accountant`, `The law pillar`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: if you earn any money outside your job (or plan to), list its genuine costs this year. Write one question to ask a local accountant about the order of earn, spend, then tax.`,
    starters: [`Side income (or planned):...`, `Its genuine costs:...`, `My question for an accountant:...`],
  },
  deepen: {
    title: `Robert's own list`,
    summary: `Robert wrote that by owning a corporation, "your vacations can be board meetings in Hawaii", and that car payments, insurance, repairs and health-club memberships could be company expenses, with restaurant meals partly so, "but it's done legally with pre-tax dollars". The details depend on the country and the rules of the day, which is exactly why rich dad paid for the best advice.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 4: tax advantages of a corporation (earn, spend, pay taxes; vacations as board meetings in Hawaii; car payments, insurance, repairs, health-club memberships; restaurant meals partial; "done legally with pre-tax dollars"), the four pillars, the Robin Hood idea, rich dad as law-abiding. Ana's photography business and the dinner scene are our pressure scenario; tax rates and allowable costs vary by country. Retold in our own words.`,
};

export default lesson;

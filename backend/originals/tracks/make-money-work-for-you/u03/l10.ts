import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 10 (Unit Challenge) — a year in the race; all of Chapter 3, ending on Freedom Days. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: A Year in the Race`,
  summary: `Twelve months squeezed into four moves: a raise, a loan offer, a "smart" consolidation, and a chance most people miss. Every lesson from Chapter 3 is in here. At the end, count your Freedom Days.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every Chapter 3 lesson in one year of choices`,
    `Avoid the dream couple's traps under pressure`,
    `Calculate Freedom Days at the end`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Your year`,
      owner: `You`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3800 },
        { section: `expenses`, label: `Rent`, amount: 1300 },
        { section: `expenses`, label: `Living costs`, amount: 1500 },
        { section: `expenses`, label: `Card payment`, amount: 250 },
        { section: `expenses`, label: `Car payment`, amount: 350 },
        { section: `liabilities`, label: `Credit card`, amount: 5000 },
        { section: `liabilities`, label: `Car loan`, amount: 9000 },
      ],
      moves: [
        {
          prompt: `March. A raise: +$500 a month. A friend says: "Now you can afford a mortgage on that new-build."`,
          options: [
            { text: `Sign up for the new-build`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 500 }, { section: `expenses`, label: `Rent`, amount: -1300 }, { section: `expenses`, label: `Mortgage, tax, insurance`, amount: 2000 }, { section: `liabilities`, label: `Mortgage`, amount: 320000 }], note: `Cash flow just dropped. The raise and then some went to the bank and the government.` },
            { text: `Keep renting for now and keep the raise`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 500 }], note: `Mirror thinking: "Does this make sense?" A home will come, after an asset can help pay for it.`, best: true },
          ],
        },
        {
          prompt: `June. The bank offers to roll your card into a cheap long loan, "lower payments!"`,
          options: [
            { text: `Take it and keep using the card`, changes: [{ section: `expenses`, label: `Card payment`, amount: -100 }, { section: `expenses`, label: `New spending on the card`, amount: 200 }], note: `The dream couple's trap. Lower payments, longer debt, and the habit starts again.` },
            { text: `Pay the card off over a few months with the raise, and cut it up`, changes: [{ section: `liabilities`, label: `Credit card`, amount: -5000 }, { section: `expenses`, label: `Card payment`, amount: -250 }], note: `Stop digging. A liability gone, and $250 a month freed for good.`, best: true },
          ],
        },
        {
          prompt: `September. A colleague is selling her share in a small storage unit business: $6,000 for income of about $90 a month. You've saved $6,000 by now.`,
          options: [
            { text: `Pass: too risky`, changes: [], note: `It might be risky for someone who can't read the numbers. Can you? $90 a month on $6,000, from an asset you can check.` },
            { text: `Check the numbers, then buy it`, changes: [{ section: `assets`, label: `Storage business share`, amount: 6000 }, { section: `income`, label: `Storage income`, amount: 90, passive: true }], note: `Your first arrow up from the asset column. The rich-get-richer loop has started.`, best: true },
          ],
        },
        {
          prompt: `December. Count the days. If you stopped working today, how many days of each month would your assets cover?`,
          options: [
            { text: `Zero`, changes: [], note: `Look at the box on the right. If you bought the storage share, it isn't zero any more: $90 against your monthly expenses is about 1 day.` },
            { text: `About one day a month`, changes: [], note: `About one. Tiny? It's the first day of freedom you've ever owned, and it can only grow from here.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 3 in one line: working harder feeds the company, the government and the bank. Buy assets first, then let them pay for the house.`,
    },
  ],
  apply: {
    scenario: `Chapter 3 challenge.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The dream couple's story.`,
        lines: [`Small flat, two incomes`, `Dream house`, `New car and furniture`, `Cards maxed`, `Consolidation loan`, `Shopping "just to look"`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each idea to its lesson.`,
        pairs: [
          [`Three bosses`, `Company, government, bank`],
          [`Three losses`, `Time, capital, education`],
          [`Three powers`, `Sword, jewel, mirror`],
          [`Fuller's wealth`, `Days you could survive`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the number-one expense for most people, according to Robert?`,
        options: [
          { text: `Housing`, why: `He named taxes.` },
          { text: `Food`, why: `He named taxes.` },
          { text: `Taxes` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Assets pay $900 a month. Expenses are $2,700. Freedom Days in a 30-day month? (a number)`,
        answers: [`10`, `ten`],
        placeholder: `Days`,
      },
      {
        kind: `sortGroups`,
        prompt: `Which column?`,
        groups: [`Asset`, `Liability`],
        items: [
          { text: `The new-build you'd live in`, group: 1 },
          { text: `Storage business share`, group: 0 },
          { text: `Consolidation loan`, group: 1 },
          { text: `Rental unit paying more than it costs`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Wealthy vs rich.`,
        template: `When assets cover all your expenses, you're [[1]]. When asset income keeps growing beyond that, you're getting [[2]].`,
        blanks: [[`wealthy`], [`rich`, `richer`]],
        distractors: [`retired`, `lucky`],
      },
      {
        kind: `mcq`,
        prompt: `Which question does the mirror ask?`,
        options: [
          { text: `"Does this make sense?"` },
          { text: `"What will people think?"`, why: `That's the crowd.` },
          { text: `"Can I get a loan?"`, why: `That's the bank.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 3 is wrong?`,
        lines: [`A raise can push you into a higher tax band.`, `Your home is usually your best asset.`, `The best deals go to sophisticated investors first.`],
        bug: 1,
        fix: `The home you live in usually takes money out every month.`,
        explanation: `By rich dad's rule, it's a liability.`,
      },
      {
        kind: `mcq`,
        prompt: `What does Robert do before upgrading his house?`,
        options: [
          { text: `Waits for a raise`, why: `He buys assets first.` },
          { text: `Buys assets that generate the cash flow to pay for it` },
          { text: `Sells his shares`, why: `He'd be emptying the asset column.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reason the rich get richer.`,
        tiles: [`Assets`, `pay`, `income,`, `and`, `income`, `buys`, `more`, `assets.`],
        distractors: [`spends`],
      },
      {
        kind: `sortGroups`,
        prompt: `Crowd or mirror?`,
        groups: [`Crowd`, `Mirror`],
        items: [
          { text: `"Everyone our age is buying."`, group: 0 },
          { text: `"What will this do to my cash flow?"`, group: 1 },
          { text: `"The bank says we can afford it."`, group: 0 },
          { text: `"Which asset pays for this?"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Why can't most middle-class families take a "deal of a lifetime" when it arrives?`,
        options: [
          { text: `They're not told about it`, why: `Often they are. They can't act.` },
          { text: `Working hard, taxed to the max and loaded with debt, they have nothing to buy it with` },
          { text: `Deals of a lifetime are scams`, why: `Robert says real ones exist.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: update your statement and recalculate your Freedom Days. Write the number, and the one change from this chapter that would add the most days.`,
    starters: [`My Freedom Days today: ...`, `The change that would add the most days:...`],
  },
  deepen: {
    title: `Next: your own business`,
    summary: `You've seen why working harder doesn't get you out. Chapter 4 opens with Ray Kroc in a bar with a room full of MBA students, asking "What business am I in?" Their answer is wrong, and so is almost everyone's.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2 (rest of the chapter): the young couple, the three bosses, the house argument, three losses, taxes as the biggest expense, the three powers, Fuller's wealth, why the rich get richer, deals of a lifetime. The year of choices is our challenge scenario. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 10 (Unit Challenge) — start your own business on paper; all of Chapter 4. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: Your Own Business`,
  summary: `One month to start minding your own business: a padded net worth to clean up, a shop that wants you behind the counter, a luxury calling, and your first dollar employees. Everything from Chapter 4.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every Chapter 4 lesson in one month of choices`,
    `Start a real asset column alongside a job`,
    `Update your Freedom Days`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Minding your own business`,
      owner: `You, nurse by profession`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3600 },
        { section: `expenses`, label: `Rent`, amount: 1200 },
        { section: `expenses`, label: `Living costs`, amount: 1700 },
        { section: `assets`, label: `Savings`, amount: 8000 },
        { section: `assets`, label: `Car (on your loan form)`, amount: 12000 },
        { section: `liabilities`, label: `Car loan`, amount: 6000 },
      ],
      moves: [
        {
          prompt: `First, clean up. Your car is listed as an asset. By rich dad's rule, should it stay there?`,
          options: [
            { text: `Yes: it's worth $12,000`, changes: [], note: `Value isn't the test. It takes money out every month. Net worth is often worth less than you think.` },
            { text: `No: it costs me every month, so it doesn't count`, changes: [{ section: `assets`, label: `Car (on your loan form)`, amount: -12000 }], note: `Honest statement. Now the asset column shows what really works for you: so far, nothing.`, best: true },
          ],
        },
        {
          prompt: `A friend offers you half of her sandwich shop for $8,000, if you work the counter every weekend.`,
          options: [
            { text: `Buy it and work weekends`, changes: [{ section: `assets`, label: `Savings`, amount: -8000 }], note: `If you have to work there, it's not a business: it's a second job. Robert would call it your job, not your asset.` },
            { text: `Pass, and look for something that runs without you`, changes: [], note: `Right. Keep your day job, and mind your own business with assets that don't need your presence.`, best: true },
          ],
        },
        {
          prompt: `You find a share in a self-storage business run by its manager: $8,000 for about $110 a month.`,
          options: [
            { text: `Buy it`, changes: [{ section: `assets`, label: `Savings`, amount: -8000 }, { section: `assets`, label: `Storage business share`, amount: 8000 }, { section: `income`, label: `Storage income`, amount: 110, passive: true }], note: `Eight thousand dollar employees, hired. They work 24 hours a day.`, best: true },
            { text: `Keep the savings idle`, changes: [], note: `Safe, but no arrow into income. Your dollars aren't working yet.` },
          ],
        },
        {
          prompt: `Doodad card! A $2,000 designer bag, "treat yourself". Your only spare money is in the storage share.`,
          options: [
            { text: `Sell some of the share to buy it`, changes: [{ section: `assets`, label: `Storage business share`, amount: -2000 }, { section: `income`, label: `Storage income`, amount: -28 }], note: `You fired a quarter of your employees for a bag. Luxuries first, the poor and middle-class way.` },
            { text: `Not yet: let the storage income save up for it`, changes: [], note: `Luxuries last. In about a year and a half, the storage share will have paid for the bag, and still be working.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 4 in one line: your profession pays the bills; your business is your asset column. Keep your job, hire your dollars, buy luxuries last.`,
    },
  ],
  apply: {
    scenario: `Chapter 4 challenge.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Ray Kroc say his business was?`,
        options: [
          { text: `Real estate` },
          { text: `Hamburgers`, why: `That's the students' answer.` },
          { text: `Advertising`, why: `Not his answer.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Real asset or not?`,
        groups: [`Real asset`, `Not`],
        items: [
          { text: `Sandwich shop you work in every weekend`, group: 1 },
          { text: `Storage business share run by a manager`, group: 0 },
          { text: `The car on your loan form`, group: 1 },
          { text: `Royalties from a book`, group: 0 },
          { text: `Notes paying interest`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Two rules.`,
        template: `If I have to work there, it's my [[1]]. The rich buy luxuries [[2]].`,
        blanks: [[`job`], [`last`]],
        distractors: [`business`, `first`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each story to its lesson.`,
        pairs: [
          [`Ray Kroc`, `Know your real business`],
          [`"Do you own the bank?"`, `Profession vs business`],
          [`The padded loan form`, `Net worth is worth less`],
          [`Kim's Mercedes`, `Let assets buy luxuries`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Assets pay $300 a month. Expenses are $3,000. Freedom Days in a 30-day month? (a number)`,
        answers: [`3`, `three`],
        placeholder: `Days`,
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert keep his day job for years?`,
        options: [
          { text: `He couldn't find anything else`, why: `He chose to.` },
          { text: `Most new companies fail, so he built assets alongside the job` },
          { text: `He was told to by Xerox`, why: `It was rich dad's advice.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 4 is wrong?`,
        lines: [`Each dollar in the asset column is an employee.`, `Buy luxuries first so you stay motivated.`, `Buy assets you love and understand.`],
        bug: 1,
        fix: `Buy luxuries last, paid for by assets.`,
        explanation: `Luxuries first is the poor and middle-class pattern.`,
      },
      {
        kind: `orderLines`,
        prompt: `Minding your own business, start to finish.`,
        lines: [`Keep your day job`, `Make your statement honest`, `Buy a real asset`, `Never let its dollars out`, `Let it pay for luxuries`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's rule.`,
        tiles: [`If`, `you`, `don't`, `love`, `it,`, `you`, `won't`, `take`, `care`, `of`, `it.`],
      },
      {
        kind: `mcq`,
        prompt: `How many hours a day can a dollar employee work?`,
        options: [
          { text: `8`, why: `That's a person.` },
          { text: `12`, why: `More.` },
          { text: `24` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Income column or asset column thinking?`,
        groups: [`Income column`, `Asset column`],
        items: [
          { text: `"Maybe a second job."`, group: 0 },
          { text: `"Which asset can these dollars buy?"`, group: 1 },
          { text: `"If only I got promoted."`, group: 0 },
          { text: `"Does it run without me?"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Your sandwich-shop friend says, "But it's a business, so it's an asset!" Best reply?`,
        options: [
          { text: `"You're right, all businesses are assets."`, why: `Not by Robert's rule.` },
          { text: `"Only if it runs without us. If we have to work there, it's a job."` },
          { text: `"Businesses always fail."`, why: `Many do, but that's not the point.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: update your statement honestly (move anything that costs you into liabilities) and recalculate your Freedom Days. Write the number of dollar employees you have working.`,
    starters: [`Dollar employees working for me: $...`, `My Freedom Days today: ...`, `My next hire:...`],
  },
  deepen: {
    title: `Next: the tax game`,
    summary: `You've started your own business. Chapter 5 is what rich dad called the biggest secret of the rich. It starts with Robin Hood, whom rich dad called a crook, and ends with the order in which the rich earn, spend and pay tax.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3 (whole chapter): Kroc, profession vs business, net worth worth less, real assets and "if I have to work there it's a job", buy what you love, keep your day job, dollar employees, luxuries last. The month is our challenge scenario. Retold in our own words.`,
};

export default lesson;

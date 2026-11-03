import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 8 — luxuries last: Kim's Mercedes, bought by the apartment houses. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Luxuries Last`,
  summary: `Robert's wife Kim wanted a Mercedes. She got one, without a loan, without extra work and without any risk. She just had to wait four years. Here's how an apartment building bought her a car.`,
  minutes: 12,
  outcomes: [
    `Explain "the rich buy luxuries last"`,
    `Show how an asset can pay for a luxury`,
    `Explain why luxuries on credit get resented`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Kim's Mercedes`,
      beats: [
        { speaker: `narrator`, text: `Kim and Robert owned apartment buildings. Kim wanted a Mercedes. The easy road was obvious: a car loan, paid from their salaries, like everyone else.` },
        { speaker: `narrator`, text: `Instead, she waited. For four years, the real estate portfolio grew, until it threw off enough extra cash flow to pay for the car.` },
      ],
      choice: {
        prompt: `Why would anyone wait four years for a car they could have had tomorrow?`,
        options: [
          { text: `Because the asset paid for it, so it cost no extra work or risk`, outcome: `That's it. "The apartment house bought the car." And it meant more to her: proof she knew how to grow her asset column.`, best: true },
          { text: `Because Mercedes had a waiting list`, outcome: `No: she was waiting for her assets to be able to pay for it.` },
          { text: `Because she didn't really want it`, outcome: `She wanted it. She wanted it paid for by an asset, not by her sweat.` },
        ],
      },
    },
    {
      kind: `statement`,
      title: `Who pays for the car?`,
      owner: `Two ways to buy the same car`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary`, amount: 5000 },
        { section: `income`, label: `Apartment building cash flow`, amount: 1200, passive: true },
        { section: `expenses`, label: `Living costs`, amount: 4500 },
      ],
      moves: [
        {
          prompt: `The car costs $900 a month. Who should pay?`,
          options: [
            { text: `The apartment building's cash flow`, changes: [{ section: `expenses`, label: `Car payment`, amount: 900 }], note: `The asset pays. If the salary stopped tomorrow, the car would still be covered. That's a true luxury: a reward for building an asset.`, best: true },
            { text: `The salary, with a new loan, and spend the building's cash flow too`, changes: [{ section: `expenses`, label: `Car payment`, amount: 900 }, { section: `expenses`, label: `More spending`, amount: 1200 }, { section: `liabilities`, label: `Car loan`, amount: 45000 }], note: `Same car, but now it's bought with sweat, and the asset's cash flow is spent too. This is the car people end up resenting.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Luxuries last.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Who bought Kim's Mercedes?`,
        options: [
          { text: `Robert, from his salary`, why: `Neither salary paid for it.` },
          { text: `A bank loan`, why: `No loan.` },
          { text: `The apartment buildings' cash flow` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years did Kim wait for the Mercedes? (a number)`,
        answers: [`4`, `four`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's rule.`,
        template: `The rich buy luxuries [[1]]. The poor and middle class buy them [[2]].`,
        blanks: [[`last`], [`first`]],
        distractors: [`never`, `cheap`],
      },
      {
        kind: `sortGroups`,
        prompt: `Luxury bought first or last?`,
        groups: [`First (sweat and credit)`, `Last (asset-paid)`],
        items: [
          { text: `A boat on a five-year loan`, group: 0 },
          { text: `A holiday paid by dividend income`, group: 1 },
          { text: `Jewellery on a store card`, group: 0 },
          { text: `A car paid for by rental income`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do people often end up resenting luxuries bought on credit?`,
        options: [
          { text: `The debt becomes a burden` },
          { text: `They go out of fashion`, why: `Robert's point was the debt.` },
          { text: `Friends get jealous`, why: `It's the payments.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`The`, `apartment`, `house`, `bought`, `the`, `car.`],
        distractors: [`bank`],
      },
      {
        kind: `findBug`,
        prompt: `Kofi's plan for a new watch. Which step breaks "luxuries last"?`,
        lines: [`I'll buy a small asset first.`, `I'll put the watch on a payment plan today.`, `When the asset pays enough, it buys the watch.`],
        bug: 1,
        fix: `I'll wait until the asset pays for it.`,
        explanation: `A payment plan makes the watch a liability bought with sweat.`,
      },
      {
        kind: `mcq`,
        prompt: `Why did the Mercedes mean more to Kim than "just another pretty car"?`,
        options: [
          { text: `It was a rare model`, why: `It was what it proved.` },
          { text: `It proved she knew how to grow her asset column` },
          { text: `It was a gift`, why: `Her assets paid for it.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Luxuries last, in order.`,
        lines: [`Build the asset`, `Let the cash flow grow`, `Let the cash flow pay for the luxury`, `Enjoy it, guilt-free`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the buyer to the result.`,
        pairs: [
          [`Buys luxuries first, on credit`, `Looks rich, gets deeper in debt`],
          [`Buys luxuries last, from assets`, `A true reward`],
          [`Buys to impress friends`, `Keeping up with the Joneses`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick one luxury you want. Write the monthly cost, and the asset that could pay for it. How long would you have to wait?`,
    starters: [`The luxury:... about $... a month`, `The asset that could pay for it:...`, `How long I'd wait:...`],
  },
  deepen: {
    title: `Bored and on credit`,
    summary: `Most people, Robert says, buy a new car or another luxury on impulse, on credit. They feel bored and want a new toy. The old-money families do it the other way round: build the asset column first, then let its income buy the luxuries. "The poor and middle class buy luxuries with their own sweat, blood and children's inheritance."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3: "rich people buy luxuries last, while the poor and middle class tend to buy luxuries first", looking rich while getting deeper in debt, old money building the asset column first, "a true luxury is a reward for investing in and developing a real asset", Kim's Mercedes paid for by the apartment houses after four years ("the apartment house bought the car"), luxuries on credit resented, buying on impulse when bored, "sweat, blood and children's inheritance". The two-buyer statement is our worked example. Retold in our own words.`,
};

export default lesson;

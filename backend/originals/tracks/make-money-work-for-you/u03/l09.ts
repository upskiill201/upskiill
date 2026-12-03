import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 9 (Pressure) — the bigger house: buy the asset that pays for it first. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `The Bigger House`,
  summary: `A raise lands, a baby's on the way, and your partner has found the perfect bigger house. Everyone says it's the obvious move. This is the moment the dream couple got wrong. Can you get it right without saying no to the house?`,
  minutes: 13,
  outcomes: [
    `Run a house upgrade through the statement`,
    `Use Robert's order: assets first, then the bigger house`,
    `Talk about it with a partner without killing the dream`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The perfect house`,
      owner: `Priya and Sam, expecting a baby`,
      period: `one month`,
      start: [
        { section: `income`, label: `Two salaries (after tax)`, amount: 7000 },
        { section: `expenses`, label: `Mortgage payment`, amount: 1800 },
        { section: `expenses`, label: `Property tax and insurance`, amount: 400 },
        { section: `expenses`, label: `Living costs`, amount: 2600 },
        { section: `expenses`, label: `Car payment`, amount: 400 },
        { section: `assets`, label: `Savings`, amount: 15000 },
        { section: `liabilities`, label: `Mortgage`, amount: 300000 },
      ],
      moves: [
        {
          prompt: `Sam gets a $900-a-month raise. The perfect house costs $150,000 more. The bank says yes on the spot. What now?`,
          options: [
            { text: `Buy it now, with the savings as the deposit`, changes: [{ section: `income`, label: `Two salaries (after tax)`, amount: 900 }, { section: `assets`, label: `Savings`, amount: -15000 }, { section: `expenses`, label: `Mortgage payment`, amount: 1000 }, { section: `expenses`, label: `Property tax and insurance`, amount: 250 }, { section: `liabilities`, label: `Mortgage`, amount: 135000 }], note: `The whole raise is gone, plus $350 more a month, and the savings with it. That's the dream couple's move.` },
            { text: `Keep the house in sight, but buy an asset first`, changes: [{ section: `income`, label: `Two salaries (after tax)`, amount: 900 }], note: `Not no: not yet. Robert's rule: "When I want a bigger house, I first buy assets that will generate the cash flow to pay for the house."`, best: true },
          ],
        },
        {
          prompt: `Using $12,000 of savings plus the raise for a year, they buy a small rental unit that pays $650 a month after its own costs.`,
          options: [
            { text: `Buy the rental`, changes: [{ section: `assets`, label: `Savings`, amount: -12000 }, { section: `assets`, label: `Small rental unit`, amount: 90000 }, { section: `liabilities`, label: `Rental mortgage`, amount: 78000 }, { section: `income`, label: `Rental income (after its costs)`, amount: 650, passive: true }], note: `An arrow into income that doesn't need either of their jobs.`, best: true },
          ],
        },
        {
          prompt: `Two years later the rental pays $650 and the raise is still there. Now the bigger house costs $1,250 a month more. Who pays for it?`,
          options: [
            { text: `The rental and the raise together`, changes: [{ section: `expenses`, label: `Mortgage payment`, amount: 1000 }, { section: `expenses`, label: `Property tax and insurance`, amount: 250 }, { section: `liabilities`, label: `Mortgage`, amount: 150000 }], note: `They got the house, and an asset is paying a big part of it. Just like Kim's Mercedes in Chapter 4: the asset bought the luxury.`, best: true },
            { text: `Their salaries alone, like everyone else`, changes: [{ section: `expenses`, label: `Mortgage payment`, amount: 1000 }, { section: `expenses`, label: `Property tax and insurance`, amount: 250 }, { section: `liabilities`, label: `Mortgage`, amount: 150000 }], note: `Same house either way. The difference is that the rental now covers more than half of the extra cost, and keeps paying if either of them loses a job.` },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Saying "not yet" to a dream is easier than saying "no". Make the plan: which asset will pay for it, and when.`,
    },
  ],
  apply: {
    scenario: `The bigger house, under pressure.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What made the best path different from the dream couple?`,
        options: [
          { text: `They never got the bigger house`, why: `They did, two years later.` },
          { text: `They bought an asset first, and it helped pay for the house` },
          { text: `They earned more`, why: `Same raise on both paths.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's order, in their story.`,
        lines: [`The raise arrives`, `Buy an asset`, `Let it pay for a while`, `Buy the bigger house`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did the rental pay each month after its own costs, in dollars? (a number)`,
        answers: [`650`, `$650`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Dream-couple move or rich-dad move?`,
        groups: [`Dream couple`, `Rich dad`],
        items: [
          { text: `Use all savings as a deposit on a bigger home`, group: 0 },
          { text: `Buy an asset whose income covers the upgrade`, group: 1 },
          { text: `Take the biggest loan the bank offers`, group: 0 },
          { text: `Upgrade after asset income grows`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's rule.`,
        template: `When I want a bigger house, I first buy [[1]] that will generate the cash [[2]] to pay for it.`,
        blanks: [[`assets`], [`flow`]],
        distractors: [`shares`, `loan`],
      },
      {
        kind: `mcq`,
        prompt: `Sam's partner says, "So you're saying no to our home?" Best reply?`,
        options: [
          { text: `"Yes. Houses are liabilities."`, why: `True by the rule, but it kills the conversation.` },
          { text: `"Fine, let's buy it now."`, why: `That's the dream couple's move.` },
          { text: `"I'm saying not yet. Let's buy something that pays for it first."` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Their friends' upgrade plan. Which step risks everything?`,
        lines: [`List every new monthly cost of the bigger house.`, `Put every dollar of savings into the deposit.`, `Make sure an asset covers part of the extra cost.`],
        bug: 1,
        fix: `Keep savings for buying an asset first.`,
        explanation: `With no savings and no asset, one job loss puts the whole house at risk.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the line.`,
        tiles: [`Not`, `no:`, `not`, `yet.`],
        distractors: [`never.`],
      },
      {
        kind: `mcq`,
        prompt: `Why does the rental matter even after they move?`,
        options: [
          { text: `It keeps paying if either of them loses a job` },
          { text: `It makes the new house cheaper to buy`, why: `It helps pay the monthly cost, not the price.` },
          { text: `It's tax-free`, why: `Not the point here.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each choice to its result.`,
        pairs: [
          [`House first`, `Raise gone, savings gone`],
          [`Asset first`, `Income that helps pay the house`],
          [`Biggest loan possible`, `Most money in expenses`],
          [`"Not yet"`, `The dream, with a plan`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick one big thing you want (a home, a car, a trip). Write the monthly cost, and the asset that could pay for it first.`,
    starters: [`What I want:... It would cost $... a month`, `An asset that could pay for it:...`],
  },
  deepen: {
    title: `Luxuries last`,
    summary: `Rich dad's rule for every luxury, not just houses: the rich buy luxuries last, the poor and middle class buy them first. In Chapter 4, Robert's wife Kim waits four years for her Mercedes, until her apartment buildings pay for it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lessons 2–3: "when I want a bigger house, I first buy assets that will generate the cash flow to pay for the house", the young couple's dream-house trap, luxuries last. Priya and Sam's numbers are our pressure scenario. Retold in our own words.`,
};

export default lesson;

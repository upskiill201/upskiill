import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 2 — start small, plant seeds: the Portland gingerbread house to 30 units in Phoenix. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Start Small, Plant Seeds`,
  summary: `1989, Portland, Oregon. Robert is out jogging when he meets a tired man beside a For Sale sign that's been up for a year. Half an hour later Robert owns a little gingerbread house that makes him less than $40 a month. Watch what it becomes.`,
  minutes: 14,
  outcomes: [
    `Follow Robert's chain from one small house to 30 units`,
    `Explain "plant seeds in the asset column"`,
    `Say why "secure" investments often grow slowly`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `From a gingerbread house`,
      owner: `Robert and Kim`,
      period: `one month`,
      start: [],
      moves: [
        {
          prompt: `"What are you asking for your house?" "Make me an offer. Nobody even comes to look any more." Robert offers $45,000 on a house really worth $65,000, $5,000 down. A college professor rents it.`,
          options: [
            { text: `Buy it`, changes: [{ section: `assets`, label: `Gingerbread house, Portland`, amount: 45000 }, { section: `liabilities`, label: `Mortgage`, amount: 40000 }, { section: `income`, label: `Cash flow after all costs`, amount: 40, passive: true }], note: `After mortgage, expenses and management fees: a little under $40 a month. "Hardly exciting." But it's a seed.`, best: true },
          ],
        },
        {
          prompt: `A year later, California buyers flood in. He sells for $95,000, moves the $40,000 gain into a tax-deferred exchange, and finds a 12-unit building near the Intel plant whose owners live in Germany and want out.`,
          options: [
            { text: `Offer $275,000 on a $450,000 building; they settle on $300,000`, changes: [{ section: `assets`, label: `Gingerbread house, Portland`, amount: -45000 }, { section: `liabilities`, label: `Mortgage`, amount: -40000 }, { section: `income`, label: `Cash flow after all costs`, amount: -40 }, { section: `assets`, label: `12 units, Beaverton`, amount: 300000 }, { section: `liabilities`, label: `12-unit mortgage`, amount: 255000 }, { section: `income`, label: `12-unit cash flow`, amount: 1200, passive: true }], note: `Same seed, now a 12-unit building, and tax on the gain is delayed. He held it two years.`, best: true },
          ],
        },
        {
          prompt: `He sells the 12 units for $495,000, exchanges again, and buys 30 units in Phoenix for $875,000, with $225,000 down.`,
          options: [
            { text: `Trade up to 30 units`, changes: [{ section: `assets`, label: `12 units, Beaverton`, amount: -300000 }, { section: `liabilities`, label: `12-unit mortgage`, amount: -255000 }, { section: `income`, label: `12-unit cash flow`, amount: -1200 }, { section: `assets`, label: `30 units, Phoenix`, amount: 875000 }, { section: `liabilities`, label: `30-unit mortgage`, amount: 650000 }, { section: `income`, label: `30-unit cash flow`, amount: 5000, passive: true }], note: `A little over $5,000 a month. A few years later a Colorado investor offered $1.2 million for it. All from a $5,000 deposit on a house making $40 a month.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `Plant seeds`,
      html:
        `<p>"My overall philosophy is to plant seeds inside my asset column," Robert writes. "I start small and plant seeds. Some grow; some don't."</p>` +
        `<p>Most of the millions in his real estate company started as $5,000 to $10,000 investments that caught a rising market.</p>` +
        `<p>The point, he says, is how a small amount grows into a large one, through understanding statements, investment strategies, the market and the law. People who don't know these must follow the standard advice: play it safe, diversify, only buy "secure" investments. <strong>"The problem with 'secure' investments is that they are often sanitized, that is, made so safe that the gains are less."</strong></p>`,
    },
  ],
  apply: {
    scenario: `Planting seeds.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Robert's chain, in order.`,
        lines: [`Gingerbread house, Portland`, `12 units near Intel`, `30 units in Phoenix`, `An offer of $1.2 million`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did the gingerbread house put in Robert's pocket each month, roughly? (a number in dollars)`,
        answers: [`40`, `$40`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `What did the owner of the gingerbread house say when Robert asked his price?`,
        options: [
          { text: `"Make me an offer."` },
          { text: `"$65,000, firm."`, why: `He'd given up on a firm price.` },
          { text: `"It's not for sale."`, why: `The sign had been up for a year.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's philosophy.`,
        template: `I start [[1]] and plant [[2]]. Some grow; some don't.`,
        blanks: [[`small`], [`seeds`]],
        distractors: [`big`, `trees`],
      },
      {
        kind: `mcq`,
        prompt: `Why could Robert buy the 12-unit building so cheaply?`,
        options: [
          { text: `It was falling down`, why: `The owners just wanted out.` },
          { text: `The owners lived in Germany, didn't know its value and wanted out` },
          { text: `Interest rates were zero`, why: `Not in the story.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Seed-planting, or "secure and sanitized"?`,
        groups: [`Planting seeds`, `Secure and sanitized`],
        items: [
          { text: `Small deposits on undervalued property`, group: 0 },
          { text: `Only ever buying what everyone calls safe`, group: 1 },
          { text: `Trading up as each seed grows`, group: 0 },
          { text: `Gains kept small to avoid any risk`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's warning about "secure" investments.`,
        tiles: [`They`, `are`, `often`, `made`, `so`, `safe`, `that`, `the`, `gains`, `are`, `less.`],
        distractors: [`more.`],
      },
      {
        kind: `findBug`,
        prompt: `Which line misreads the Portland story?`,
        lines: [`The first house was hardly exciting: under $40 a month.`, `Robert waited until he could afford a big building first.`, `Each sale was traded up into something bigger.`],
        bug: 1,
        fix: `Robert started with one small house.`,
        explanation: `The whole point is starting small and planting seeds.`,
      },
      {
        kind: `mcq`,
        prompt: `Where did most of Robert's real estate millions start, he says?`,
        options: [
          { text: `Inheritance`, why: `He started with small investments.` },
          { text: `One huge deal`, why: `Many small seeds.` },
          { text: `$5,000 to $10,000 investments` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each number to the story.`,
        pairs: [
          [`$5,000`, `Down payment on the first house`],
          [`$95,000`, `What the gingerbread house sold for`],
          [`$300,000`, `Price of the 12 units`],
          [`$1.2 million`, `The Colorado offer`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: what's the smallest real asset you could buy in the next six months? Write it, the deposit it would need, and what it might pay each month, even if it's only $40.`,
    starters: [`My smallest possible first asset:...`, `Deposit needed: $...`, `It might pay about $... a month`],
  },
  deepen: {
    title: `Fast growth and a solid base`,
    summary: `Robert used two vehicles: real estate as his foundation (steady cash flow, slow growth), and small-company shares for fast growth. Big profits from shares went back into real estate, "further securing my asset foundation". He's clear these were examples, not recommendations: "If the opportunity is too complex and I do not understand the investment, I don't do it."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: Portland 1989, the gingerbread house ("make me an offer"), $45,000 for a house worth $65,000 with $5,000 down, a college professor tenant, under $40 a month, sold for $95,000 to Californians, about $40,000 gain into a 1031 exchange, 12 units near Intel in Beaverton (owners in Germany, offered $275,000 on $450,000, agreed $300,000, held two years), sold for $495,000, 30 units in Phoenix for $875,000 with $225,000 down, a little over $5,000 a month, a Colorado offer of $1.2 million, "secure investments… sanitized", plant seeds, $5,000–$10,000 beginnings, real estate as foundation and small-cap stocks for growth, "if I do not understand the investment, I don't do it". Statement cash-flow figures for the middle step are our illustration. Retold in our own words.`,
};

export default lesson;

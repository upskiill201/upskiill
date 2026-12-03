import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 9 (Pressure) — the college fund: $7,900 turned into $3,000 a month. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `The College Fund`,
  summary: `A friend with four children was saving $300 a month for college and had $12,000 after years of trying. Twelve years to go, and nowhere near enough. Robert suggested something most parents would never dare. Watch $7,900 do the work.`,
  minutes: 14,
  outcomes: [
    `Follow the college-fund chain step by step`,
    `See earned income converted into passive income`,
    `Explain "it takes money to make money" is a myth`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Four children, one college fund`,
      owner: `Robert's friend`,
      period: `one month`,
      start: [
        { section: `assets`, label: `College fund savings`, amount: 12000 },
      ],
      moves: [
        {
          prompt: `Phoenix property is depressed. A downsized owner must sell a 3-bed house today; he wants $102,000. They offer $79,000, and he agrees to carry back the loan with 10% down. Use $7,900 from the college fund?`,
          options: [
            { text: `Buy it and rent it out`, changes: [{ section: `assets`, label: `College fund savings`, amount: -7900 }, { section: `assets`, label: `Rental house`, amount: 79000 }, { section: `liabilities`, label: `Seller-financed loan`, amount: 71100 }, { section: `income`, label: `Rental cash flow`, amount: 125, passive: true }], note: `After every expense, including the mortgage, about $125 a month. The plan: keep it 12 years and pay the loan down faster with the $125.`, best: true },
            { text: `Keep saving $300 a month`, changes: [], note: `Safe, slow, and at this pace nowhere near four college educations. Robert's friend chose the house.` },
          ],
        },
        {
          prompt: `Three years later, the tenant offers $156,000 for the house. Sell?`,
          options: [
            { text: `Sell, and move the gain into a mini-storage business through a tax-deferred exchange`, changes: [{ section: `assets`, label: `Rental house`, amount: -79000 }, { section: `liabilities`, label: `Seller-financed loan`, amount: -71100 }, { section: `income`, label: `Rental cash flow`, amount: -125 }, { section: `assets`, label: `Mini-storage facility`, amount: 80000 }, { section: `income`, label: `Mini-storage income`, amount: 1000, passive: true }], note: `Nearly $80,000 to work with. Within three months the mini-storage was sending a little under $1,000 a month, straight into the college fund.`, best: true },
          ],
        },
        {
          prompt: `A couple of years later, the mini-storage sells for nearly $330,000. What now?`,
          options: [
            { text: `Roll it into a new project paying over $3,000 a month`, changes: [{ section: `assets`, label: `Mini-storage facility`, amount: -80000 }, { section: `income`, label: `Mini-storage income`, amount: -1000 }, { section: `assets`, label: `New income project`, amount: 330000 }, { section: `income`, label: `New project income`, amount: 3000, passive: true }], note: `Over $3,000 a month into the college fund, from $7,900. The children's education is covered, and the asset can pay for his retirement afterwards.`, best: true },
            { text: `Cash out and spend it`, changes: [{ section: `assets`, label: `Mini-storage facility`, amount: -80000 }, { section: `income`, label: `Mini-storage income`, amount: -1000 }], note: `That would stop the arrow. The book's friend kept it working.` },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `"It takes money to make money"`,
      html:
        `<p>"It only took $7,900 to start and a little financial intelligence," Robert writes.</p>` +
        `<p>The idea that it takes money to make money, he says, is the thinking of financially unsophisticated people: not unintelligent, just untrained in "the science of money making money". Every self-made person started small with an idea.</p>` +
        `<p>He's seen people put a large nest egg into one big deal and lose most of it quickly. "They may have been good workers, but they were not good investors." <strong>Start small. Learn. Practise.</strong></p>`,
    },
  ],
  apply: {
    scenario: `The college fund, under pressure.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The college-fund chain.`,
        lines: [`$7,900 down on a house`, `Sold for $156,000`, `Into a mini-storage`, `Sold for nearly $330,000`, `A project paying over $3,000 a month`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did the friend need to start, in dollars? (a number)`,
        answers: [`7900`, `7,900`, `$7,900`, `$7900`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `How did the friend buy the house without the bank?`,
        options: [
          { text: `The seller carried back the loan with 10% down` },
          { text: `He paid cash`, why: `Only $7,900 down.` },
          { text: `A relative lent it`, why: `The seller financed it.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on the start.`,
        template: `It only took $7,900 to start and a little financial [[1]].`,
        blanks: [[`intelligence`]],
        distractors: [`luck`, `debt`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say about "it takes money to make money"?`,
        options: [
          { text: `It's true`, why: `He calls it unsophisticated thinking.` },
          { text: `It's the thinking of people untrained in money making money` },
          { text: `It's illegal`, why: `It's a mindset.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Earned income, or money working for you?`,
        groups: [`Earned`, `Working for you`],
        items: [
          { text: `The $300 a month he saved from wages`, group: 0 },
          { text: `$125 a month of rent`, group: 1 },
          { text: `Mini-storage income`, group: 1 },
          { text: `His salary`, group: 0 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's advice.`,
        tiles: [`Start`, `small.`, `Learn.`, `Practise.`],
        distractors: [`Wait.`],
      },
      {
        kind: `findBug`,
        prompt: `A parent's college plan. Which line would Robert call "good worker, not good investor"?`,
        lines: [`Start small with one asset and learn.`, `Put the whole nest egg into one big deal I don't understand.`, `Let each asset's income flow into the fund.`],
        bug: 1,
        fix: `Start small and grow it as I learn.`,
        explanation: `Robert has seen people lose a large nest egg fast in one big deal.`,
      },
      {
        kind: `mcq`,
        prompt: `How long did the friend originally plan to keep the house?`,
        options: [
          { text: `One year`, why: `Twelve.` },
          { text: `Forever`, why: `Twelve years, until college.` },
          { text: `Twelve years` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each number to the story.`,
        pairs: [
          [`$102,000`, `The owner's asking price`],
          [`$79,000`, `The price they paid`],
          [`$156,000`, `The tenant's offer`],
          [`Over $3,000 a month`, `Where it ended up`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick a big future cost you're saving for (education, a home, retirement). Write how long saving alone would take, and one small asset that could start feeding it instead.`,
    starters: [`What I'm saving for:...`, `Saving alone would take...`, `An asset that could feed it:...`],
  },
  deepen: {
    title: `Think and grow rich`,
    summary: `Robert points to a famous book title: "Think and Grow Rich". "The title is not Work Hard and Grow Rich." Money is only an idea, he says. If you want more money, change your thinking. He turned $5,000 cash into a million-dollar asset producing $5,000 a month in under six years, but he started learning as a kid.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Final Thoughts: the friend with four children saving $300 a month and $12,000 after years, Phoenix depressed, a downsized owner asking $102,000, $79,000 offer with the owner carrying back the loan at 10% down ($7,900), about $125 a month, the 12-year plan, the tenant's $156,000 offer three years later, 1031 exchange, nearly $80,000 into a mini-storage in Austin paying a little under $1,000 a month, sold for nearly $330,000 into a project paying over $3,000 a month, "it only took $7,900 to start", "it takes money to make money" as unsophisticated thinking, big nest eggs lost in one deal, "start small", Think and Grow Rich, $5,000 into a million-dollar asset in under six years. Retold in our own words.`,
};

export default lesson;

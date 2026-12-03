import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 7 — the management skills: cash flow, systems, people (and personal time). */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Three Things to Manage`,
  summary: `In his entrepreneur classes, Robert tells people to stop obsessing over their product. The skills that decide whether a business survives are three things to manage, and he says they run a family, a charity and a country just as much as a company.`,
  minutes: 12,
  outcomes: [
    `Name the main management skills Robert lists`,
    `Diagnose which one is failing in a situation`,
    `Apply them to your own life`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `What to manage`,
      text: `The main management skills needed for success are management of cash flow, management of systems, and management of people. To start your own business, add management of personal time. The most important specialised skills are sales and marketing.`,
      hotspots: [
        { phrase: `management of cash flow`, note: `Knowing where the money is going, every month. The statement you built in Chapter 2 is cash-flow management for one person.` },
        { phrase: `management of systems`, note: `McDonald's lesson: how the work gets done, repeatably, without depending on one brilliant person.` },
        { phrase: `management of people`, note: `Rich dad said the hardest part of running a company is managing people. It's why he told Robert to learn leadership in the Marines.` },
        { phrase: `management of personal time`, note: `Robert's addition for entrepreneurs. He says these skills matter for an individual, a family, a business, a charity, a city or a nation.` },
        { phrase: `sales and marketing`, note: `"The ability to sell, to communicate to another human being, is the base skill of personal success." Next lesson.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Don't just perfect the product. Manage the cash flow, the systems and the people.`,
    },
  ],
  apply: {
    scenario: `Three things to manage.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Robert's management skills, in his order.`,
        lines: [`Cash flow`, `Systems`, `People`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each problem to the skill that's failing.`,
        pairs: [
          [`Profitable on paper but can't pay suppliers`, `Cash flow`],
          [`Everything stops when the owner is ill`, `Systems`],
          [`Good staff keep quitting`, `People`],
          [`Owner works 90 hours and nothing improves`, `Personal time`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did rich dad say was the hardest part of running a company?`,
        options: [
          { text: `Managing people` },
          { text: `Paying tax`, why: `He said managing people.` },
          { text: `Finding customers`, why: `He said managing people.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on selling.`,
        template: `The ability to [[1]] is the base skill of personal success.`,
        blanks: [[`sell`, `communicate`]],
        distractors: [`save`, `code`],
      },
      {
        kind: `sortGroups`,
        prompt: `Cash flow or systems?`,
        groups: [`Cash flow`, `Systems`],
        items: [
          { text: `Knowing when money comes in and goes out`, group: 0 },
          { text: `A written way to do each task`, group: 1 },
          { text: `Keeping a month's costs in reserve`, group: 0 },
          { text: `Training someone to do your job`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Besides cash flow, systems and people, what does Robert add for entrepreneurs? (two words: management of personal ______)`,
        answers: [`time`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `A café owner's plan. Which line ignores the management skills?`,
        lines: [`I'll check my cash flow every week.`, `I'll keep perfecting the menu and let the rest sort itself out.`, `I'll write down how to open and close so staff can do it.`],
        bug: 1,
        fix: `I'll manage cash flow, systems and people, not just the menu.`,
        explanation: `Robert tells entrepreneurs not to focus on the product, but on management skills.`,
      },
      {
        kind: `mcq`,
        prompt: `Where does Robert say these management skills matter?`,
        options: [
          { text: `Only in big companies`, why: `He said everywhere.` },
          { text: `In an individual life, a family, a business, a charity, a city or a nation` },
          { text: `Only for entrepreneurs`, why: `He said they apply to anything.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's advice to entrepreneurs.`,
        tiles: [`Focus`, `on`, `management,`, `not`, `just`, `the`, `product.`],
        distractors: [`price.`],
      },
      {
        kind: `mcq`,
        prompt: `Which skills does Robert call the most important specialised skills?`,
        options: [
          { text: `Coding and design`, why: `He named sales and marketing.` },
          { text: `Accounting and law`, why: `Those are pillars. He named sales and marketing here.` },
          { text: `Sales and marketing` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: score your own life 1 to 10 on cash flow, systems, people and time. Which is weakest? Write one small fix for it this week.`,
    starters: [`Cash flow /10, Systems /10, People /10, Time /10`, `Weakest:...`, `One fix this week:...`],
  },
  deepen: {
    title: `Self-discipline underneath`,
    summary: `In Chapter 10, Robert says each of these management skills is strengthened by one thing: self-discipline. "If you cannot get control of yourself, do not try to get rich." Cash flow, people and time all start with managing yourself.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6 (main management skills: management of cash flow, systems, people; most important specialized skills: sales and marketing; "the ability to sell… is the base skill of personal success"), Lesson 6 on rich dad saying the hardest part of running a company is managing people, and Getting Started step 5 (cash flow, people, personal time; applying to an individual, family, business, charity, city or nation; self-discipline). Retold in our own words.`,
};

export default lesson;

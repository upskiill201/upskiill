import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 8 — the three kinds of income: earned, portfolio, passive; converting earned into the other two. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Three Kinds of Income`,
  summary: `When Leo's dad said "get a safe job", he was recommending one kind of income. When Mr. Grant said "the rich don't work for money", he meant two others. Leo says turning the first into the other two is the whole key to financial freedom.`,
  minutes: 12,
  outcomes: [
    `Name the three kinds of income`,
    `Sort real income into the right kind`,
    `State the key to financial freedom in Mr. Grant's words`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Earned, portfolio, passive`,
      html:
        `<p>In accounting, Leo writes, there are three kinds of income:</p>` +
        `<p><strong>1. Ordinary earned income</strong>: money you work for. Leo's dad's "go to school, get good grades, find a safe, secure job" was a recommendation to work for earned income.</p>` +
        `<p><strong>2. Portfolio income</strong>: income from paper assets such as stocks and bonds.</p>` +
        `<p><strong>3. Passive income</strong>: in most cases, income from real estate.</p>` +
        `<p>Mr. Grant: <strong>"The key to becoming wealthy is the ability to convert earned income into passive income or portfolio income as quickly as possible."</strong> And: "Taxes are highest on earned income. The least-taxed income is passive income. The government taxes the income you work hard for more than the income your money works hard for."</p>` +
        `<p>His summary: "Ordinary earned income is money you work for, and passive and portfolio income is money working for you."</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `The key to financial freedom: convert earned income into passive and portfolio income, as fast as you can.`,
    },
  ],
  apply: {
    scenario: `Three kinds of income.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The three kinds of income, in Leo's order.`,
        lines: [`Ordinary earned`, `Portfolio`, `Passive`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each income to its kind.`,
        pairs: [
          [`Salary`, `Earned`],
          [`Dividends from shares`, `Portfolio`],
          [`Rent from a property`, `Passive`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Money you work for, or money working for you?`,
        groups: [`You work for it`, `It works for you`],
        items: [
          { text: `Overtime pay`, group: 0 },
          { text: `Interest from bonds`, group: 1 },
          { text: `A bonus`, group: 0 },
          { text: `Rent from a storage unit`, group: 1 },
          { text: `Freelance fees for your time`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Mr. Grant's key.`,
        template: `Convert [[1]] income into passive or [[2]] income as quickly as possible.`,
        blanks: [[`earned`], [`portfolio`]],
        distractors: [`taxed`, `salary`],
      },
      {
        kind: `mcq`,
        prompt: `Which income did Mr. Grant say is taxed most?`,
        options: [
          { text: `Earned income` },
          { text: `Passive income`, why: `He said that's least taxed.` },
          { text: `Portfolio income`, why: `He said earned is highest.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Income from real estate is usually which kind? (one word)`,
        answers: [`passive`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `Leo's dad's "get a safe, secure job" recommended which income?`,
        options: [
          { text: `Passive`, why: `A job is earned income.` },
          { text: `Earned` },
          { text: `Portfolio`, why: `A job is earned income.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which line about the three incomes is wrong?`,
        lines: [`Stock dividends are portfolio income.`, `A bigger salary is the key to freedom.`, `Rental income is usually passive.`],
        bug: 1,
        fix: `Converting earned income into passive and portfolio income is the key.`,
        explanation: `A bigger salary is more earned income: still money you work for, and taxed most.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Mr. Grant's summary.`,
        tiles: [`Passive`, `and`, `portfolio`, `income`, `is`, `money`, `working`, `for`, `you.`],
        distractors: [`against`],
      },
      {
        kind: `mcq`,
        prompt: `What did Mr. Grant say all a real investor does?`,
        options: [
          { text: `Picks lucky stocks`, why: `He said converts income.` },
          { text: `Avoids all risk`, why: `He said converts income.` },
          { text: `Converts earned income into passive and portfolio income` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: split your income into the three kinds. How much is earned, portfolio and passive each month? Write one way to move $50 a month from the first column toward the other two.`,
    starters: [`Earned: $... Portfolio: $... Passive: $...`, `How I'll move $50 a month:...`],
  },
  deepen: {
    title: `Not risky, just common sense`,
    summary: `Mr. Grant used to say: "All a real investor does is convert earned income into passive and portfolio income. If you know what you're doing, investing is not risky. It's just common sense." Leo says that one skill is why he and Maya never need to work again, and still choose to.`,
  },
  notes: `Source: source book, Final Thoughts "The Three Incomes" and "The Key to Financial Freedom": ordinary earned, portfolio and passive income; Leo's dad recommending earned income; passive mostly from real estate, portfolio from paper assets; "the key to becoming wealthy is the ability to convert earned income into passive income or portfolio income as quickly as possible"; taxes highest on earned and least on passive; "all a real investor does is convert earned income into passive and portfolio income… it's just common sense"; "ordinary earned income is money you work for, and passive and portfolio income is money working for you". Retold in our own words.`,
};

export default lesson;

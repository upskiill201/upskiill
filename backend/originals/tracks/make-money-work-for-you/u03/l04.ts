import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 4 — the three losses of a too-expensive house: time, capital, education; and poor dad's statement. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `The Three Losses`,
  summary: `Choose a house that's too expensive instead of starting to invest, and Robert says you lose three things. Only one of them is money. The third is the one that keeps people out of the best deals forever.`,
  minutes: 12,
  outcomes: [
    `Name the three losses of buying too much house too soon`,
    `Explain why lost education costs the most`,
    `Read poor dad's financial statement`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `What a too-expensive house really costs`,
      steps: [
        { title: `Loss 1: time`, body: `Years in which other assets could have been growing. Money put into the asset column early has the longest to grow.` },
        { title: `Loss 2: capital`, body: `Money that could have been invested goes instead on the house's high running costs: maintenance, tax, insurance, bigger bills.` },
        { title: `Loss 3: education`, body: `People count their house, savings and retirement plan as everything they have. With nothing left to invest, they don't invest, so they never get investing experience.` },
        { title: `Why the third hurts most`, body: `Most never become what the investment world calls a "sophisticated investor". And the best deals usually go to sophisticated investors first, who later sell them on to the people playing it safe.` },
      ],
    },
    {
      kind: `compare`,
      title: `Two statements`,
      before: {
        label: `Poor dad`,
        text: `Income and expenses equal: nothing left over to invest. Liabilities bigger than assets. "Worth a thousand words."`,
      },
      after: {
        label: `Rich dad`,
        text: `A life spent investing and keeping liabilities low. The asset column produces more than enough income to cover expenses, and the rest goes back into assets.`,
      },
      notes: [
        `Poor dad's statement is the Rat Race on paper: expenses match income, so there's never anything left to buy assets.`,
      ],
    },
  ],
  apply: {
    scenario: `The three losses.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Robert's three losses, in the order he lists them.`,
        lines: [`Time`, `Capital`, `Education`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each loss to what it means.`,
        pairs: [
          [`Time`, `Years other assets could have grown`],
          [`Capital`, `Money spent on upkeep instead of invested`],
          [`Education`, `Investing experience never gained`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does lost education keep people out of the best deals?`,
        options: [
          { text: `The best deals usually go to sophisticated investors first` },
          { text: `Banks only lend to graduates`, why: `It's about investing experience, not degrees.` },
          { text: `Deals are only advertised in universities`, why: `It's about who's experienced enough to be offered them.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Poor dad's statement.`,
        template: `His expenses [[1]] his income, so there was never enough left to invest.`,
        blanks: [[`matched`, `equalled`, `equaled`]],
        distractors: [`beat`, `doubled`],
      },
      {
        kind: `sortGroups`,
        prompt: `Which loss is this?`,
        groups: [`Capital`, `Education`],
        items: [
          { text: `$600 a month on a bigger house's running costs`, group: 0 },
          { text: `Never having made a single investment`, group: 1 },
          { text: `A roof repair instead of buying shares`, group: 0 },
          { text: `Not knowing how to judge a deal`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `What kind of investor gets offered the best deals first? (one word: a "______ investor")`,
        answers: [`sophisticated`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `Poor dad's liabilities compared to his assets?`,
        options: [
          { text: `Smaller`, why: `It was the other way round.` },
          { text: `About equal`, why: `His liabilities were bigger.` },
          { text: `Larger` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Nia, 25, plans her next five years. Which line causes all three losses?`,
        lines: [`Rent somewhere modest and start investing small amounts.`, `Buy the biggest house the bank will lend me, now.`, `Learn by making small investments and mistakes early.`],
        bug: 1,
        fix: `Buy a home I can comfortably afford, after the asset column has started.`,
        explanation: `Stretching for the biggest house costs time, capital and the experience she'd gain by investing.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reason people never invest.`,
        tiles: [`They`, `have`, `no`, `money`, `to`, `invest,`, `so`, `they`, `don't.`],
        distractors: [`always`],
      },
      {
        kind: `mcq`,
        prompt: `What does rich dad's statement show that poor dad's doesn't?`,
        options: [
          { text: `A bigger salary`, why: `It shows assets producing income.` },
          { text: `An asset column that pays more than the expenses` },
          { text: `No expenses at all`, why: `Everyone has expenses.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: of the three losses (time, capital, education), which one are you paying right now? Write one small step that would stop it this month.`,
    starters: [`The loss I'm paying now is...`, `One small step this month:...`],
  },
  deepen: {
    title: `A vehicle for more debt`,
    summary: `Robert noticed something else: all too often, a house only becomes a way to take out a home-equity loan to pay for growing expenses. The dream couple did exactly that with their credit cards. If a young couple put more into the asset column early, he says, their later years would be easier, because their assets would have grown and could help cover expenses.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: the three losses of an overly expensive house instead of an investment portfolio (time, capital, education), counting house/savings/retirement as the whole asset column, no investment experience, the sophisticated investor and best deals sold first to them, poor dad's statement (income equals expenses, liabilities larger than assets), rich dad's statement, the house as a vehicle for a home-equity loan. Retold in our own words.`,
};

export default lesson;

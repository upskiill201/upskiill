import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 5 (Checkpoint) — the biggest expense most people never see: taxes; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: The Biggest Bill`,
  summary: `Ask people their biggest expense and they'll say rent, or the mortgage. Robert says for most people it's something they never even see leave their account. Then check yourself on the couple, the three bosses, the house and the three losses.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Name the number-one expense for most people`,
    `Explain why a raise can raise your taxes faster than your pay`,
    `Bring together lessons 1 to 4`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The number-one expense`,
      html:
        `<p>"The number-one expense for most people is taxes," Robert writes.</p>` +
        `<p>For most American workers in his day, the biggest tax wasn't even income tax. It was the payroll tax for Social Security and Medicare, about 7.5 percent of pay, and really about 15 percent, because the employer has to match it. That's money the employer can't pay you. And you still pay income tax on the part taken out.</p>` +
        `<p>Rules differ by country, but the pattern is the same: as incomes rise, taxes rise, sometimes faster. The dream couple called it "bracket creep". Every raise they got pushed more of their income into higher tax bands.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `For most people, the biggest bill is taxes, taken before they ever see their pay.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 3 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What does Robert say is the number-one expense for most people?`,
        options: [
          { text: `Rent or mortgage`, why: `He named something bigger.` },
          { text: `Taxes` },
          { text: `Food`, why: `Not the biggest.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The payroll tax.`,
        template: `It looks like about 7.5 percent, but it's really about [[1]] percent, because the employer must [[2]] it.`,
        blanks: [[`15`, `fifteen`], [`match`]],
        distractors: [`30`, `refund`],
      },
      {
        kind: `orderLines`,
        prompt: `The dream couple, in order.`,
        lines: [`Two incomes, a small flat`, `Dream house`, `Cards maxed out`, `Consolidation loan`, `Cards again`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each boss to the payment.`,
        pairs: [
          [`Government`, `Taxes`],
          [`Bank`, `Mortgage and cards`],
          [`Company owners`, `Profit from your work`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Arrows from the house you live in. In or out?`,
        groups: [`Out`, `In`],
        items: [
          { text: `Property tax`, group: 0 },
          { text: `Maintenance`, group: 0 },
          { text: `Rent from a lodger`, group: 1 },
          { text: `Insurance`, group: 0 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `What's the name for rising pay pushing you into higher tax bands? (two words)`,
        answers: [`bracket creep`],
        placeholder: `Two words`,
      },
      {
        kind: `mcq`,
        prompt: `What's Robert's rule before buying a bigger house?`,
        options: [
          { text: `Wait for prices to fall`, why: `He said buy assets first.` },
          { text: `Get the longest loan possible`, why: `That's more debt, not more cash flow.` },
          { text: `First buy assets that generate the cash flow to pay for it` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 3 is wrong?`,
        lines: [`Working harder gives each boss a bigger share.`, `The consolidation loan made the couple's debt disappear.`, `A too-expensive house costs time, capital and education.`],
        bug: 1,
        fix: `The consolidation loan moved the debt into the house.`,
        explanation: `The debt didn't go away; it got longer and tied to the home.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the friend's advice for people in debt.`,
        tiles: [`If`, `you've`, `dug`, `yourself`, `into`, `a`, `hole,`, `stop`, `digging.`],
        distractors: [`faster`],
      },
      {
        kind: `mcq`,
        prompt: `Which of the three losses keeps people from becoming sophisticated investors?`,
        options: [
          { text: `Loss of education` },
          { text: `Loss of time`, why: `That's about growth, not experience.` },
          { text: `Loss of capital`, why: `That's about money spent on upkeep.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Working for the bosses, or for yourself?`,
        groups: [`For a boss`, `For yourself`],
        items: [
          { text: `Overtime that pushes you into a higher tax band`, group: 0 },
          { text: `A rental property that pays you`, group: 1 },
          { text: `A bigger mortgage`, group: 0 },
          { text: `Dividend shares you own`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A couple's raise moves them into a higher tax band, and they take a bigger mortgage the same year. Which two bosses just got a raise too?`,
        options: [
          { text: `The government and the bank` },
          { text: `Their landlord and their employer`, why: `They own now, and the employer pays them more, not less.` },
          { text: `Nobody: the raise was theirs`, why: `Follow where it went.` },
        ],
        answer: 0,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: find your last payslip. Write your gross pay and your take-home pay. The gap is the boss you pay first.`,
    starters: [`Gross pay: $...`, `Take-home pay: $...`, `The gap: $...`],
  },
  deepen: {
    title: `Taxes, part two`,
    summary: `Rich dad was sure he earned more than Robert's father yet paid less tax. How? Chapter 5 is the tax game: where taxes came from, who they were meant for, and the order rich dad used to earn, spend and pay tax.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: "the number-one expense for most people is taxes", Social Security and Medicare payroll tax roughly 7.5% that is really 15% with the employer match, income tax on the withheld amount, bracket creep in the young couple's story; plus review of lessons 1–4. The note that rules differ by country is our framing for a global audience. Retold in our own words.`,
};

export default lesson;

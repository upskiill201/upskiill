import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 7 — wealth measured in days (Buckminster Fuller): the Freedom Days number. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Your Wealth in Days`,
  summary: `How do you know when you're wealthy? Not by net worth, Robert says. He borrowed a definition from an inventor that turns wealth into a number of days: if you stopped working today, how long could you survive?`,
  minutes: 13,
  outcomes: [
    `State Buckminster Fuller's definition of wealth`,
    `Calculate how many days someone's assets cover`,
    `Explain the difference between being wealthy and being rich`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `A better measure`,
      html:
        `<p>Robert borrowed his definition of wealth from R. Buckminster Fuller, the inventor of the geodesic dome:</p>` +
        `<p><strong>Wealth is a person's ability to survive so many days forward. If I stopped working today, how long could I survive?</strong></p>` +
        `<p>Net worth is often full of expensive junk and opinions about what things are worth. Wealth measures something you can actually count: <strong>how much the cash flow from your assets covers your expenses.</strong></p>` +
        `<p>His example: assets bring in $1,000 a month; expenses are $2,000. In a 30-day month, that covers half: about 15 days. When assets bring in $2,000, he's wealthy, even though he's not yet rich.</p>`,
    },
    {
      kind: `statement`,
      title: `Counting the days`,
      owner: `Robert's example`,
      period: `one month (30 days)`,
      start: [
        { section: `income`, label: `Cash flow from assets`, amount: 1000, passive: true },
        { section: `expenses`, label: `Monthly expenses`, amount: 2000 },
      ],
      moves: [
        {
          prompt: `Assets pay $1,000. Expenses are $2,000. If Robert stopped working today, how many days of each month are covered?`,
          options: [
            { text: `About 15 days`, changes: [], note: `Right: $1,000 covers half of $2,000, so half a 30-day month. That's Fuller's measure of his wealth today.`, best: true },
            { text: `30 days`, changes: [], note: `Not yet: $1,000 only covers half the $2,000. About 15 days.` },
          ],
        },
        {
          prompt: `He adds assets until they pay $2,000 a month. What is he now, by Robert's definition?`,
          options: [
            { text: `Rich`, changes: [{ section: `income`, label: `Cash flow from assets`, amount: 1000, passive: true }], note: `Not rich yet: wealthy. His assets cover every expense, so he no longer depends on his wages.` },
            { text: `Wealthy`, changes: [{ section: `income`, label: `Cash flow from assets`, amount: 1000, passive: true }], note: `Exactly. Every day is covered. If he quit his job today, his assets would pay his monthly bills.`, best: true },
          ],
        },
        {
          prompt: `Next goal: get richer. What does Robert do with any extra cash flow from his assets?`,
          options: [
            { text: `Raise his expenses to match`, changes: [], note: `Then he'd be back at the edge. If he wants to spend more, he first has to increase cash flow to stay wealthy.` },
            { text: `Reinvest it into the asset column`, changes: [{ section: `assets`, label: `Reinvested cash flow`, amount: 500 }], note: `The more goes in, the more the column grows, and the more it pays. As long as expenses stay below asset income, he grows richer.`, best: true },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Wealth in days.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Fuller's question.`,
        template: `If I stopped [[1]] today, how long could I [[2]]?`,
        blanks: [[`working`], [`survive`]],
        distractors: [`spending`, `retire`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Assets pay $600 a month. Expenses are $1,800. How many days of a 30-day month are covered? (a number)`,
        answers: [`10`, `ten`],
        placeholder: `Days`,
      },
      {
        kind: `mcq`,
        prompt: `Why didn't Robert trust net worth as a measure?`,
        options: [
          { text: `It's full of expensive junk and opinions of what things are worth` },
          { text: `It's too hard to calculate`, why: `His objection was what it counts.` },
          { text: `Banks don't use it`, why: `They do. That's part of the problem.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Counts toward Fuller's wealth, or not?`,
        groups: [`Counts`, `Doesn't count`],
        items: [
          { text: `Monthly rent from a property`, group: 0 },
          { text: `A designer watch`, group: 1 },
          { text: `Dividends`, group: 0 },
          { text: `Your salary`, group: 1 },
          { text: `Golf clubs in the garage`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Assets pay $2,000 a month and expenses are $2,000. Robert calls this:`,
        options: [
          { text: `Rich`, why: `He said wealthy, but not yet rich.` },
          { text: `Wealthy` },
          { text: `Broke`, why: `Every expense is covered.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's path, in order.`,
        lines: [`Assets cover part of expenses`, `Assets cover all expenses: wealthy`, `Reinvest the extra`, `Asset income keeps growing: rich`],
      },
      {
        kind: `findBug`,
        prompt: `Zara's assets just started covering all her bills. Which next step undoes it?`,
        lines: [`Reinvest the extra cash flow.`, `Move to a pricier flat right away.`, `Only raise spending after asset income rises.`],
        bug: 1,
        fix: `First raise asset income, then spend more.`,
        explanation: `Robert: if I want to increase my expenses, I first must increase my cash flow to stay wealthy.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's definition.`,
        tiles: [`Wealth`, `is`, `cash`, `flow`, `from`, `assets`, `compared`, `with`, `expenses.`],
        distractors: [`salary`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Assets pay $3,000. Expenses are $2,000. Days covered in a 30-day month? (a number)`,
        answers: [`45`],
        placeholder: `Days`,
      },
      {
        kind: `mcq`,
        prompt: `Who invented the geodesic dome and gave Robert his definition of wealth?`,
        options: [
          { text: `Ray Kroc`, why: `He's the McDonald's founder in Chapter 4.` },
          { text: `Buckminster Fuller` },
          { text: `Charles Schwab`, why: `He was one of the 1923 titans.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: calculate your Freedom Days. Divide your money-working-for-you number by your monthly expenses, and multiply by 30. Write the answer, even if it's 0. This is the number we'll track until the end of the course.`,
    starters: [`Money working for me: $... a month`, `Monthly expenses: $...`, `My Freedom Days: ...`],
  },
  deepen: {
    title: `Two kinds of growth`,
    summary: `Robert's next goal after being wealthy was simple: reinvest the extra cash flow from his assets back into the asset column. The more money goes in, the more it grows, and the more it pays, as long as expenses stay below asset income. "Just remember this simple observation: the rich buy assets."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: R. Buckminster Fuller and the geodesic dome, wealth as days you could survive if you stopped working, net worth full of expensive junk and opinions, wealth as cash flow from assets compared with expenses, the $1,000 vs $2,000 example (half a month), wealthy but not yet rich, increase cash flow before increasing expenses, reinvesting into the asset column. Freedom Days is our name for Fuller's measure. Retold in our own words.`,
};

export default lesson;

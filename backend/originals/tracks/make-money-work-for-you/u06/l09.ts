import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 9 (Pressure) — the layoff: one option vs many. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `The Layoff`,
  summary: `Friday afternoon. Your company is "restructuring" and your job is gone. You have three months of savings, a skill, and a choice: the one obvious option, or the options financial intelligence can find. This is Robert's high-school friend's moment, with a different ending.`,
  minutes: 13,
  outcomes: [
    `Generate options under pressure instead of one`,
    `Use "How can I afford it?" when money stops`,
    `Turn a lemon into an asset`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Friday afternoon`,
      owner: `Dev, 41, warehouse planner`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3800 },
        { section: `expenses`, label: `Rent`, amount: 1300 },
        { section: `expenses`, label: `Living costs`, amount: 1700 },
        { section: `expenses`, label: `Car payment`, amount: 350 },
        { section: `assets`, label: `Savings`, amount: 10000 },
        { section: `liabilities`, label: `Car loan`, amount: 8000 },
      ],
      moves: [
        {
          prompt: `The job is gone. What's Dev's first move?`,
          options: [
            { text: `Panic, and take the first job offered at any pay`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -1300 }], note: `Like Robert's school friend: one option, work hard. A lower salary, same expenses, and the same trap.` },
            { text: `Breathe, write his statement, and list every option`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -3800 }], note: `Scary: the salary is gone. But he's thinking, not reacting. "Financial intelligence is simply having more options."`, best: true },
          ],
        },
        {
          prompt: `His list includes: sell the car and use the bus; consult part-time for two former suppliers; rent his spare room. Which does he do?`,
          options: [
            { text: `All three`, changes: [{ section: `expenses`, label: `Car payment`, amount: -350 }, { section: `liabilities`, label: `Car loan`, amount: -8000 }, { section: `income`, label: `Part-time consulting`, amount: 2600 }, { section: `income`, label: `Spare room rent`, amount: 600, passive: true }], note: `Three options at once. A liability gone, income from his skill, and the first income that doesn't need his hours.`, best: true },
            { text: `Just the consulting`, changes: [{ section: `income`, label: `Part-time consulting`, amount: 2600 }], note: `Better than nothing, but still one option. The car keeps draining him and nothing works without him.` },
          ],
        },
        {
          prompt: `Six months later a full-time job is offered again. Dev's cash flow is positive. What now?`,
          options: [
            { text: `Take the job, keep the room rented, and send the extra into assets`, changes: [{ section: `income`, label: `Part-time consulting`, amount: -2600 }, { section: `income`, label: `Salary (after tax)`, amount: 3800 }, { section: `assets`, label: `Monthly into assets`, amount: 1500 }], note: `The lemon became a lesson. He's back at work, but now with income from an asset, no car loan, and a plan.`, best: true },
            { text: `Take the job and go back to how things were`, changes: [{ section: `income`, label: `Part-time consulting`, amount: -2600 }, { section: `income`, label: `Salary (after tax)`, amount: 3800 }, { section: `income`, label: `Spare room rent`, amount: -600 }], note: `Back to one income and no options: exactly where he was the Friday it all went wrong.` },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `When money stops, write five options before you choose one. The first idea is usually fear's.`,
    },
  ],
  apply: {
    scenario: `The layoff, under pressure.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What made Dev's path different from Robert's school friend's?`,
        options: [
          { text: `Dev found more than one option` },
          { text: `Dev was luckier`, why: `Luck is created. He created options.` },
          { text: `Dev had more savings`, why: `It was the options, not the savings.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `One option, or many options?`,
        groups: [`One option`, `Many options`],
        items: [
          { text: `"Any job, any pay, today."`, group: 0 },
          { text: `"Sell, rent and consult at once."`, group: 1 },
          { text: `"I'll wait for the old job to come back."`, group: 0 },
          { text: `"Which of my skills can earn on its own?"`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many dollars a month did the spare room bring in? (a number)`,
        answers: [`600`, `$600`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's line.`,
        template: `It's not so much what happens, but how many financial [[1]] you can think of.`,
        blanks: [[`solutions`, `options`]],
        distractors: [`problems`, `excuses`],
      },
      {
        kind: `mcq`,
        prompt: `Why did selling the car count twice?`,
        options: [
          { text: `It made him look humble`, why: `It's about arrows.` },
          { text: `It's a new asset`, why: `It removed a liability.` },
          { text: `It removed a liability and a monthly payment at once` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Dev's plan once he's back at work. Which line throws away the lesson?`,
        lines: [`Keep renting the spare room.`, `Buy a new car on finance to celebrate.`, `Send part of the salary into assets.`],
        bug: 1,
        fix: `Let an asset pay for any new car later.`,
        explanation: `A new car payment puts back the liability he worked so hard to remove.`,
      },
      {
        kind: `orderLines`,
        prompt: `Handling a layoff, rich dad's way.`,
        lines: [`Breathe, don't react`, `Write your statement`, `List every option`, `Act on several`, `Keep the new income when work returns`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question for when money stops.`,
        tiles: [`What`, `else`, `can`, `I`, `do?`],
        distractors: [`only`],
      },
      {
        kind: `mcq`,
        prompt: `What did Robert's school friend do when the plantation closed?`,
        options: [
          { text: `Started a business`, why: `He saw one option: work hard.` },
          { text: `Took the old option, work hard, and now works three jobs` },
          { text: `Retired`, why: `He works three jobs.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each move to its lesson.`,
        pairs: [
          [`Listing options before acting`, `More options`],
          [`Renting the spare room`, `Money working for you`],
          [`Selling the car`, `Kill a liability`],
          [`Keeping the room after the new job`, `Turn a lemon into an asset`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own layoff plan now, while you don't need it. If your income stopped next month, list five options, including one asset that could start paying you.`,
    starters: [`If my income stopped next month:...`, `Options: 1... 2... 3... 4... 5...`],
  },
  deepen: {
    title: `Lemons`,
    summary: `Robert says everyone is handed lemons sometimes. At each market change, some people are on their knees begging for their jobs, and others take the lemons and turn them into millions. "That's financial intelligence." He'd rather welcome change than cling to the past.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: financial intelligence as more options, the high-school friend with three jobs after the plantation closed, "it is not so much what happens, but how many different financial solutions you can think of to turn a lemon into millions", lemons and market changes. Dev's layoff is our pressure scenario. Retold in our own words.`,
};

export default lesson;

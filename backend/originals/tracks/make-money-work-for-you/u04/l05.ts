import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 5 (Checkpoint) — every dollar is an employee; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Your Dollar Employees`,
  summary: `Robert has a way of seeing money that changes how it feels to spend it: every dollar in the asset column is an employee who works 24 hours a day and never asks for a holiday. Then check yourself on Kroc, professions, net worth and real assets.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Explain Robert's "dollar employee" idea`,
    `State the rule for money in the asset column`,
    `Bring together lessons 1 to 4`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Hire your dollars`,
      html:
        `<p>"When I say mind your own business," Robert writes, "I mean to build and keep your asset column strong. <strong>Once a dollar goes into it, never let it come out.</strong>"</p>` +
        `<p>Think of it this way: once a dollar goes into your asset column, it becomes your employee. "The best thing about money is that it works 24 hours a day and can work for generations."</p>` +
        `<p>So keep your day job, be a great, hardworking employee, but keep building that asset column. Each dollar you send there is one more worker on your team.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `A dollar in the asset column is an employee. It works 24 hours a day, and can work for generations. Don't fire it to pay for a treat.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 4 so far.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's rule for the asset column.`,
        template: `Once a dollar goes into it, never let it come [[1]].`,
        blanks: [[`out`]],
        distractors: [`back`, `in`],
      },
      {
        kind: `mcq`,
        prompt: `How many hours a day does Robert say money can work?`,
        options: [
          { text: `8`, why: `That's you, not your money.` },
          { text: `24` },
          { text: `It depends on the market`, why: `He said 24 hours a day.` },
        ],
        answer: 1,
      },
      {
        kind: `mcq`,
        prompt: `"What business am I in?" What did Ray Kroc say?`,
        options: [
          { text: `"Hamburgers."`, why: `That's what the students said.` },
          { text: `"Franchising."`, why: `Close, but he said real estate.` },
          { text: `"Real estate."` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Profession or business?`,
        groups: [`Profession`, `Business`],
        items: [
          { text: `Teaching at a school`, group: 0 },
          { text: `A rental flat`, group: 1 },
          { text: `Royalties from an app`, group: 1 },
          { text: `Working at a bank`, group: 0 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `A new car loses nearly what percent of its value when you drive it off the lot? (a number)`,
        answers: [`25`, `25%`, `twenty-five`],
        placeholder: `A number`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each line to its lesson.`,
        pairs: [
          [`"Do you own the bank?"`, `Profession vs business`],
          [`The $400 golf driver`, `Net worth is worth less`],
          [`"If I have to work there..."`, `It's a job, not a business`],
          [`The car washes`, `The real business is the land`],
        ],
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 4 is wrong?`,
        lines: [`Keep your day job and build the asset column.`, `Designer suits count as real assets.`, `Royalties from a song are a real asset.`],
        bug: 1,
        fix: `Designer suits are personal effects.`,
        explanation: `They pay nothing and resell for a fraction.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`Each`, `dollar`, `in`, `my`, `asset`, `column`, `is`, `an`, `employee.`],
        distractors: [`expense.`],
      },
      {
        kind: `mcq`,
        prompt: `You need $300 for a weekend away. Your only spare money is in a dividend fund. What would Robert say?`,
        options: [
          { text: `Don't fire your dollar employees for a treat` },
          { text: `Sell it: you deserve a break`, why: `Robert's rule is never to let it come out.` },
          { text: `Borrow against it`, why: `That adds a liability.` },
        ],
        answer: 0,
        explanation: `Find another way to pay for the weekend, or wait until the asset's income can pay for it.`,
      },
      {
        kind: `sortGroups`,
        prompt: `Real asset or not?`,
        groups: [`Real asset`, `Not`],
        items: [
          { text: `A storage business run by a manager`, group: 0 },
          { text: `A shop you must run yourself`, group: 1 },
          { text: `Bonds`, group: 0 },
          { text: `Electronics`, group: 1 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Minding your own business, in order.`,
        lines: [`Keep your day job`, `Keep expenses low`, `Buy real assets`, `Never let a dollar come out`],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Robert's loan was rejected because he had too much rental income. What does that show?`,
        options: [
          { text: `Rental income is bad`, why: `It was his asset column working.` },
          { text: `Standard forms are built for salaried employees, not for people minding their own business` },
          { text: `He should have listed more golf clubs`, why: `The clubs were never questioned.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: how many "dollar employees" do you have working for you right now? Write the number of dollars in real assets, and what they earn each month.`,
    starters: [`Dollars in real assets: $...`, `What they earn each month: $...`],
  },
  deepen: {
    title: `Generations`,
    summary: `"It can work for generations." That's why old-money families treat the asset column as sacred. Rich dad's empire went to Mike, and Mike is grooming his own son. The dollars kept working long after the person who first put them there.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3: "mind your own business… build and keep your asset column strong; once a dollar goes into it, never let it come out", the dollar as an employee, money works 24 hours a day and can work for generations, keep your day job; plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

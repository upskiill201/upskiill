import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 10 (Unit Challenge) — time and show money, tested in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Weekend Shift`,
  summary: `A weekend shift, a designer jacket, and a chance to see Dad. Can Maya spend for time and for herself, not for an audience?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 4 in one month of choices`,
    `Spend for time and for yourself`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's month of time`,
      owner: `Maya, age 28`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4400 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1700 },
        { section: `expenses`, label: `Saving`, amount: 600 },
        { section: `assets`, label: `Emergency cash`, amount: 8600 },
        { section: `assets`, label: `Index fund`, amount: 10539 },
      ],
      moves: [
        {
          prompt: `A designer jacket, $900. Sam says, "You'll look like you've made it."`,
          options: [
            { text: `Buy it for the look`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -900 }], note: `About eight free days, spent on an audience that won't really notice.` },
            { text: `Skip it; buy the $120 boots I'll wear every day`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -120 }], note: `Quiet money: for you, used daily.`, best: true },
          ],
        },
        {
          prompt: `Dad's 60th is in two weeks. Flights are $340. Same weekend as an extra paid shift ($400).`,
          options: [
            { text: `Take the shift for the money`, changes: [{ section: `income`, label: `Extra shift`, amount: 400 }], note: `$400 more. One of Dad's birthdays fewer.` },
            { text: `Fly to Dad's 60th`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -340 }], note: `What older people say matters most: time with the people you love.`, best: true },
          ],
        },
        {
          prompt: `Maya's manager asks for weekend shifts every month from now on.`,
          options: [
            { text: `Say yes: I can't risk it`, changes: [], note: `Without savings, you trade control for security.` },
            { text: `Say "two a month, not four"`, changes: [], note: `With over two months of costs saved, Maya can afford to set a limit. That's money buying control.`, best: true },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: a month of time.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why can Maya now say "two a month, not four"?`,
        options: [
          { text: `Her manager likes her`, why: `It's about her options.` },
          { text: `Her savings give her room to say no` },
          { text: `It's the law`, why: `No.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `At about $112 a day, how many free days is a $900 jacket? (a whole number)`,
        answers: [`8`, `eight`],
        placeholder: `Days`,
      },
      {
        kind: `sortGroups`,
        prompt: `Which lesson does each choice use?`,
        groups: [`Time and control`, `The car nobody admires`],
        items: [
          { text: `Flying to Dad's 60th`, group: 0 },
          { text: `Skipping the jacket bought "to look like I've made it"`, group: 1 },
          { text: `Limiting weekend shifts`, group: 0 },
          { text: `Remembering nobody notices your jacket as much as you do`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Chapter 4 in a line.`,
        template: `Buy [[1]], not things. Spend for yourself, not for an [[2]].`,
        blanks: [[`time`], [`audience`]],
        distractors: [`stuff`, `investor`],
      },
      {
        kind: `mcq`,
        prompt: `What would Victor say about the designer jacket?`,
        options: [
          { text: `"People will see the jacket and picture themselves in it."` },
          { text: `"Buy two."`, why: `Not after the valet stand.` },
          { text: `"It'll earn you respect."`, why: `He learned it doesn't.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Maya's month review. Which line goes against the chapter?`,
        lines: [`Seeing Dad was worth every dollar.`, `The boots were quiet money.`, `I should have taken the shift; money is always worth more than time.`],
        bug: 2,
        fix: `Time with Dad mattered more than $400.`,
        explanation: `Money's highest dividend is time. She spent it well.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each idea to its picture.`,
        pairs: [
          [`Money's highest dividend`, `"I can do whatever I want today"`],
          [`The paradox`, `Victor at the valet stand`],
          [`What matters in the end`, `Nora's Sunday lunches`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Theo's two jobs pay about the same per hour of his life. Which matters most in choosing?`,
        options: [
          { text: `Only the salary`, why: `Per hour of life they're equal.` },
          { text: `Which car he can buy`, why: `The paradox says that won't win respect.` },
          { text: `Which gives him more control over his time` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order the free-days price tag steps.`,
        lines: [`Find your daily cost of living`, `Divide the price by it`, `Ask if it's worth those days`, `Keep the ones that pass`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the test for any purchase.`,
        tiles: [`Who`, `is`, `this`, `really`, `for?`],
        distractors: [`what`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Working Saturdays by choice`, group: 0 },
          { text: `Missing six years of school plays for a bonus`, group: 1 },
          { text: `Train trips to see a friend`, group: 0 },
          { text: `Pool parties for people who never call`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 4?`,
        options: [
          { text: `Use money to buy control of your time, and stop paying for an audience` },
          { text: `Never spend money`, why: `Nora spent on what mattered.` },
          { text: `Earn as much as you can at any cost`, why: `That's Victor's mistake.` },
        ],
        answer: 0,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write how many months of costs you have saved right now. Then write one "no" those savings already let you say, or will once they grow.`,
    starters: [`I have ... months saved`, `That lets me say no to...`],
  },
  deepen: {
    title: `Next: the wealth you can't see`,
    summary: `Sam's feed is full of people who look rich. Nora looked poor. Chapter 5 explains why the richest people you know might be the ones you'd never guess.`,
  },
  notes: `Unit Challenge for Chapter 4 (whole unit).`,
};

export default lesson;

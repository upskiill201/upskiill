import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 10 (Unit Challenge) — room for error and a changing you, tested in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Margin Month`,
  summary: `An injury, a house that's "too good to miss" and a course she no longer wants. Can Maya's margin and her bendable plan hold?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 7 in one month of choices`,
    `Keep room for error and room to change`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's margin month`,
      owner: `Maya, age 29`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4800 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1830 },
        { section: `expenses`, label: `Saving`, amount: 1470 },
        { section: `assets`, label: `Emergency cash`, amount: 14000 },
        { section: `assets`, label: `Index fund`, amount: 16000 },
      ],
      moves: [
        {
          prompt: `Maya hurts her back lifting a patient. Six weeks off at 60% pay.`,
          options: [
            { text: `Cover the gap from cash`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -1920 }, { section: `expenses`, label: `Saving`, amount: -1470 }, { section: `assets`, label: `Emergency cash`, amount: -450 }], note: `Oxygen in the tank. Saving pauses, cash dips, nothing breaks.`, best: true },
            { text: `Sell some of the fund`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -1920 }, { section: `expenses`, label: `Saving`, amount: -1470 }, { section: `assets`, label: `Index fund`, amount: -450 }], note: `Works, but that's what the cash is for. Let long-term money stay long-term.` },
          ],
        },
        {
          prompt: `A house comes up: "too good to miss". The mortgage would only work on full pay plus weekend shifts.`,
          options: [
            { text: `Buy it, stretching to the limit`, changes: [{ section: `liabilities`, label: `Mortgage`, amount: 380000 }, { section: `assets`, label: `House`, amount: 400000 }, { section: `assets`, label: `Emergency cash`, amount: -13550 }], note: `No margin and no cash left, right after an injury showed how fragile pay can be.` },
            { text: `Pass: it only works if nothing goes wrong`, changes: [], note: `A plan that needs everything to go right is a hope.`, best: true },
          ],
        },
        {
          prompt: `She's still paying $90 a month for an online law course she started at 24. She's no longer interested.`,
          options: [
            { text: `Keep it: I've paid so much already`, changes: [], note: `Sunk cost thinking. The past payments are gone either way.` },
            { text: `Cancel it`, changes: [{ section: `expenses`, label: `Living costs`, amount: -90 }], note: `Past Maya wanted it. Present Maya doesn't. That's allowed.`, best: true },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: the margin month.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why could Maya get through six weeks at 60% pay without stress?`,
        options: [
          { text: `Her manager covered it`, why: `Her own cash did.` },
          { text: `She had months of cash: oxygen in the tank` },
          { text: `She sold her fund`, why: `She didn't need to.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Which lesson does each choice use?`,
        groups: [`Room for error`, `You'll change`],
        items: [
          { text: `Covering the injury from cash`, group: 0 },
          { text: `Cancelling the old law course`, group: 1 },
          { text: `Passing on the stretched mortgage`, group: 0 },
          { text: `Not locking into a house for a life she isn't sure she wants`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Chapter 7 in a line.`,
        template: `Leave room to be [[1]], and room to [[2]].`,
        blanks: [[`wrong`], [`change`]],
        distractors: [`rich`, `spend`],
      },
      {
        kind: `mcq`,
        prompt: `What was wrong with the "too good to miss" house?`,
        options: [
          { text: `Houses are always bad`, why: `Not the lesson.` },
          { text: `It was too cheap`, why: `No.` },
          { text: `It only worked if nothing went wrong: no margin` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much a month was Maya still paying for the law course, in dollars?`,
        answers: [`90`, `$90`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's review. Which line breaks the chapter's ideas?`,
        lines: [`My cash got me through the injury.`, `I passed on a stretched mortgage.`, `I'll keep paying for the course so it isn't wasted.`],
        bug: 2,
        fix: `I cancelled the course; the past payments are sunk.`,
        explanation: `That's sunk cost thinking.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to its picture.`,
        pairs: [
          [`Margin of safety`, `The 10-ton bridge built for 30`],
          [`The end-of-history illusion`, `Nora's five-year letters`],
          [`Ruin`, `Victor's one loss`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What return should Maya assume in her long-term plans, Nora-style?`,
        options: [
          { text: `Lower than history, so she's pleasantly surprised` },
          { text: `The best year ever`, why: `No margin.` },
          { text: `Exactly the historical average`, why: `Nora planned a bit lower.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's margin month.`,
        lines: [`She hurts her back`, `Cash covers the gap`, `A stretched house comes up`, `She passes`, `She cancels the old course`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the rule about ruin.`,
        tiles: [`Never`, `risk`, `ruin`],
        distractors: [`cash`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `A plan that works across a range`, group: 0 },
          { text: `A plan that needs everything to go right`, group: 1 },
          { text: `Rereading old goals and changing them`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 7?`,
        options: [
          { text: `Predict carefully and commit fully`, why: `The opposite.` },
          { text: `Leave margin everywhere, and make plans a changed you can live with` },
          { text: `Never plan`, why: `Plan, with margin.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: update your Room to Breathe number and your bendable plan. What one change this month gave you more margin?`,
    starters: [`Room to Breathe: ... months`, `This month's margin move:...`],
  },
  deepen: {
    title: `Next: the price of admission`,
    summary: `Maya's fund will drop again. And again. Chapter 8 shows why that's not a punishment, but a fee, and the one fee worth paying gladly.`,
  },
  notes: `Unit Challenge for Chapter 7 (whole unit).`,
};

export default lesson;

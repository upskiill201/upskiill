import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 10 (Unit Challenge) — enough and survival, tested in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Bigger Flat`,
  summary: `A better flat, Sam's gym deal and a scary headline, all in one month. Can Maya hold her enough and stay unbreakable?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 2 in one month of choices`,
    `Hold your enough under pressure`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's month of temptations`,
      owner: `Maya, age 28`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4400 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1700 },
        { section: `assets`, label: `Emergency cash`, amount: 8000 },
        { section: `assets`, label: `Index fund`, amount: 11040 },
      ],
      moves: [
        {
          prompt: `A gorgeous flat comes up, like Sam's: $2,300 a month instead of $1,500.`,
          options: [
            { text: `Take it: I've earned it`, changes: [{ section: `expenses`, label: `Rent`, amount: 800 }], note: `The goalpost just moved $800 a month. Most of your saving is gone.` },
            { text: `Stay: my flat is enough`, changes: [], note: `Your enough held. That $800 a month stays free.`, best: true },
          ],
        },
        {
          prompt: `Sam's cousin's gym: "Put in $8,000 from your emergency cash, you'll double it."`,
          options: [
            { text: `Use the emergency cash`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -8000 }, { section: `assets`, label: `Gym stake`, amount: 8000 }], note: `You've risked what you need for what you don't. One bad year and you're breakable.` },
            { text: `Say no, or put in $300 you can lose`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -300 }, { section: `assets`, label: `Gym stake`, amount: 300 }], note: `Supportive, and still unbreakable.`, best: true },
          ],
        },
        {
          prompt: `Headline: "Recession fears grow." What happens to this month's saving?`,
          options: [
            { text: `Keep saving as planned`, changes: [{ section: `assets`, label: `Emergency cash`, amount: 300 }, { section: `assets`, label: `Index fund`, amount: 300 }, { section: `expenses`, label: `Saving`, amount: 600 }], note: `Hopeful about the long run, careful in the short run. Plan followed.`, best: true },
            { text: `Stop investing until things feel safe`, changes: [], note: `Things never feel safe. Fear just cost you a month.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: a month of temptations.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why is the $2,300 flat a goalpost problem?`,
        options: [
          { text: `It was triggered by comparing with Sam, not by Maya's needs` },
          { text: `Nice flats are always bad`, why: `Not the point.` },
          { text: `It's illegal to move`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much more per month is the new flat, in dollars?`,
        answers: [`800`, `$800`],
        placeholder: `Dollars`,
      },
      {
        kind: `sortGroups`,
        prompt: `Sort Maya's best choices this month.`,
        groups: [`Enough`, `Survival`],
        items: [
          { text: `Staying in her current flat`, group: 0 },
          { text: `Keeping her emergency cash`, group: 1 },
          { text: `Not chasing Sam's lifestyle`, group: 0 },
          { text: `Investing only money she won't need`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The chapter in one sentence.`,
        template: `Know your [[1]], and never get knocked [[2]].`,
        blanks: [[`enough`], [`out`]],
        distractors: [`salary`, `down`],
      },
      {
        kind: `mcq`,
        prompt: `Which gym choice keeps Maya unbreakable?`,
        options: [
          { text: `Using all her emergency cash`, why: `That's what she needs.` },
          { text: `Borrowing to invest more`, why: `Worse still.` },
          { text: `Saying no, or a small amount she can lose` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Maya's notes. Which line is getting-skill thinking where keeping-skill thinking belongs?`,
        lines: [`I have a cushion; I'm fine.`, `Go big or go home: I'll put everything in the gym.`, `I'll keep investing monthly.`],
        bug: 1,
        fix: `I'll keep what I need safe and risk only a little.`,
        explanation: `Boldness gets money. Caution keeps it.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each temptation to the lesson it tests.`,
        pairs: [
          [`The bigger flat`, `The moving goalpost`],
          [`The gym deal`, `Never risk what you need`],
          [`The recession headline`, `Hopeful and careful`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did Victor have at 44 that he didn't know?`,
        options: [
          { text: `Enough` },
          { text: `A bad accountant`, why: `Not the lesson.` },
          { text: `A secret debt`, why: `He knew about his debt.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's "if this breaks" planning.`,
        lines: [`Write the plan`, `List what could break it`, `Write the response now`, `Check it once a year`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's goal.`,
        tiles: [`To`, `be`, `unbreakable`],
        distractors: [`the best`, `rich`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `"I had enough, so I stopped chasing."`, group: 0 },
          { text: `"My friends have planes, so I need one."`, group: 1 },
          { text: `"I kept a year of costs in the bank."`, group: 0 },
          { text: `"I borrowed against everything."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 2?`,
        options: [
          { text: `Always aim higher`, why: `That's the moving goalpost.` },
          { text: `Know your enough, and stay unbreakable so time can work` },
          { text: `Avoid all risk`, why: `Nora invested for decades; she just avoided ruin.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your enough, your "never worth it" list and your top "if this breaks" response on one card. Keep it where you'll see it.`,
    starters: [`My enough:...`, `Never worth it:...`, `If it breaks:...`],
  },
  deepen: {
    title: `Next: the slow magic`,
    summary: `Nora's real secret wasn't how much she saved. It was how long she let it sit. Chapter 3 shows why most of her $2.4 million arrived after she turned 65.`,
  },
  notes: `Unit Challenge for Chapter 2 (whole unit).`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 10 (Unit Challenge) — invisible wealth tested in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Invisible Month`,
  summary: `A raise, a show-off weekend, a broken boiler and Sam's "cash is trash". Can Maya build wealth nobody will ever see?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 5 in one month of choices`,
    `Grow your Room to Breathe`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's invisible month`,
      owner: `Maya, age 28`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4400 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1830 },
        { section: `expenses`, label: `Saving`, amount: 1070 },
        { section: `assets`, label: `Emergency cash`, amount: 8600 },
        { section: `assets`, label: `Index fund`, amount: 11200 },
      ],
      moves: [
        {
          prompt: `Maya's raise lands: +$400 a month after tax.`,
          options: [
            { text: `Save it all: live the same`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 400 }, { section: `expenses`, label: `Saving`, amount: 400 }], note: `Floor unchanged, gap wider. Saving rate now about 31%.`, best: true },
            { text: `Upgrade the flat`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 400 }, { section: `expenses`, label: `Rent`, amount: 400 }], note: `The floor rose to meet the raise. Nothing gained.` },
          ],
        },
        {
          prompt: `Sam's planning a weekend in Miami "for the photos". $1,200.`,
          options: [
            { text: `Go, for the photos`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -1200 }], note: `Visible spending, invisible cost: about 11 days of freedom.` },
            { text: `Skip it; add $1,200 to the "didn't buy" list`, changes: [], note: `Wealth is what you don't spend.`, best: true },
          ],
        },
        {
          prompt: `Her building's boiler breaks; tenants each pay $600 for a heater and hotel nights.`,
          options: [
            { text: `Pay from "for whatever" cash`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -600 }], note: `Exactly what it's for. No debt, no stress.`, best: true },
            { text: `Put it on a credit card`, changes: [{ section: `liabilities`, label: `Credit card`, amount: 600 }], note: `With cash available, borrowing at 25% makes little sense.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: the invisible month.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why send the whole raise to saving?`,
        options: [
          { text: `It keeps her floor low and widens her gap` },
          { text: `Raises are taxed less if saved`, why: `Not the reason.` },
          { text: `She doesn't deserve it`, why: `She does. She's buying freedom with it.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Which lesson does each choice use?`,
        groups: [`Wealth is invisible`, `Saving for whatever`],
        items: [
          { text: `Skipping Miami "for the photos"`, group: 0 },
          { text: `Paying the boiler bill from cash`, group: 1 },
          { text: `Adding $1,200 to the "didn't buy" list`, group: 0 },
          { text: `Keeping cash with no specific goal`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Maya now saves $1,470 of $4,800. Saving rate to the nearest whole percent? (a number)`,
        answers: [`31`, `31%`],
        placeholder: `Percent`,
      },
      {
        kind: `fillBlank`,
        prompt: `Chapter 5 in one line.`,
        template: `Wealth is what you don't [[1]], and saving is the gap between your income and your [[2]].`,
        blanks: [[`see`, `spend`], [`ego`, `spending`]],
        distractors: [`salary`, `boss`],
      },
      {
        kind: `mcq`,
        prompt: `Sam says "cash is trash". What's Maya's best reply?`,
        options: [
          { text: `"You're right, I'll invest it all."`, why: `Then the boiler goes on a card, or worse.` },
          { text: `"It's for whatever, like the boiler. That's its return."` },
          { text: `"Cash pays great interest."`, why: `It doesn't; that's not its point.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Maya's month notes. Which line goes against the chapter?`,
        lines: [`The boiler money came from my "for whatever" pot.`, `My raise went straight to saving.`, `Jordan's car shows he's wealthier than me.`],
        bug: 2,
        fix: `Jordan's car shows what he spent, not what he has.`,
        explanation: `Rich isn't wealthy. The car is spending.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to its picture.`,
        pairs: [
          [`Rich vs wealthy`, `Jordan's car vs Nora's account`],
          [`Saving for no reason`, `Nora's "for whatever" book`],
          [`Ego is the leak`, `Theo's $430 car logo`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's Maya's Room to Breathe goal?`,
        options: [
          { text: `Two weeks`, why: `She wants far more than that.` },
          { text: `Ten years`, why: `Her target is six months for now.` },
          { text: `Six months of costs` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's invisible month.`,
        lines: [`The raise lands`, `She saves all of it`, `She skips Miami`, `The boiler breaks`, `She pays from cash`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the cash rule.`,
        tiles: [`Savings`, `buy`, `flexibility`],
        distractors: [`trash`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Looking poorer than you are`, group: 0 },
          { text: `Raising your floor with every raise`, group: 1 },
          { text: `Cash for surprises`, group: 0 },
          { text: `Spending to be seen`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 5?`,
        options: [
          { text: `Build wealth nobody sees by keeping more of what you earn` },
          { text: `Earn as much as possible and show it`, why: `That's rich, not wealthy.` },
          { text: `Only save if you have a clear goal`, why: `Saving for whatever is just as important.` },
        ],
        answer: 0,
      },
    ],
  },
  reflect: {
    prompt: `Money move: update your Room to Breathe number. Write how much it grew since you first worked it out, and why.`,
    starters: [`My Room to Breathe now: ... months`, `It grew because...`],
  },
  deepen: {
    title: `Next: reasonable beats perfect`,
    summary: `Sam has found the "mathematically optimal" investing plan. Maya has a plan she'll actually keep. Chapter 6 is about why the second one usually wins.`,
  },
  notes: `Unit Challenge for Chapter 5 (whole unit).`,
};

export default lesson;

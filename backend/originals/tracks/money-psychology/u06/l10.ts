import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 10 (Unit Challenge) — reasonable plans and surprises, tested in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Surprise Month`,
  summary: `A clever new plan, a crash from nowhere and Dad's old rules. Can Maya keep a reasonable plan when the world surprises her?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 6 in one month of choices`,
    `Stay reasonable when surprised`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's surprise month`,
      owner: `Maya, age 28`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4800 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1830 },
        { section: `expenses`, label: `Saving`, amount: 1470 },
        { section: `assets`, label: `Emergency cash`, amount: 9500 },
        { section: `assets`, label: `Index fund`, amount: 12000 },
      ],
      moves: [
        {
          prompt: `Sam's new "optimal" plan: borrow $10,000 to invest more while she's young.`,
          options: [
            { text: `Borrow and invest`, changes: [{ section: `liabilities`, label: `Investment loan`, amount: 10000 }, { section: `assets`, label: `Index fund`, amount: 10000 }], note: `Perfect on paper. Now a big drop could force you out.` },
            { text: `Stick with the boring plan`, changes: [], note: `A plan you'll keep beats a plan you'll quit.`, best: true },
          ],
        },
        {
          prompt: `Out of nowhere, a trade war hits. Shares fall 25% in three weeks. Nobody's checklist saw it coming.`,
          options: [
            { text: `Sell: this looks like the start of something huge`, changes: [{ section: `assets`, label: `Index fund`, amount: -12000 }, { section: `assets`, label: `Emergency cash`, amount: 9000 }], note: `You locked in a 25% loss on a surprise nobody could time.` },
            { text: `Hold, and invest as usual`, changes: [{ section: `assets`, label: `Index fund`, amount: -2265 }], note: `Surprises are normal. Your plan was built for them.`, best: true },
          ],
        },
        {
          prompt: `Dad: "Rule one, honey: stay at your clinic for life, they'll look after you."`,
          options: [
            { text: `Keep the people rule, question the old-world one`, changes: [], note: `Loyalty is lovely. Her own savings are what will look after her.`, best: true },
            { text: `Stop saving: the clinic will look after me`, changes: [{ section: `expenses`, label: `Saving`, amount: -1470 }, { section: `expenses`, label: `Living costs`, amount: 1470 }], note: `An expired rule just cost her almost all her saving.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: the surprise month.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why turn down Sam's borrow-to-invest plan?`,
        options: [
          { text: `It's illegal`, why: `It isn't.` },
          { text: `A big drop could force her out; she'd struggle to keep it` },
          { text: `Investing is always bad`, why: `She invests every month.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Which lesson does each choice use?`,
        groups: [`Reasonable beats perfect`, `History isn't a map`],
        items: [
          { text: `Keeping the boring plan`, group: 0 },
          { text: `Not expecting the crash to look like 2009`, group: 1 },
          { text: `Choosing a plan you'd hold through a drop`, group: 0 },
          { text: `Questioning Dad's 1975 rule`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Chapter 6 in a line.`,
        template: `Keep a [[1]] plan, and prepare to be [[2]].`,
        blanks: [[`reasonable`], [`surprised`]],
        distractors: [`perfect`, `right`],
      },
      {
        kind: `mcq`,
        prompt: `The trade-war crash wasn't on anyone's checklist. What does that show?`,
        options: [
          { text: `Things that have never happened before happen all the time` },
          { text: `Maya should have predicted it`, why: `Nobody could.` },
          { text: `Crashes are always caused by trade`, why: `The next one will probably be something else.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `By what percentage did shares fall in Maya's surprise month? (a number)`,
        answers: [`25`, `25%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's month review. Which line breaks the chapter's ideas?`,
        lines: [`I kept my reasonable plan.`, `I held through a surprise.`, `Next time I'll watch for trade wars, so I can sell in time.`],
        bug: 2,
        fix: `Next time it'll be a different surprise; I'll stay prepared.`,
        explanation: `That's preparing for the last war.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the character to the lesson.`,
        pairs: [
          [`Sam`, `A perfect plan he couldn't hold`],
          [`Ray`, `Prepared for the last war`],
          [`Nora`, `"Not efficient. Lets me sleep."`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which of Dad's rules should Maya keep?`,
        options: [
          { text: `"Stay at one clinic for life, they'll look after you."`, why: `That's an old-world rule.` },
          { text: `"The pension will cover retirement."`, why: `Expired for most people.` },
          { text: `"Never borrow for things you can't afford."` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's surprise month.`,
        lines: [`Sam pitches a borrowing plan`, `Maya keeps the boring plan`, `A surprise crash hits`, `She holds and invests as usual`, `She questions Dad's old rule`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the title of the chapter.`,
        tiles: [`Reasonable`, `beats`, `perfect`],
        distractors: [`clever`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Paying off the house to sleep well`, group: 0 },
          { text: `Borrowing to boost returns`, group: 1 },
          { text: `Holding through a surprise`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 6?`,
        options: [
          { text: `Find the perfect plan and predict the future`, why: `Neither is possible for most people.` },
          { text: `Keep a plan you can live with, and use history for people, not forecasts` },
          { text: `Follow your parents' rules exactly`, why: `Some have expired.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one surprise that could happen this year that nobody is talking about. Then check your plan would survive it.`,
    starters: [`A surprise nobody's talking about:...`, `Would my plan survive? ...`],
  },
  deepen: {
    title: `Next: room for error`,
    summary: `Nora's biggest habit wasn't saving or investing. It was leaving room for being wrong, everywhere. Chapter 7 shows how she did it, and why the future version of you will thank you for it.`,
  },
  notes: `Unit Challenge for Chapter 6 (whole unit). Index fund move: -25% (-3,000) then +$735 monthly investment (half of saving to the fund).`,
};

export default lesson;

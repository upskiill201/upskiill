import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 1 — margin of safety: build for more weight than you expect. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Built for More Weight`,
  summary: `The bridge on Nora's road says "10 tons max". The engineers built it to hold 30. Nora ran her money the same way.`,
  minutes: 12,
  outcomes: [
    `Explain "room for error" in plain words`,
    `See why the margin matters more than the forecast`,
    `Spot plans with no margin`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The bridge on Fairview Road`,
      beats: [
        { speaker: `narrator`, text: `Maya drives Theo out to see Nora's old house. On the way they cross a small bridge with a sign: "Max load 10 tons."` },
        { speaker: `narrator`, text: `Theo, who once worked a summer for a construction firm, says: "They'll have built it to hold about three times that. You never build a bridge for exactly the trucks you expect."` },
        { speaker: `narrator`, text: `That night Maya finds a page in the notebook headed "Bridges". Nora had written: "Plan for the truck that's too heavy. Save more than the budget says. Expect less from shares than the books say. Keep cash for things I can't imagine."` },
        { speaker: `narrator`, text: `And underneath: "I'm wrong a lot. The margin is why it never hurt me."` },
      ],
      choice: {
        prompt: `What was Nora's "bridge" rule really about?`,
        options: [
          { text: `Predicting the future more accurately`, outcome: `She assumed she'd be wrong. The margin meant she didn't have to predict well.` },
          { text: `Leaving room for being wrong, so mistakes couldn't sink her`, outcome: `That's it. Room for error means you can be wrong and still be fine.`, best: true },
          { text: `Avoiding all risk`, outcome: `She owned shares for 65 years. She just never ran at the edge.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The margin of safety`,
      html:
        `<p>A famous investor once described the purpose of a <strong>margin of safety</strong> as making forecasts unnecessary. If you've left enough room, you don't need to know exactly what will happen.</p>` +
        `<p>Room for error is respecting that the future is uncertain. It shows up as cash you might not need, a budget with slack in it, assumptions lower than you hope, and never needing everything to go right.</p>` +
        `<p>People skip it because it feels wasteful: the cash earns little, the slack looks lazy. But the margin is what lets you survive the bad outcomes long enough for the good ones to arrive.</p>`,
    },
  ],
  apply: {
    scenario: `Bridges and budgets.`,
    items: [
      {
        kind: `mcq`,
        prompt: `The sign says 10 tons. Roughly what was the bridge built to hold?`,
        options: [
          { text: `Exactly 10 tons`, why: `Engineers never build to the exact limit.` },
          { text: `About 30 tons` },
          { text: `5 tons`, why: `That would be dangerous.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's note.`,
        template: `I'm [[1]] a lot. The margin is why it never [[2]] me.`,
        blanks: [[`wrong`], [`hurt`]],
        distractors: [`right`, `helped`],
      },
      {
        kind: `sortGroups`,
        prompt: `Room for error, or none?`,
        groups: [`Room for error`, `No margin`],
        items: [
          { text: `A budget with $300 a month spare`, group: 0 },
          { text: `Every dollar spent before payday`, group: 1 },
          { text: `Expecting less from shares than history`, group: 0 },
          { text: `A plan that only works if you get a raise`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does a margin of safety make unnecessary?`,
        options: [
          { text: `Saving`, why: `The margin is built from saving.` },
          { text: `Investing`, why: `Nora invested for decades.` },
          { text: `Accurate forecasts` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `What was the maximum load on the bridge sign, in tons? (a number)`,
        answers: [`10`, `ten`],
        placeholder: `Tons`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's budget. Which line leaves no margin?`,
        lines: [`Rent: $1,100.`, `Car: $780, which works if my commission never drops.`, `Savings: $200.`],
        bug: 1,
        fix: `Car: a payment I could afford on base pay alone.`,
        explanation: `A plan that needs everything to go right has no room for error.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match Nora's bridge rules to money.`,
        pairs: [
          [`Plan for the truck that's too heavy`, `Expect bad years`],
          [`Save more than the budget says`, `Slack in your spending`],
          [`Expect less from shares`, `Lower assumptions`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do people skip room for error?`,
        options: [
          { text: `It feels wasteful: cash earns little, slack looks lazy` },
          { text: `It's expensive to set up`, why: `It's mostly just not spending everything.` },
          { text: `It's against the rules`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the definition.`,
        tiles: [`Room`, `to`, `be`, `wrong`, `and`, `still`, `be`, `fine`],
        distractors: [`right`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Building for the heavy truck`, group: 0 },
          { text: `Borrowing to the edge`, group: 1 },
          { text: `Assuming she'd be wrong a lot`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: find one place in your money with no margin (a bill paid from your last dollars, a plan that needs a raise). Write one way to add slack.`,
    starters: [`No margin here:...`, `To add slack, I'll...`],
  },
  deepen: {
    title: `The card counters' lesson`,
    summary: `Even card counters at blackjack, who have a real mathematical edge over the casino, bet modestly. They know their edge is small and the cards can run against them for a long time. If they bet everything, a bad streak would wipe them out before the edge paid off. Having an edge isn't enough. You need room to survive until it shows up.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 13 (room for error / margin of safety; a famous value investor's line about margin of safety making forecasts unnecessary; blackjack card counters bet modestly). Bridge story is Teyro's.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 9 — judge the decision, not just the result; leave room so one bad roll can't wipe you out. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Judge the Decision`,
  summary: `Theo made $3,000 on a tip. Maya lost $400 on a careful plan. Who made the better decision? It isn't who you think.`,
  minutes: 12,
  outcomes: [
    `Judge a money decision separately from its result`,
    `Use three questions to review any decision`,
    `Make choices that survive bad luck`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Reviewing a decision in three questions`,
      steps: [
        { title: `1. What did I know?`, body: `Write down what you knew at the time. Not what you know now.` },
        { title: `2. What could have happened?`, body: `List the good, the bad and the ugly outcomes. Was the bad one survivable?` },
        { title: `3. Would I make it again?`, body: `With the same information, would you decide the same way? If yes, it was a good decision, whatever the result.` },
      ],
    },
    {
      kind: `compare`,
      title: `Theo vs Maya`,
      before: {
        label: `Theo`,
        text: `A colleague gave Theo a "sure thing" coin. He put $2,000 in, borrowed from his credit card. It went up 150%. He made $3,000 and felt like a genius.`,
      },
      after: {
        label: `Maya`,
        text: `Maya put $4,000 of savings into a broad index fund, keeping her emergency cash untouched. The market dipped 10% that quarter. She was down $400.`,
      },
      notes: [
        `Theo got a good result from a bad decision: borrowed money, one tip, no plan for losing.`,
        `Maya got a bad result from a good decision: savings she didn't need, spread widely, cushion intact.`,
        `Repeat both decisions 100 times. Maya ends up fine. Theo eventually gets wiped out.`,
      ],
    },
  ],
  apply: {
    scenario: `Results vs decisions.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Who made the better decision?`,
        options: [
          { text: `Theo, because he made money`, why: `A good result doesn't make it a good decision.` },
          { text: `Maya, because her plan survives bad luck` },
          { text: `Neither; investing is gambling`, why: `Maya's plan was careful and spread out.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order the three review questions.`,
        lines: [`What did I know?`, `What could have happened?`, `Would I make it again?`],
      },
      {
        kind: `sortGroups`,
        prompt: `Good decision or bad decision? (ignore the result)`,
        groups: [`Good decision`, `Bad decision`],
        items: [
          { text: `Borrowing on a credit card to buy a tipped coin`, group: 1 },
          { text: `Investing savings you won't need for 10 years`, group: 0 },
          { text: `Keeping your emergency cash untouched`, group: 0 },
          { text: `Putting all your savings in one friend's start-up`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Theo's lesson.`,
        template: `A good [[1]] can come from a bad [[2]].`,
        blanks: [[`result`, `outcome`], [`decision`, `choice`]],
        distractors: [`friend`, `plan`],
      },
      {
        kind: `mcq`,
        prompt: `What's the danger of Theo's win?`,
        options: [
          { text: `He might pay tax on it`, why: `Minor. The bigger danger is in his head.` },
          { text: `He'll think the bad decision was skill and do it bigger next time` },
          { text: `None: winning is always good`, why: `Winning with a bad method teaches the wrong lesson.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much was Maya down after the dip, in dollars?`,
        answers: [`400`, `$400`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's review of his coin trade. Which line is the trap?`,
        lines: [`I didn't really know anything about the coin.`, `If it had dropped, I'd have owed my card.`, `It went up, so I clearly know what I'm doing.`],
        bug: 2,
        fix: `It went up, but I'd be lucky to get that again.`,
        explanation: `Mistaking a lucky result for skill is how small bad decisions become big ones.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the result to the decision behind it.`,
        pairs: [
          [`Good result, bad decision`, `Theo's borrowed coin bet`],
          [`Bad result, good decision`, `Maya's index fund dip`],
          [`Bad result, bad decision`, `All savings in one tip that crashed`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `If both decisions were repeated 100 times, what would happen?`,
        options: [
          { text: `Theo would end up richest`, why: `One day the borrowed bet goes wrong and wipes him out.` },
          { text: `Maya would be fine; Theo would eventually get wiped out` },
          { text: `They'd end up about the same`, why: `One plan survives bad luck; the other doesn't.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question that matters most.`,
        tiles: [`Would`, `I`, `make`, `it`, `again?`],
        distractors: [`win`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick your best and worst money result this year. Run each through the three questions. Was it the decision, or the dice?`,
    starters: [`Best result:... Good decision? ...`, `Worst result:... Good decision? ...`],
  },
  deepen: {
    title: `Leave room for the dice`,
    summary: `Because luck and risk are so powerful, the best decisions leave room for being wrong. Maya kept her emergency cash; Danny kept a cushion before opening his shop. Neither could control the dice, but both made sure one bad roll couldn't knock them out of the game. You'll see much more of this idea in Chapters 2 and 7.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 2 (judge decisions apart from outcomes; luck and risk make outcomes noisy; forgiveness and room to be wrong). Theo and Maya scenes are Teyro's.`,
};

export default lesson;

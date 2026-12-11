import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 1 — most of Nora's wealth arrived late: time is the engine of compounding. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Most of It Came Late`,
  summary: `At 65, Nora had about $250,000. At 91, she had $2.4 million. She barely added a dollar in between. What happened?`,
  minutes: 12,
  outcomes: [
    `Explain how compounding works in plain words`,
    `See why time matters more than the amount you start with`,
    `Tell the story of Nora's last 26 years`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The last 26 years`,
      beats: [
        { speaker: `narrator`, text: `Maya lays Nora's yearly totals on the kitchen table. At 40: $38,000. At 50: $95,000. At 65, when she stopped cleaning the school: about $250,000.` },
        { speaker: `narrator`, text: `"That's a lot for a caretaker," Maya says to Sam on the phone. "But it's not $2.4 million."` },
        { speaker: `narrator`, text: `Then the next pages. At 75: about $590,000. At 85: about $1.4 million. At 91: $2.4 million. She added almost nothing after 65. She just didn't sell.` },
        { speaker: `narrator`, text: `"So nearly 90% of it showed up after she retired?" Sam says. "That makes no sense."` },
        { speaker: `narrator`, text: `In the margin, Nora had written: "The money makes money, then that money makes money. You just have to leave it alone long enough."` },
      ],
      choice: {
        prompt: `Why did Nora's money grow so much faster after 65?`,
        options: [
          { text: `She found much better investments`, outcome: `Same ordinary shares she'd always owned.` },
          { text: `Growth was building on a much bigger pile, and she gave it time`, outcome: `That's compounding. 9% of $250,000 is far more than 9% of $38,000, and each year's growth starts growing too.`, best: true },
          { text: `She started saving much more`, outcome: `She added almost nothing after 65.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The engine is time`,
      html:
        `<p><strong>Compounding</strong> means your returns earn returns. At first it's slow and boring. Then the pile is big enough that one year's growth is more than you ever saved in a year. Then it's more than you ever earned.</p>` +
        `<p>Nora's secret wasn't her returns, which were ordinary. It was that she started young and never stopped. She was investing for 65 years. One of the world's most famous investors built the vast majority of his fortune after his 65th birthday too, for the same reason: he started as a child and kept going into his nineties.</p>` +
        `<p>If you want to understand how someone got rich, look at how long they've been at it. The biggest number is usually time.</p>`,
    },
  ],
  apply: {
    scenario: `Nora's numbers.`,
    items: [
      {
        kind: `mcq`,
        prompt: `About how much did Nora have at 65?`,
        options: [
          { text: `$2.4 million`, why: `That was at 91.` },
          { text: `$38,000`, why: `That was at 40.` },
          { text: `About $250,000` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order Nora's totals, smallest first.`,
        lines: [`$38,000 at 40`, `$95,000 at 50`, `$250,000 at 65`, `$1.4 million at 85`, `$2.4 million at 91`],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's margin note.`,
        template: `The money makes money, then that money makes [[1]]. You just have to leave it [[2]] long enough.`,
        blanks: [[`money`], [`alone`]],
        distractors: [`noise`, `open`],
      },
      {
        kind: `mcq`,
        prompt: `What's the biggest number in most wealth stories?`,
        options: [
          { text: `Time` },
          { text: `The starting amount`, why: `Nora started with almost nothing.` },
          { text: `The return`, why: `Nora's returns were ordinary.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years passed between Nora retiring at 65 and her death at 91? (a number)`,
        answers: [`26`, `twenty-six`],
        placeholder: `Years`,
      },
      {
        kind: `sortGroups`,
        prompt: `Helped Nora compound, or would have stopped it?`,
        groups: [`Helped`, `Would have stopped it`],
        items: [
          { text: `Starting young`, group: 0 },
          { text: `Selling in every crash`, group: 1 },
          { text: `Leaving it alone for decades`, group: 0 },
          { text: `Spending the growth each year`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Sam's explanation. Which line is wrong?`,
        lines: [`Each year's growth starts growing too.`, `It's slow at first, then speeds up.`, `Nora must have picked amazing stocks.`],
        bug: 2,
        fix: `Nora picked ordinary stocks and gave them a very long time.`,
        explanation: `Her returns were ordinary. Her time was extraordinary.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the stage of compounding to how it feels.`,
        pairs: [
          [`Early years`, `Slow and boring`],
          [`Middle years`, `Starting to notice`],
          [`Late years`, `Growth bigger than you ever saved`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `9% growth on $250,000 is about $22,500. 9% on $38,000 is about...`,
        options: [
          { text: `$22,500`, why: `Same rate, much smaller pile.` },
          { text: `About $3,400` },
          { text: `$9,000`, why: `9% of $38,000 is about $3,400.` },
        ],
        answer: 1,
        explanation: `Same rate, far smaller result. That's why the late years did so much.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's idea.`,
        tiles: [`Your`, `returns`, `earn`, `returns`],
        distractors: [`taxes`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: work out how many years you have until 65, and until 90. Write both numbers down. That's how long your money could compound.`,
    starters: [`Years until 65:...`, `Years until 90:...`],
  },
  deepen: {
    title: `What if he'd started at 30?`,
    summary: `The world's most famous long-term investor began investing seriously as a boy and was still at it in his nineties. Imagine he'd started at 30 and stopped at 60 like an ordinary career, with the same returns. His fortune would be a tiny fraction of what it became, perhaps less than one-thousandth. Same skill. Far less time.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 4 (a famous investor's fortune mostly accrued after 65; started as a child; the counterfactual of starting at 30). Nora's totals are Teyro's illustration at roughly 9% a year.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 2 — plan for a range of outcomes and lower your assumptions. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Plan to Be Wrong`,
  summary: `Nora planned her retirement assuming shares would earn a third less than they ever had. She was pleasantly surprised for 30 years.`,
  minutes: 11,
  outcomes: [
    `Plan with lower assumptions than you hope for`,
    `Think in ranges, not single numbers`,
    `Turn disappointment into pleasant surprise`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The pleasant surprise plan`,
      html:
        `<p>Shares in big markets have grown by roughly 7% a year after inflation over long stretches of history. Nora's note: "Books say 7. I'll plan on 4 or 5. If I'm wrong, I win."</p>` +
        `<p>Planning on lower returns meant she saved more than she "needed" to. If the market did well, she had extra. If it disappointed, she was still fine. Either way, no panic.</p>` +
        `<p>Most people do the opposite: they plan on the best case, and every ordinary year feels like a failure. The fix is simple: <strong>plan for a range of outcomes, and lean your plan towards the low end.</strong></p>` +
        `<p>The future is a range, not a number. A plan that's fine across the whole range is a good plan. A plan that only works at the top of it is a hope.</p>`,
    },
    {
      kind: `check`,
      question: `Nora planned on lower returns than history. What happened when markets did better?`,
      options: [`She panicked`, `She had extra money: a pleasant surprise`, `She had to save more`],
      answer: 1,
      explanation: `Lower assumptions turn ordinary outcomes into pleasant surprises.`,
    },
  ],
  apply: {
    scenario: `Planning with room to be wrong.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What return did Nora plan on, when history suggested about 7%?`,
        options: [
          { text: `10%`, why: `She planned lower, not higher.` },
          { text: `7%`, why: `She planned lower.` },
          { text: `4 or 5%` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's note.`,
        template: `Books say 7. I'll plan on 4 or 5. If I'm [[1]], I [[2]].`,
        blanks: [[`wrong`], [`win`]],
        distractors: [`right`, `lose`],
      },
      {
        kind: `sortGroups`,
        prompt: `Planning for a range, or for one number?`,
        groups: [`A range`, `One number`],
        items: [
          { text: `"I'll be fine if returns are anywhere from 3% to 9%."`, group: 0 },
          { text: `"I need exactly 10% a year."`, group: 1 },
          { text: `"Even in a bad decade, I can cover my costs."`, group: 0 },
          { text: `"My plan assumes the best year ever, every year."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happens to people who plan on the best case?`,
        options: [
          { text: `Every ordinary year feels like a failure` },
          { text: `They always get rich`, why: `The best case rarely shows up every year.` },
          { text: `Nothing`, why: `They're set up for disappointment and panic.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Roughly what yearly return after inflation have big share markets made over long stretches? (a number, percent)`,
        answers: [`7`, `7%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's retirement maths. Which assumption has no room for error?`,
        lines: [`I'll save $500 a month.`, `I'll plan on 15% a year because crypto did that last year.`, `I'll start now.`],
        bug: 1,
        fix: `I'll plan on 4 or 5% and be pleasantly surprised if it's more.`,
        explanation: `One great year is not a plan.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the plan to how ordinary years feel.`,
        pairs: [
          [`Planned on 4%`, `Pleasant surprise`],
          [`Planned on 15%`, `Constant disappointment`],
          [`Planned for a range`, `Calm either way`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the difference between a plan and a hope?`,
        options: [
          { text: `A plan is longer`, why: `Length doesn't matter.` },
          { text: `A plan works across a range of outcomes; a hope only works at the top` },
          { text: `A hope is written down`, why: `Not the point.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the idea.`,
        tiles: [`The`, `future`, `is`, `a`, `range`],
        distractors: [`number`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Assuming less than history`, group: 0 },
          { text: `Assuming last year's 40% would continue`, group: 1 },
          { text: `Saving more than "needed"`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: take one money plan you have and redo it with a lower assumption (a smaller raise, lower returns, a higher cost). Does it still work?`,
    starters: [`My plan with a lower assumption:...`, `Still works? ...`],
  },
  deepen: {
    title: `Optimism and margin together`,
    summary: `Planning low isn't pessimism. Nora fully expected the world to keep growing; that's why she invested. She just didn't need it to grow as fast as the best decade in history. Hopeful about the direction, careful about the speed: the same balance you met in Chapter 2.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 13 (room for error in assumptions: the author assumes future returns a third lower than history; plan for a range of outcomes). Nora's note is Teyro's.`,
};

export default lesson;

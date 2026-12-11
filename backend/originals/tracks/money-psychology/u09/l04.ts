import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 4 — problems get solved; bet on the long-run direction. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Problems Get Solved`,
  summary: `Nora lived through a depression's aftermath, wars, five crashes and a pandemic. Her notebook's last page on the subject: "Every one felt like the end. None was."`,
  minutes: 12,
  outcomes: [
    `Explain why betting on long-run progress has paid`,
    `Separate short-term pessimism from long-term optimism`,
    `Write your own balanced view`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `None was the end`,
      html:
        `<p>Nora's notebook has a list headed "Things that felt like the end": the 1970s inflation, 1987's one-day crash, 2001, 2008, 2020. Next to each, a short note: what she feared, and what actually happened.</p>` +
        `<p>Every time, she was scared. Every time, the world, slowly, found a way through. Her investments recovered and kept growing.</p>` +
        `<p>Her conclusion is the most balanced line in the book: <strong>"Be pessimistic about next year if you like. Be optimistic about the next 20."</strong></p>` +
        `<p>That's how you can save like a pessimist (cash, no ruin) and invest like an optimist (stay in for decades) at the same time, the mix you met in Chapter 2.</p>`,
    },
    {
      kind: `check`,
      question: `What did Nora suggest about pessimism and optimism?`,
      options: [`Always be pessimistic`, `Pessimistic about next year if you like, optimistic about the next 20`, `Never think about the future`],
      answer: 1,
      explanation: `Short-term caution, long-term optimism.`,
    },
  ],
  apply: {
    scenario: `Things that felt like the end.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order Nora's "felt like the end" list.`,
        lines: [`1970s inflation`, `1987's one-day crash`, `2001`, `2008`, `2020`],
      },
      {
        kind: `mcq`,
        prompt: `What happened after each event on Nora's list?`,
        options: [
          { text: `The world ended`, why: `None was the end.` },
          { text: `She lost everything`, why: `She kept going.` },
          { text: `The world slowly found a way through, and her investments recovered` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's balanced line.`,
        template: `Be pessimistic about next [[1]] if you like. Be optimistic about the next [[2]].`,
        blanks: [[`year`], [`20`, `twenty`]],
        distractors: [`week`, `day`],
      },
      {
        kind: `sortGroups`,
        prompt: `Save like a pessimist, or invest like an optimist?`,
        groups: [`Save like a pessimist`, `Invest like an optimist`],
        items: [
          { text: `Six months of cash`, group: 0 },
          { text: `Staying in for decades`, group: 1 },
          { text: `No borrowing that could ruin you`, group: 0 },
          { text: `Investing every month through crashes`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Is being worried about next year a problem?`,
        options: [
          { text: `No, as long as you stay optimistic about the long run` },
          { text: `Yes, you must always be cheerful`, why: `Short-term worry is fine.` },
          { text: `Yes, it means you shouldn't invest`, why: `Not if you're in for 20 years.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many events were on Nora's "felt like the end" list? (a number)`,
        answers: [`5`, `five`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Ray's new view. Which line is still the old trap?`,
        lines: [`Next year might be rough.`, `I'll keep a cash cushion.`, `So I'll never invest for the next 20 years.`],
        bug: 2,
        fix: `So I'll keep cash and still invest for the long run.`,
        explanation: `Short-term worry shouldn't cancel long-term optimism.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the time frame to the attitude.`,
        pairs: [
          [`Next year`, `Pessimism is fine`],
          [`Next 20 years`, `Optimism has paid`],
          [`Every year`, `Keep a cushion`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did each event on Nora's list have in common?`,
        options: [
          { text: `They were predicted`, why: `Mostly not.` },
          { text: `Each felt like the end, and none was` },
          { text: `They were small`, why: `Some were enormous.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's conclusion.`,
        tiles: [`Every`, `one`, `felt`, `like`, `the`, `end`],
        distractors: [`was`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own "felt like the end" list from your life or news you remember. Next to each, write what actually happened.`,
    starters: [`It felt like the end when...`, `What actually happened:...`],
  },
  deepen: {
    title: `Long-run direction, short-run noise`,
    summary: `Over long periods in big economies, the direction of incomes, health and company profits has been up, with frightening dips along the way. Nobody can promise that continues. But a plan that bets on long-run progress while surviving the dips has been the winning plan for generations.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 17 (problems get solved; reasonable optimism about the long run with short-term caution). Nora's list is Teyro's.`,
};

export default lesson;

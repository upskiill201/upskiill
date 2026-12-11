import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 3 — liking what you own helps you stick with it. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Love What You Own`,
  summary: `Nora's three stars were companies she understood and liked: a drugstore she shopped at, a soft drink she drank. Liking them helped her hold on for decades.`,
  minutes: 11,
  outcomes: [
    `Explain why liking your investments helps you keep them`,
    `See the trade-off between "optimal" and "loved"`,
    `Choose investments you can stick with`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Loved vs optimal`,
      before: {
        label: `Optimal, unloved`,
        text: `Sam's adviser built him a complex mix of 14 funds he didn't understand. When it dropped, he had no idea why, and no reason to trust it. He sold.`,
      },
      after: {
        label: `Reasonable, loved`,
        text: `Nora owned things she understood: a broad fund of big companies, plus a few businesses she used every week. When they dropped, she thought, "People will still buy medicine and soda." She held.`,
      },
      notes: [
        `Investing in what you understand and believe in can make you less "diversified" on paper, but far more likely to hold on.`,
        `A good-enough plan you believe in usually beats a perfect plan you don't trust when it's falling.`,
      ],
    },
    {
      kind: `reading`,
      title: `Why we hold what we love`,
      html:
        `<p>Many investors prefer companies from their own country, or products they use. Economists call this a bias. It's often reasonable: if you understand and like what you own, you're more likely to hold on when prices fall.</p>` +
        `<p>The point isn't to buy only your favourite brands. A broad fund is still the backbone for most people. It's to make sure your plan includes things you understand well enough to trust when they're down.</p>`,
    },
  ],
  apply: {
    scenario: `Loved and unloved investments.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why did Sam sell his 14-fund mix in a drop?`,
        options: [
          { text: `It was a bad mix`, why: `It may have been fine on paper.` },
          { text: `He didn't understand it, so he didn't trust it` },
          { text: `He needed the money`, why: `Not the reason.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `What Nora thought when her shares dropped.`,
        template: `People will still buy [[1]] and soda.`,
        blanks: [[`medicine`]],
        distractors: [`cars`, `phones`],
      },
      {
        kind: `sortGroups`,
        prompt: `Easier to hold in a drop, or harder?`,
        groups: [`Easier to hold`, `Harder to hold`],
        items: [
          { text: `A broad fund you understand`, group: 0 },
          { text: `A product you've never heard of, picked by an app`, group: 1 },
          { text: `A business you use every week`, group: 0 },
          { text: `A complex mix you can't explain`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Should Maya only buy her favourite brands?`,
        options: [
          { text: `Yes: love is all that matters`, why: `A broad fund should still be the backbone.` },
          { text: `No: never buy what you like`, why: `Liking helps you hold on.` },
          { text: `No: keep a broad backbone, and own things you understand well enough to trust` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many funds were in Sam's complex mix? (a number)`,
        answers: [`14`, `fourteen`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's plan. Which line makes it harder to stick with?`,
        lines: [`A broad fund I understand.`, `A few shares in companies I use and believe in.`, `Whatever an app recommends, without knowing why.`],
        bug: 2,
        fix: `Only things I can explain in a sentence.`,
        explanation: `If you can't explain why you own it, you'll struggle to hold it when it falls.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the investment to why it's easier or harder to keep.`,
        pairs: [
          [`Nora's drugstore shares`, `She shopped there every week`],
          [`Sam's 14-fund mix`, `He couldn't explain it`],
          [`A broad fund`, `Simple, and owns the whole market`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What do economists call preferring what's familiar, and why can it be reasonable?`,
        options: [
          { text: `A bias, but it can help you hold on through drops` },
          { text: `A crime, and it's never reasonable`, why: `It's just a bias.` },
          { text: `Diversification, and it's always optimal`, why: `It's the opposite of diversifying.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the test.`,
        tiles: [`Can`, `I`, `explain`, `why`, `I`, `own`, `it?`],
        distractors: [`sell`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Owning what you understand`, group: 0 },
          { text: `Complex bets on borrowed money`, group: 1 },
          { text: `Holding through drops because you trust it`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: for each thing you invest in, write one sentence on why you own it. If you can't, find out, or simplify.`,
    starters: [`I own ... because...`],
  },
  deepen: {
    title: `Passion versus portfolio theory`,
    summary: `There's a well-known idea in investing that you should never fall in love with a company. There's truth in it: love can blind you to a business in decline. But a little affection also does something useful: it helps you sit through the ugly years that every good investment has. The trick is to love the plan more than any single holding.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 11 (home bias as reasonable; investing in what you understand and like helps you stick with it). Sam's 14-fund mix is Teyro's.`,
};

export default lesson;

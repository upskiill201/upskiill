import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 7 — risk is luck's twin: good decisions can end badly. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Risk Is Luck's Twin`,
  summary: `Luck can lift you higher than you deserve. Its twin, risk, can drop you lower than you deserve. You need to see both.`,
  minutes: 11,
  outcomes: [
    `Explain how risk and luck are two sides of the same thing`,
    `See why good choices can still end badly`,
    `Be kinder about failures, yours and other people's`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `If something went wrong, it must have been a bad decision.`, isFact: false, explain: `A sensible decision can still end badly. Risk means there's always more than one way things can go.` },
        { text: `Luck and risk are the same force pointing in opposite directions.`, isFact: true, explain: `Both are the reality that every outcome is shaped by things beyond your effort. Luck lifts you; risk drops you.` },
        { text: `When you fail, it's always 100% your fault.`, isFact: false, explain: `Some failures come from risk you couldn't control. Learn from them, but don't carry all the blame.` },
        { text: `People find it easier to credit luck for others' success than their own.`, isFact: true, explain: `We blame other people's failures on bad choices and our own on bad luck, and the other way round for success.` },
      ],
    },
    {
      kind: `compare`,
      title: `Danny's other story`,
      before: {
        label: `How it looked`,
        text: `Danny drove a truck, saved carefully, and at 45 put most of his savings into a small hardware business with a partner. Two years later a big chain opened a mile away and the shop closed. "Danny took a dumb gamble," people said.`,
      },
      after: {
        label: `What really happened`,
        text: `Danny did his homework, kept a cash cushion and never borrowed more than he could repay. The chain's plans weren't public when he signed. A good decision met a bad roll of the dice.`,
      },
      notes: [
        `Judge a decision by what was known when it was made, not only by how it turned out.`,
        `Because Danny left himself a cushion, he survived the failure and started again.`,
      ],
    },
  ],
  apply: {
    scenario: `When good decisions end badly.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Was Danny's hardware shop a bad decision?`,
        options: [
          { text: `Yes: it failed, so it was bad`, why: `That's judging only by the outcome.` },
          { text: `No: it was a sensible decision that met bad luck` },
          { text: `Yes: he should never have saved`, why: `His saving is what let him recover.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The twins.`,
        template: `Luck can lift you higher than you [[1]]. Risk can drop you lower than you [[2]].`,
        blanks: [[`deserve`], [`deserve`]],
        distractors: [`expect`, `want`],
      },
      {
        kind: `sortGroups`,
        prompt: `Luck or risk?`,
        groups: [`Luck (lifted)`, `Risk (dropped)`],
        items: [
          { text: `Graduating into a boom`, group: 0 },
          { text: `A chain store opening next to your new shop`, group: 1 },
          { text: `A share you bought tripling after a surprise invention`, group: 0 },
          { text: `Losing your job in a recession`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Ray's comment about Danny's shop. Which line judges only by the outcome?`,
        lines: [`He planned carefully and kept cash aside.`, `Nobody knew the chain was coming.`, `It failed, so obviously it was a stupid idea.`],
        bug: 2,
        fix: `It failed, but it wasn't a stupid idea given what he knew.`,
        explanation: `The outcome alone doesn't tell you whether the decision was good.`,
      },
      {
        kind: `mcq`,
        prompt: `What did Danny do that let him survive the failure?`,
        options: [
          { text: `Kept a cash cushion and didn't borrow more than he could repay` },
          { text: `Borrowed as much as possible`, why: `That would have made the failure much worse.` },
          { text: `Sold everything else he owned`, why: `He didn't need to, thanks to his cushion.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the habit to how people usually explain things.`,
        pairs: [
          [`My success`, `"I worked for it."`],
          [`My failure`, `"Bad luck."`],
          [`Their failure`, `"Bad choices."`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `At what age did Danny open the hardware shop? (a number)`,
        answers: [`45`, `forty-five`],
        placeholder: `Age`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the fair way to judge a decision.`,
        tiles: [`Judge`, `what`, `was`, `known`, `at`, `the`, `time`],
        distractors: [`only`, `outcomes`],
      },
      {
        kind: `mcq`,
        prompt: `Maya's investment drops 15% the month after she buys. What should she ask first?`,
        options: [
          { text: `"Was this a sensible choice given what I knew?"` },
          { text: `"How stupid am I?"`, why: `A drop alone doesn't mean the decision was bad.` },
          { text: `"Who can I blame?"`, why: `Not useful. Review the decision instead.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Fair or unfair way to talk about a failure?`,
        groups: [`Fair`, `Unfair`],
        items: [
          { text: `"Was the plan sound when he made it?"`, group: 0 },
          { text: `"Losers lose."`, group: 1 },
          { text: `"What could nobody have known?"`, group: 0 },
          { text: `"It failed, so he's an idiot."`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: think of a money mistake you still blame yourself for. Write what you knew at the time, and what was simply bad luck.`,
    starters: [`The mistake:...`, `What I couldn't have known:...`],
  },
  deepen: {
    title: `Same move, different headline`,
    summary: `History is full of people who broke rules and got rich, and were later called bold visionaries, while others who did the same and failed were called reckless. The same behaviour, judged only by how it ended. Outcomes are easy to see and decisions are hard to see, so we judge by outcomes. Try to do the harder thing.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 2 (risk as luck's twin; judging decisions by outcomes; we attribute our success to skill and others' to luck; rule-breakers judged by results). Danny's shop is a Teyro story.`,
};

export default lesson;

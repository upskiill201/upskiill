import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 7 — past a basic level, what you need is just what sits below your ego. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Ego Is the Leak`,
  summary: `Once your basic needs are met, a lot of spending isn't about need at all. It's about ego. Find the leak and you'll find your savings.`,
  minutes: 11,
  outcomes: [
    `Separate needs from ego spending`,
    `Explain why lowering ego raises savings`,
    `Spot your own biggest ego leak`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Theo's monthly spending`,
      text: `Rent $1,100. Groceries $350. Car payment $780 (needed a car; chose a nicer one). Phone $95 (newest model). Gym $120 (the one with the famous logo). Clothes $300 (work and weekends). Eating out $400.`,
      hotspots: [
        { phrase: `Rent $1,100`, note: `A need. Somewhere to live.` },
        { phrase: `Car payment $780 (needed a car; chose a nicer one)`, note: `Part need, part ego. A reliable car might cost $350; the other $430 is the logo.` },
        { phrase: `Phone $95 (newest model)`, note: `The need is a phone. The newest model is ego.` },
        { phrase: `Gym $120 (the one with the famous logo)`, note: `Exercise is a need. The famous logo isn't.` },
        { phrase: `Groceries $350`, note: `Mostly need.` },
      ],
    },
    {
      kind: `reading`,
      title: `What sits below your ego`,
      html:
        `<p>Past a certain level of income, what you need is just what sits below your ego. Most people's money troubles aren't about food or a roof. They're about the gap between what they need and what they feel they should be seen to have.</p>` +
        `<p>So one of the most powerful ways to save more isn't to earn more. It's to care less about what others think of you. <strong>Less ego, more savings.</strong></p>` +
        `<p>Theo's "ego leak" came to about $600 a month. Plugged, that's $7,200 a year, without giving up anything he needs.</p>`,
    },
  ],
  apply: {
    scenario: `Theo's ego leak.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Past a basic level of income, what does "what you need" mostly depend on?`,
        options: [
          { text: `Inflation`, why: `Not the main thing.` },
          { text: `What sits below your ego` },
          { text: `Your city`, why: `Matters a bit, but ego matters more.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Need or ego?`,
        groups: [`Need`, `Ego`],
        items: [
          { text: `A reliable car to get to work`, group: 0 },
          { text: `The car's luxury badge`, group: 1 },
          { text: `A working phone`, group: 0 },
          { text: `The famous gym logo`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Theo's ego leak is $600 a month. How much is that a year, in dollars?`,
        answers: [`7200`, `7,200`, `$7,200`],
        placeholder: `Dollars`,
      },
      {
        kind: `fillBlank`,
        prompt: `The formula.`,
        template: `Less [[1]], more [[2]].`,
        blanks: [[`ego`], [`savings`, `saving`, `wealth`]],
        distractors: [`work`, `fun`],
      },
      {
        kind: `mcq`,
        prompt: `How much of Theo's $780 car payment is the "logo"?`,
        options: [
          { text: `About $430` },
          { text: `About $780`, why: `He does need a car.` },
          { text: `About $50`, why: `A reliable car could cost about $350.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Theo's defence. Which line is ego talking?`,
        lines: [`I need a car for work.`, `I need groceries.`, `I need people to see I'm doing well.`],
        bug: 2,
        fix: `I want people to see I'm doing well, and that's ego.`,
        explanation: `That's not a need. It's the leak.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each line to its split.`,
        pairs: [
          [`Car $780`, `$350 need, $430 ego`],
          [`Phone $95`, `Phone need, newest-model ego`],
          [`Rent $1,100`, `Mostly need`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's one of the most powerful ways to save more, according to this lesson?`,
        options: [
          { text: `Earn more`, why: `Helps, but the goalpost moves.` },
          { text: `Invest in riskier things`, why: `Not the lesson.` },
          { text: `Care less about what others think of you` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the lesson.`,
        tiles: [`Less`, `ego,`, `more`, `savings`],
        distractors: [`debt`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `"Car? Runs."`, group: 0 },
          { text: `A nine-car garage`, group: 1 },
          { text: `Buying what you need, plus a few real joys`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: go through last month's spending. Mark each line "need" or "ego". Add up the ego part. That's your leak.`,
    starters: [`My ego leak:... a month`, `The biggest one is...`],
  },
  deepen: {
    title: `Humility is a money skill`,
    summary: `It sounds like a personality trait, not a financial one. But caring less about how you look to others is one of the cheapest and most powerful money habits there is. It shrinks spending without making life worse, because most of what ego buys was never really for you anyway.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 10 ("past a certain level of income, what you need is just what sits below your ego"; less ego, more wealth). Theo's budget is Teyro's.`,
};

export default lesson;

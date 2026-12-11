import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 9 — Room to Breathe: months you could live without pay; flexibility is the hidden return. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Room to Breathe`,
  summary: `Maya measures one number that changes how she sees everything: how many months she could live if her pay stopped tomorrow.`,
  minutes: 12,
  outcomes: [
    `Work out your Room to Breathe in months`,
    `Explain why flexibility is a hidden return on saving`,
    `Set a Room to Breathe target`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Maya's Room to Breathe`,
      before: {
        label: `Today`,
        text: `Emergency and "for whatever" cash: $8,600. Monthly costs: $3,400. Room to Breathe: about 2.5 months.`,
      },
      after: {
        label: `Her target`,
        text: `Six months: $20,400. With her new saving rate, about two years away. Every month she saves, she buys another week or so of breathing room.`,
      },
      notes: [
        `Room to Breathe = cash you could live on ÷ monthly costs.`,
        `It grows two ways: more saved, or lower monthly costs.`,
      ],
    },
    {
      kind: `reading`,
      title: `The return you can't see`,
      html:
        `<p>Savings in a bank pay almost nothing. So why keep them? Because they pay a return that doesn't show up on any statement: <strong>flexibility</strong>.</p>` +
        `<p>The flexibility to wait for a better job instead of grabbing the first one. To retrain. To move. To take a risk you'd never take on two weeks of runway. To say no to a manager who keeps taking your weekends.</p>` +
        `<p>In a world where lots of people are equally smart and equally qualified, flexibility can be the thing that sets you apart. Nora's "for whatever" account earned almost no interest. It also bought her two crises survived and decades of calm.</p>`,
    },
  ],
  apply: {
    scenario: `Maya's breathing room.`,
    items: [
      {
        kind: `typeAnswer`,
        prompt: `$8,600 ÷ $3,400 a month. Maya's Room to Breathe, roughly, in months? (a number)`,
        answers: [`2.5`, `2.53`, `2 and a half`, `two and a half`],
        placeholder: `Months`,
      },
      {
        kind: `fillBlank`,
        prompt: `The formula.`,
        template: `Room to Breathe = cash you could live on ÷ monthly [[1]].`,
        blanks: [[`costs`, `expenses`, `spending`]],
        distractors: [`income`, `returns`],
      },
      {
        kind: `mcq`,
        prompt: `What hidden return do savings pay?`,
        options: [
          { text: `Very high interest`, why: `Banks pay little.` },
          { text: `Tax refunds`, why: `No.` },
          { text: `Flexibility` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Grows Room to Breathe, or shrinks it?`,
        groups: [`Grows it`, `Shrinks it`],
        items: [
          { text: `Saving an extra $200 a month`, group: 0 },
          { text: `A new $400 monthly car payment`, group: 1 },
          { text: `Cutting a $70 subscription`, group: 0 },
          { text: `Using savings for a holiday to impress`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Maya's target is six months. How much cash is that at $3,400 a month?`,
        options: [
          { text: `$20,400` },
          { text: `$34,000`, why: `That's ten months.` },
          { text: `$13,600`, why: `That's four months.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Sam's view on cash. Which line misses the hidden return?`,
        lines: [`Cash earns almost no interest.`, `So holding any cash is a waste.`, `I'd have to sell my coins if I lost my job.`],
        bug: 1,
        fix: `Cash earns little interest but buys flexibility.`,
        explanation: `The return on cash is options, not interest.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the Room to Breathe to what it lets you do.`,
        pairs: [
          [`Two weeks`, `Take the first job offered`],
          [`Six months`, `Wait for the right job`],
          [`A year`, `Retrain for a new career`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What are the two ways to grow Room to Breathe?`,
        options: [
          { text: `Save more, or lower monthly costs` },
          { text: `Borrow more, or spend less`, why: `Borrowing doesn't grow it.` },
          { text: `Invest in riskier things, or work more`, why: `Not the two levers.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the hidden return.`,
        tiles: [`Savings`, `buy`, `flexibility`],
        distractors: [`interest`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Months of cash, "for whatever"`, group: 0 },
          { text: `No cash, everything borrowed against`, group: 1 },
          { text: `Surviving seven months off work without selling`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: work out your Room to Breathe today. Write the number and a target, and the date you want to reach it.`,
    starters: [`My Room to Breathe: ... months`, `My target: ... months by...`],
  },
  deepen: {
    title: `Flexibility as an edge`,
    summary: `As more people compete for the same jobs with the same skills, the person who can wait, move, retrain or take a chance has an edge. Cash in the bank gives you that edge. It's one of the few returns that tends to get more valuable as the world gets more competitive.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 10 (flexibility and control over time as an unseen return on savings; competitive edge in a connected world). Room to Breathe is Teyro's course mechanic.`,
};

export default lesson;

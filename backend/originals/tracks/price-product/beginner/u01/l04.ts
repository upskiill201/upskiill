import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 4. Before/After: margin in dollars and in percent. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: 'Margin in dollars and percent',
  summary: 'Clinton thought he kept a third of every bag. The real figure is a quarter. David shows him two ways to say how much a sale leaves behind, and why both matter.',
  minutes: 12,
  outcomes: [
    'Work out margin in dollars and as a percentage',
    'Compare margins across prices',
    'Tell margin from markup',
  ],
  learn: [
    {
      kind: 'compare',
      title: 'What Clinton thought vs what\'s true',
      before: {
        label: 'What he thought',
        text: 'Price 15. Cost 10 (just Mama Rose).\nMargin: $5 a bag.\nMargin %: 5 ÷ 15 = 33%.\n"I keep a third of everything."',
      },
      after: {
        label: 'What\'s true',
        text: 'Price 15. Cost $11.25 (everything).\nMargin: $3.75 a bag.\nMargin %: 3.75 ÷ 15 = 25%.\nHe keeps a quarter, before paying for his time.',
      },
      notes: [
        'Margin in dollars = price − cost per sale. It\'s what each sale leaves.',
        'Margin % = margin ÷ price. It lets you compare prices and products.',
        'Markup is different: margin ÷ cost (3.75 ÷ 11.25 = 33%). Mixing them up is a common mistake.',
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Always say which one you mean: margin (÷ price) or markup (÷ cost).',
    },
  ],
  apply: {
    scenario: 'Doing the margin sums.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'Price 15, cost $11.25. What is the margin per bag in dollars?',
        answers: ['3.75', '$3.75'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'What is the margin %: 3.75 ÷ 15?',
        options: [
          { text: '33%', why: 'That\'s 3.75 ÷ 11.25, the markup.' },
          { text: '37.5%', why: '3.75 ÷ 15 = 0.25.' },
          { text: '25%' },
        ],
        answer: 2,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the term to its formula.',
        pairs: [
          ['Margin in dollars', 'Price − cost'],
          ['Margin %', 'Margin ÷ price'],
          ['Markup %', 'Margin ÷ cost'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'What Clinton thought, or what\'s true?',
        groups: ['Thought', 'True'],
        items: [
          { text: 'Cost 10 a bag', group: 0 },
          { text: 'Margin $3.75 a bag', group: 1 },
          { text: 'Margin 33%', group: 0 },
          { text: 'Margin 25%', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'I read that a 33% markup is the same as a 33% margin.',
        prompt: "David's best reply?",
        options: [
          { text: 'Not quite. 33% markup on $11.25 gives $3.75, which is a 25% margin of the 15 price. Same dollars, different percentages.' },
          { text: 'Yes, they\'re identical.', why: 'Margin divides by price; markup divides by cost.' },
          { text: 'Percentages don\'t matter.', why: 'They do when you compare prices.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: 'If the price rose to 18 with the same $11.25 cost, what would the margin be in dollars?',
        answers: ['6.75', '$6.75'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'At 18, what is the margin %: 6.75 ÷ 18?',
        options: [
          { text: '60%', why: '6.75 ÷ 11.25 is the markup.' },
          { text: '25%', why: 'That\'s at 15.' },
          { text: '37.5%' },
        ],
        answer: 2,
      },
      {
        kind: 'fillBlank',
        prompt: 'The two margin sums.',
        template: 'Margin = price [[1]] cost. Margin % = margin [[2]] price.',
        blanks: [['minus'], ['divided by']],
        distractors: ['plus', 'times'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line of Clinton\'s note mixes up margin and markup?',
        lines: [
          'Price 15; cost $11.25.',
          'Margin: $3.75.',
          'Margin %: 3.75 ÷ 11.25 = 33%.',
          'So I keep a quarter of the price.',
        ],
        bug: 2,
        fix: 'Margin %: 3.75 ÷ 15 = 25%.',
        explanation: 'Margin % divides by the price, not the cost.',
      },
      {
        kind: 'orderLines',
        prompt: 'Order the steps to find margin %.',
        lines: ['Add up the full cost per sale', 'Take it away from the price', 'Divide the result by the price', 'Multiply by 100 for a percentage'],
      },
    ],
  },
  reflect: {
    prompt: 'Work out the margin on your own product or hour, in money and as a percentage. Is it what you expected?',
    starters: ['My margin is...', 'As a percentage...'],
  },
  deepen: {
    title: 'Margin is what\'s left to run the business',
    summary: 'From the margin you pay yourself, save a buffer and fund growth. A business with a 25% margin can grow, but only if the volume and the price are right.',
  },
  notes: 'Fictional: price 1,500, full cost 1,125 → margin 375 (25%), markup 33%. At 1,800 → margin 675 (37.5%), markup 60%. Standard definitions: margin % = (price − cost) / price; markup % = (price − cost) / cost.',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 2. Step-by-step: what a discount really costs. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: 'What a discount really costs',
  summary: 'Three friends want 20% off. "It\'s only $3.60," says Clinton. David shows him it\'s more than half his margin, and how many extra bags he\'d need to make up for it.',
  minutes: 12,
  outcomes: [
    'Work out what a discount does to your margin',
    'Calculate how many more sales a discount needs',
    'Decide when a discount is worth it',
  ],
  learn: [
    {
      kind: 'steps',
      title: 'Discount maths in four steps',
      steps: [
        { title: '1. Start from the margin, not the price', body: 'Standard bag: price 18, cost $11.25, margin $6.75.' },
        { title: '2. Take the discount off the margin', body: 'A 10% discount is $1.80. The cost doesn\'t change, so the whole 1.80 comes off the margin: 6.75 − 1.80 = 4.95.' },
        { title: '3. Work out the sales needed to earn the same', body: 'Old margin ÷ new margin = 6.75 ÷ 4.95 ≈ 1.36. He\'d need about 36% more bags just to stand still.' },
        { title: '4. Try the friends\' 20%', body: '20% is 3.60. Margin 6.75 − 3.60 = 3.15. 6.75 ÷ 3.15 ≈ 2.14: more than double the bags to earn the same. "Only 3.60" is 53% of his margin.' },
        { title: 'When a discount is worth it', body: 'When it brings something back: a customer who becomes a regular, a slow day filled, a plan sign-up. Never "just because".' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warning',
      text: 'A discount comes entirely out of your margin. With thin margins, small discounts need big sales increases.',
    },
  ],
  apply: {
    scenario: 'The discount sums.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'What is 10% of $18?',
        answers: ['1.80', '1.8', '$1.80'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'With a 10% discount, what is the margin on a Standard bag (normally $6.75)?',
        options: [
          { text: '$6.07', why: 'The full $1.80 comes off the margin, not 10% of it.' },
          { text: '$6.75', why: 'The discount comes off.' },
          { text: '$4.95' },
        ],
        answer: 2,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the discount steps.',
        lines: ['Start from the margin', 'Take the discount off the margin', 'Divide the old margin by the new one', 'Decide if the extra sales are realistic'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'What is 20% of $18?',
        answers: ['3.60', '3.6', '$3.60'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'With 20% off, the margin falls from $6.75 to $3.15. Roughly how many times more bags would earn the same?',
        options: [
          { text: 'About 1.2 times', why: '6.75 ÷ 3.15 ≈ 2.14.' },
          { text: 'About 2.1 times' },
          { text: 'The same number', why: 'Each bag earns much less.' },
        ],
        answer: 1,
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'It\'s only $3.60. Surely that\'s fine for friends?',
        prompt: "David's best reply?",
        options: [
          { text: 'Yes, small discounts don\'t matter.', why: 'It\'s 53% of the margin.' },
          { text: 'Never do anything for friends.', why: 'A plan gives a fair saving that earns.' },
          { text: '$3.60 is more than half your $6.75 margin. For friends, offer the Saturday Plan: 16 a bag, and they commit to four bags.' },
        ],
        answer: 2,
      },
      {
        kind: 'sortGroups',
        prompt: 'A discount worth giving, or not?',
        groups: ['Worth it', 'Not worth it'],
        items: [
          { text: 'Plan price in return for four bags a month', group: 0 },
          { text: '20% off because someone asked nicely', group: 1 },
          { text: 'A cheaper Saver on slow dry-season weeks', group: 0 },
          { text: 'Everyone 10% off "to be nice"', group: 1 },
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'The warning.',
        template: 'A discount comes entirely out of your [[1]], not your [[2]].',
        blanks: [['margin'], ['costs', 'cost']],
        distractors: ['savings', 'price'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line of Clinton\'s discount maths is wrong?',
        lines: [
          'Price 18, cost $11.25, margin $6.75.',
          '10% discount: $1.80 off the price.',
          'New margin: 6.75 − 10% of 6.75 = 6.07.',
          'So I need about 11% more bags.',
        ],
        bug: 2,
        fix: 'New margin: 6.75 − 1.80 = 4.95.',
        explanation: 'The whole discount comes off the margin.',
      },
      {
        kind: 'typeAnswer',
        prompt: 'At the old 15 price (margin $3.75), a 10% discount ($1.50) leaves what margin, in dollars?',
        answers: ['2.25', '$2.25'],
        placeholder: 'A number',
      },
    ],
  },
  reflect: {
    prompt: 'Work out what a 10% discount would do to your own margin. How many more sales would you need to earn the same?',
    starters: ['My margin would fall to...', 'I\'d need...'],
  },
  deepen: {
    title: 'Thin margins, big effects',
    summary: 'The thinner your margin, the more a discount hurts. At 15, 10% off needed 67% more bags; at 18, 36%. Higher margins give you room for the occasional smart deal.',
  },
  notes: 'Fictional: Standard 1,800, cost 1,125, margin 675; 10% (180) → 495 (needs ≈1.36× bags); 20% (360) → 315 (≈2.14×); at 1,500: 10% (150) → 225 (≈1.67×).',
};

export default lesson;

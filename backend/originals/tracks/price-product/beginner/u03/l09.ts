import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 9. Tap to explore: price card v3, three options and a zone fee. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: 'Price card v3',
  summary: 'The one-line price card becomes a real menu: three tiers, a hill fee, an extra and a monthly plan. Tap each line to see its cost and margin.',
  minutes: 11,
  outcomes: [
    'Read a price card with options',
    'Check the margin behind each line',
    'See what still needs testing',
  ],
  learn: [
    {
      kind: 'explore',
      title: 'WashDay price card v3',
      text: 'Saver: $14, drop it at the stand, back in 2 days. Standard: $18, room pickup, back Sunday. Express: $25, back the same evening. Ironing: +2. Hill hostels: +5, on the 10 a.m. hill run. Saturday Plan: $64 a month for 4 Standard bags. Not yet tested with customers.',
      hotspots: [
        { phrase: 'Saver: $14', note: 'Margin $2.75, but only about 10 minutes of Clinton\'s time. For Esther and tight budgets.' },
        { phrase: 'Standard: $18', note: 'Margin $6.75. The middle option, likely the most chosen.' },
        { phrase: 'Express: $25', note: 'Mama Rose\'s priority wash costs 13, so the cost is $14.25. Margin $10.75. For the third-years.' },
        { phrase: 'Hill hostels: +5', note: 'Shared rides on one run cost about 4 a bag. Standard hill: 23, margin $7.75. Same fee rain or shine.' },
        { phrase: 'Saturday Plan', note: '16 a bag, margin $4.75, paid on the 1st. One unused bag rolls over.' },
        { phrase: 'Not yet tested with customers', note: 'A designed card, not a proven one. Chapter 4 tests the new prices before switching everyone.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'remember',
      text: 'Every line on the card: a real need, a clear price, and a margin you\'ve checked.',
    },
  ],
  apply: {
    scenario: 'Reading price card v3.',
    items: [
      {
        kind: 'matchPairs',
        prompt: 'Match the line to its margin.',
        pairs: [
          ['Saver', '$2.75'],
          ['Standard', '$6.75'],
          ['Express', '$10.75'],
          ['Plan bag', '$4.75'],
        ],
      },
      {
        kind: 'mcq',
        prompt: 'What is still missing before v3 goes live?',
        options: [
          { text: 'Testing the new prices with real customers' },
          { text: 'More options', why: 'There are enough; they need testing.' },
          { text: 'A logo', why: 'Not the issue.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: 'A hill student wants Express. 25 + 5 hill fee. What is the price, in dollars?',
        answers: ['30'],
        placeholder: 'A number',
      },
      {
        kind: 'sortGroups',
        prompt: 'New in v3, or already in v2?',
        groups: ['New in v3', 'In v2'],
        items: [
          { text: 'Express tier', group: 0 },
          { text: 'The 24 anchor', group: 1 },
          { text: 'Hill zone fee', group: 0 },
          { text: 'Saturday Plan', group: 0 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'v3 looks amazing. Let\'s switch everyone tomorrow!',
        prompt: "Miracle's best reply?",
        options: [
          { text: 'Yes, switch everyone now.', why: 'Untested changes can lose regulars.' },
          { text: 'It\'s a design, not proof. Test it with one hostel first, and tell your regulars before their price changes. Chapter 4.' },
          { text: 'Never change prices.', why: 'v1 lost money; change is needed, carefully.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'Every line on the card.',
        template: 'A real [[1]], a clear [[2]], and a checked margin.',
        blanks: [['need'], ['price']],
        distractors: ['logo', 'discount'],
      },
      {
        kind: 'mcq',
        prompt: 'Hill Express: price 30, cost 14.25 + 4 rides. What is the margin?',
        options: [
          { text: '$15.75', why: 'Remember the 4 in rides.' },
          { text: '$10.75', why: 'That\'s nearby Express.' },
          { text: '$11.75' },
        ],
        answer: 2,
      },
      {
        kind: 'findBug',
        prompt: 'Which line of this draft card has no margin check?',
        lines: [
          'Saver 14 (cost $11.25).',
          'Standard 18 (cost $11.25).',
          'Express 25 (cost $14.25).',
          'Folding service +0.50 (cost unknown).',
        ],
        bug: 3,
        fix: 'Work out the cost first, or drop it.',
        explanation: 'Every line needs a checked margin.',
      },
      {
        kind: 'orderLines',
        prompt: 'Order the card\'s versions.',
        lines: ['v1: one guessed price', 'v2: a value range and an anchor', 'v3: tiers, a zone fee, an extra and a plan', 'v4 (next): tested and launched'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Saturday Plan for a hill student: 64 + 4 × 5. What is the monthly price, in dollars?',
        answers: ['84'],
        placeholder: 'A number',
      },
    ],
  },
  reflect: {
    prompt: 'Write your price card v3: your tiers, any zone or extra fees, and a plan if it fits. Note the margin next to each.',
    starters: ['My tiers are...', 'Margins:...'],
  },
  deepen: {
    title: 'Menus, not lists',
    summary: 'A good price card reads like a menu: each line says what you get and what it costs. Customers should be able to choose without asking a question.',
  },
  notes: 'Price card v3 (fictional): Saver 1,400 (margin 275), Standard 1,800 (675), Express 2,500 (cost 1,425, margin 1,075), ironing +200 (+100), hill +500 (rides ~400/bag; Standard hill margin 775; hill Express 3,000, margin 1,175), Saturday Plan 6,400 (1,600/bag, margin 475; hill plan 8,400).',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 4. Before/After: the price tag vs the total cost. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: 'Price tag vs total cost',
  summary: 'The phone Ada bought on instalments looked like $200 a month. Here\'s the same phone written two ways: the shop\'s way, and the total-cost way.',
  minutes: 11,
  outcomes: [
    'Rewrite any purchase as its total cost',
    'Include running costs and what you give up',
    'Use total cost before signing up',
  ],
  learn: [
    {
      kind: 'compare',
      title: 'Ada\'s phone, two ways',
      before: {
        label: 'The shop\'s way',
        text: 'Latest model!\nOnly $200 a month\nTake it home today\nTrade in your old phone? No thanks, keep it as a backup!',
      },
      after: {
        label: 'The total-cost way',
        text: 'Payments: $200 × 12 = $2,400\nCase and screen protector: $120\nBigger data plan "to use the camera": +$50 a month = $600 a year\nOld phone sitting in a drawer, still worth about $600 if sold\nTotal first-year cost: about $3,120, plus $600 lying in a drawer\nWhat it replaced: her old phone, which worked',
      },
      notes: [
        'The monthly price is designed to sound small. Multiply it out.',
        'Add the extras the purchase brings with it: accessories, bigger plans, insurance.',
        'Count what you\'re not using: the old phone is $600 of value doing nothing.',
        'Ask what it replaced. If the old one worked, most of the cost bought "new", not "better".',
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Total cost = all payments + extras it brings + running costs. Then ask: what did it replace, and what\'s sitting unused?',
    },
  ],
  apply: {
    scenario: 'The phone, honestly.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: '$200 a month for 12 months. Total payments?',
        answers: ['2400', '2,400', '$2,400', '$2400'],
        placeholder: 'A number',
      },
      {
        kind: 'typeAnswer',
        prompt: 'Payments $2,400 + case $120 + data extra $600. First-year total?',
        answers: ['3120', '3,120', '$3,120', '$3120'],
        placeholder: 'A number',
      },
      {
        kind: 'sortGroups',
        prompt: 'Shop\'s way, or total-cost way?',
        groups: ['Shop\'s way', 'Total-cost way'],
        items: [
          { text: '"Only $200 a month"', group: 0 },
          { text: '$2,400 in payments', group: 1 },
          { text: '"Take it home today"', group: 0 },
          { text: 'Bigger data plan added', group: 1 },
        ],
      },
      {
        kind: 'mcq',
        prompt: 'Why does the old phone in the drawer matter?',
        options: [
          { text: 'It\'s a good backup', why: 'She hasn\'t needed it once.' },
          { text: 'It doesn\'t', why: 'Unused value can be turned into cash.' },
          { text: 'It\'s about $600 of value doing nothing' },
        ],
        answer: 2,
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'I can\'t undo the phone. Was this lesson just to make me feel bad?',
        prompt: 'Tey\'s best reply?',
        options: [
          { text: 'Yes, feel bad.', why: 'Guilt doesn\'t help; actions do.' },
          { text: 'No: two practical moves. Sell the old phone for about $600, and use total cost before the next big buy.' },
          { text: 'Return the new phone.', why: 'Probably not possible. Selling the old one is.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'Total cost.',
        template: 'All [[1]] + [[2]] it brings + running costs.',
        blanks: [['payments'], ['extras']],
        distractors: ['discounts', 'friends'],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each hidden cost to its amount.',
        pairs: [
          ['Case and protector', '$120'],
          ['Extra data for a year', '$600'],
          ['Old phone left unsold', '$600 unused'],
        ],
      },
      {
        kind: 'findBug',
        prompt: 'Which line in the shop\'s offer is the real trap?',
        lines: [
          'Latest model.',
          'Only $200 a month.',
          'Free delivery.',
        ],
        bug: 1,
        fix: '$2,400 over 12 months.',
        explanation: 'The monthly price makes a big cost feel small.',
      },
      {
        kind: 'mcq',
        prompt: 'What did most of the phone\'s cost actually buy?',
        options: [
          { text: '"New", not "better": her old phone already worked' },
          { text: 'A phone she needed', why: 'She had a working one.' },
          { text: 'Nothing', why: 'It bought a nicer phone; just not a needed one.' },
        ],
        answer: 0,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the total-cost check.',
        lines: ['Multiply out the payments', 'Add the extras', 'Add running costs', 'Ask what it replaced', 'Check for unused value to sell'],
      },
    ],
  },
  reflect: {
    prompt: 'Pick something you bought on payments or that came with extras. What was its real first-year cost?',
    starters: ['I bought...', 'Total first-year cost:...'],
  },
  deepen: {
    title: 'Sell what you replaced',
    summary: 'When you upgrade something, sell or give away the old one quickly. Old phones and laptops lose value every month they sit in a drawer, and "backups" are rarely used.',
  },
  notes: 'Fictional: phone 20,000 × 12 = 240,000; case 12,000; data +5,000 × 12 = 60,000 → 312,000. Old phone ~60,000 (sold in Ch4/Ch5; plus old tablet 30,000 = 90,000 one-off).',
};

export default lesson;

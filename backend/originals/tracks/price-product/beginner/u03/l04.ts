import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 4. Card deck: zones and extras. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: 'Zones and extras',
  summary: 'The hill still loses money, and some students want their shirts ironed. David adds two small things to the price card: a zone fee and an extra. Each one pays for exactly what it costs.',
  minutes: 12,
  outcomes: [
    'Price hard-to-reach orders with a zone fee',
    'Price extras by what they cost and what they\'re worth',
    'Group orders to share costs',
  ],
  learn: [
    {
      kind: 'text',
      html: '<p><strong>The hill zone.</strong> Hostels at the top of the hill need rideshares: about $12 for collecting and returning (four rides). Clinton changes how hill pickups work:</p><ul><li>One <strong>hill run at 10 a.m.</strong> on Saturday, so hill bags share the rides. On average, 3 bags per run: 12 ÷ 3 = <strong>$4 a bag</strong>.</li><li>A <strong>hill zone fee of +5</strong> on every hill bag, rain or shine. Standard hill bag: 18 + 5 = <strong>23</strong>. Cost 11.25 + 4 = 15.25. Margin <strong>$7.75</strong>.</li></ul><p>The fee is the same in all weather, so it\'s predictable, and it\'s explained: "Hill hostels: +5 for the rideshare up the hill."</p><p><strong>Ironing.</strong> Some regulars pay Mama Rose extra to iron shirts before exams. She\'ll iron a WashDay bag for <strong>$1</strong> more. Clinton offers ironing for <strong>+2</strong>: margin +1, and it\'s still far cheaper than ironing at the stand.</p><p>Extras work when they cost little to add and some customers value them a lot.</p>',
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Group hard orders to share their cost, then add a clear, all-weather fee for what\'s left.',
    },
  ],
  apply: {
    scenario: 'The hill and the iron.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'The hill run costs $12 in rides and carries 3 bags. What is the ride cost per bag, in dollars?',
        answers: ['4'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'A Standard hill bag: price 23, cost $15.25. What is the margin?',
        options: [
          { text: '$6.75', why: 'That\'s a nearby Standard bag.' },
          { text: '$7.75' },
          { text: '$5', why: 'That\'s the zone fee, not the margin.' },
        ],
        answer: 1,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the change to the problem it solves.',
        pairs: [
          ['One hill run at 10 a.m.', 'Bags share the rides'],
          ['+5 hill zone fee', 'Covers the rideshare cost'],
          ['Same fee in all weather', 'Predictable for customers'],
          ['Ironing +2', 'Value for exam weeks'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'A good extra to offer, or not?',
        groups: ['Good extra', 'Not a good extra'],
        items: [
          { text: 'Ironing: costs 1, worth a lot before exams', group: 0 },
          { text: 'Scented bags: cost 3, nobody asked', group: 1 },
          { text: 'Name-tag photo on WhatsApp when collected: free, reassuring', group: 0 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'Why not charge the hill fee only when it rains?',
        prompt: "David's best reply?",
        options: [
          { text: 'Yes, rain-only is fairer.', why: 'Price jumps in bad weather often feel unfair.' },
          { text: 'Charge 20 when it rains.', why: 'That would feel like price gouging.' },
          { text: 'A rain-only fee feels like taking advantage of bad weather. A small all-year fee is predictable and easier to explain. Lesson 7 of Chapter 4 looks at fairness.' },
        ],
        answer: 2,
      },
      {
        kind: 'fillBlank',
        prompt: 'The hill rule.',
        template: '[[1]] hard orders to share their cost, then add a clear [[2]] for what\'s left.',
        blanks: [['Group'], ['fee']],
        distractors: ['Refuse', 'discount'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Ironing costs 1 and sells for +2. How much extra margin per bag, in dollars?',
        answers: ['1'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'What happens to the ride cost per bag if 6 bags share the hill run?',
        options: [
          { text: 'It stays 4', why: '12 ÷ 6 = 2.' },
          { text: 'It drops to $2 a bag' },
          { text: 'It rises to 6', why: 'More bags share it, so it falls.' },
        ],
        answer: 1,
      },
      {
        kind: 'findBug',
        prompt: 'Which line of the hill plan is the old mistake?',
        lines: [
          'One hill run at 10 a.m. on Saturday.',
          'Hill zone fee: +5 a bag.',
          'Any hill bag picked up whenever it\'s ordered, one at a time.',
          'Same fee rain or shine.',
        ],
        bug: 2,
        fix: 'Hill bags join the 10 a.m. run.',
        explanation: 'Single trips are what made hill orders lose money.',
      },
      {
        kind: 'orderLines',
        prompt: 'Order the hill fix.',
        lines: ['Cost a single hill pickup', 'Group hill orders into one run', 'Work out the shared cost per bag', 'Set a clear all-weather zone fee'],
      },
    ],
  },
  reflect: {
    prompt: 'Which of your orders or jobs cost you more than others? Could you group them, add a clear fee, or offer an extra?',
    starters: ['My costly jobs are...', 'I could...'],
  },
  deepen: {
    title: 'Fees people accept',
    summary: 'Fees are accepted when they\'re shown up front, explained, and tied to a real cost. Fees that appear at the end feel like tricks (Chapter 5).',
  },
  notes: 'Fictional: hill rides 4 × 300 = 1,200 per run; average 3 bags per run → 400/bag; hill zone +500 → Standard hill 2,300, cost 1,525, margin 775. Mama Rose ironing +100; WashDay ironing +200 (margin +100).',
};

export default lesson;

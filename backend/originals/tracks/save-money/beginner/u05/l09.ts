import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 9. Tap to explore: the jar v5, paid in full. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: 'The jar v5: paid in full',
  summary: 'Week 16. Every dollar accounted for, from $490 to the shop counter. Tap through the final jar and see exactly how the $2,130 gap was closed.',
  minutes: 11,
  outcomes: [
    'See how a big gap is closed by many small moves',
    'Read a final savings summary',
    'Write your own end-of-goal summary',
  ],
  learn: [
    {
      kind: 'explore',
      title: 'The jar v5 (week 16)',
      text: 'STARTED: $490 (week 0). WEEKLY SAVING: $55 rising to $125 after the leak hunt. LOST TO LEAKS: $90 (weeks 5 and 6). EMERGENCY: malaria, $280, from the fund; fund refilled. BEATS: $450. CHRISTMAS: $200 of $300. OLD LAPTOP PARTS: $250. TOTAL: $2,880. LAPTOP: found at $3,200, haggled to $2,850. PAID IN CASH. LEFT: $30. EMERGENCY FUND: $300, full. LOANS: 0.',
      hotspots: [
        { phrase: 'STARTED: $490', note: '$790 minus the $300 emergency fund Miracle insisted on.' },
        { phrase: '$55 rising to $125', note: 'The leak hunt more than doubled his weekly rate without touching his joys.' },
        { phrase: 'LOST TO LEAKS: $90', note: 'Two missed Sundays. The reason everything became automatic.' },
        { phrase: 'EMERGENCY: malaria, $280, from the fund', note: 'The day the emergency fund earned its place. The laptop jar never went backwards.' },
        { phrase: 'BEATS: $450', note: 'Three beats at $150, priced by value and a clear offer, not habit.' },
        { phrase: 'OLD LAPTOP PARTS: $250', note: 'The dead laptop paid for part of its replacement, after he rescued his files.' },
        { phrase: 'haggled to $2,850', note: 'Emma\'s brother found the same spec for $3,200. Max did the rest. Lowering the goal\'s cost is saving too.' },
        { phrase: 'LOANS: 0', note: 'The $480-a-month deal would have cost $5,760. Niko paid $2,850.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'remember',
      text: 'A big gap is rarely closed by one big move. It\'s closed by many small ones: leaks, automation, protection, a little extra, and a better price.',
    },
  ],
  apply: {
    scenario: 'Reading the final jar.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'Total $2,880, laptop $2,850. How much is left?',
        answers: ['30', '$30'],
        placeholder: 'A number',
      },
      {
        kind: 'typeAnswer',
        prompt: 'The payment plan would have cost $5,760. Niko paid $2,850. How much did he save by saving?',
        answers: ['2910', '2,910', '$2,910', '$2910'],
        placeholder: 'A number',
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each part of the total to the chapter that found it.',
        pairs: [
          ['$125 a week', 'Ch 2: leak hunt'],
          ['No missed weeks after week 7', 'Ch 3: automatic'],
          ['Laptop jar untouched by malaria', 'Ch 4: emergency fund'],
          ['$450 beats, $200 Christmas', 'Ch 5: earn and split'],
        ],
      },
      {
        kind: 'mcq',
        prompt: 'How did the laptop end up costing $2,850 instead of $3,500?',
        options: [
          { text: 'Searching for the same spec cheaper, then haggling' },
          { text: 'He bought a worse laptop', why: 'Same spec, better price.' },
          { text: 'A loan', why: 'Zero loans.' },
        ],
        answer: 0,
      },
      {
        kind: 'sortGroups',
        prompt: 'Saved money, earned money, or cut the price?',
        groups: ['Saved', 'Earned or received', 'Cut the price'],
        items: [
          { text: 'Leak hunt', group: 0 },
          { text: 'Beats at $150', group: 1 },
          { text: 'Haggling at the shop', group: 2 },
          { text: 'Christmas money', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'yaw',
        message: 'You owe me for the haggling. $350 off!',
        prompt: 'Niko\'s best reply?',
        options: [
          { text: 'Take the $30 left.', why: 'Generous, but a planned thank-you from the fun line is better.' },
          { text: 'I do. Kebab on me tonight, from the fun line. And I\'ll show you how to do the jar.' },
          { text: 'You did nothing.', why: 'He saved $350. Thank him.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'How big gaps close.',
        template: 'Not one big move, but many [[1]] ones.',
        blanks: [['small']],
        distractors: ['lucky', 'loud'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line on a copy of the final jar is wrong?',
        lines: [
          'Total: $2,880.',
          'Laptop: $2,850.',
          'Emergency fund: $20.',
          'Loans: 0.',
        ],
        bug: 2,
        fix: 'Emergency fund: $300, full.',
        explanation: 'It was refilled by week 12, and stayed full.',
      },
      {
        kind: 'mcq',
        prompt: 'The $3,200 shop price was lower than $3,500. Why did Niko plan on $3,500 all along?',
        options: [
          { text: 'He didn\'t know better', why: 'It was a deliberate choice in Chapter 1.' },
          { text: 'To impress Mum', why: 'It was about planning honestly.' },
          { text: 'Planning on the honest middle price meant a cheaper find was a bonus, not a lifeline' },
        ],
        answer: 2,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the semester.',
        lines: ['Laptop dies', 'Emergency fund first', 'Leak hunt', 'Saving made automatic', 'Malaria', 'Beats and Christmas money', 'Paid in full'],
      },
    ],
  },
  reflect: {
    prompt: 'Write the summary card for your own goal, even if it\'s not finished: start, rate, setbacks, extras, total, loans.',
    starters: ['Started:...', 'Rate:...', 'Setbacks:...', 'Total so far:...'],
  },
  deepen: {
    title: 'Keep the card',
    summary: 'Niko keeps all five jars in his notes. Next time a goal feels impossible, v1 (a $2,130 gap) next to v5 (paid in full) is the best proof he has that it isn\'t.',
  },
  notes: 'Jar v5 per running numbers (save-money.ts): 1,980 + 450 + 200 + 250 = 2,880; laptop 3,200 → 2,850 (Max haggles $350); left 30. 5,760 − 2,850 = 2,910.',
};

export default lesson;

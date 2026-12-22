import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 9. Tap to explore: Ada's line v1. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: 'Ada\'s line v1: where the raise went',
  summary: 'Ada draws her first line: every spending category placed from must-have to want, with the creep marked in red. Tap through it.',
  minutes: 11,
  outcomes: [
    'Read a need–want line',
    'See the basic version and the extra for each cost',
    'Draw your own line',
  ],
  learn: [
    {
      kind: 'explore',
      title: 'Ada\'s line v1 (month 3 after the raise)',
      text: 'MUST-HAVE: Food (basic: cooking) $700. Transport (basic: bus and rideshare) $400. Utilities and data $350. Family support to Mum $400. SHOULD-HAVE: Phone (her old one worked). Weekend art class $150. NICE-TO-HAVE: Rides on top of the bus $350. WANT: Food delivery on top of cooking $250. New phone instalment $200. Gym, 2 visits $120. Extra subscriptions $80. SAVING: $200 (was $600). CREEP TOTAL: $1,000.',
      hotspots: [
        { phrase: 'Food (basic: cooking) $700', note: 'The need is eating. The basic version costs about $700. Everything above it is in the want column.' },
        { phrase: 'Family support to Mum $400', note: 'A must-have for Ada: it\'s part of who she is. Needs aren\'t only about survival; they\'re about your real life.' },
        { phrase: 'Weekend art class $150', note: 'Ada calls this a should-have: it\'s how she grows as a designer. Not every upgrade is creep.' },
        { phrase: 'Rides on top of the bus $350', note: 'Nice-to-have. Some rides (late nights, heavy rain) are worth it. Every day isn\'t.' },
        { phrase: 'New phone instalment $200', note: 'A want: her old phone worked. It runs for 12 months whether she likes the phone or not.' },
        { phrase: 'Gym, 2 visits $120', note: '$60 a visit. Exercise matters; this version of it isn\'t working.' },
        { phrase: 'CREEP TOTAL: $1,000', note: '350 + 250 + 200 + 120 + 80 = 1,000. The whole raise, plus $400 of what she used to save.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Your line is yours. Family support might be a must-have for you; a gym might be a must-have for someone else. Be honest about your life, not someone else\'s list.',
    },
  ],
  apply: {
    scenario: 'Reading Ada\'s line.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'Add Ada\'s want column: 250 + 200 + 120 + 80.',
        answers: ['650', '$650'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Why is the art class a should-have, not creep?',
        options: [
          { text: 'It\'s cheap', why: 'Price isn\'t the test; value to her is.' },
          { text: 'It\'s required by her job', why: 'It\'s her choice, and an important one.' },
          { text: 'It\'s how Ada grows as a designer; it matters to her' },
        ],
        answer: 2,
      },
      {
        kind: 'sortGroups',
        prompt: 'Where is each on Ada\'s line?',
        groups: ['Must-have', 'Nice-to-have', 'Want'],
        items: [
          { text: 'Family support to Mum', group: 0 },
          { text: 'Rides on top of the bus', group: 1 },
          { text: 'New phone instalment', group: 2 },
          { text: 'Basic food', group: 0 },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each line to its amount.',
        pairs: [
          ['Rides on top', '$350'],
          ['Delivery on top', '$250'],
          ['Phone instalment', '$200'],
          ['Gym', '$120'],
        ],
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'Is it okay that family support is a must-have? It\'s not survival.',
        prompt: 'Lucía\'s best reply?',
        options: [
          { text: 'Yes. Needs are about your real life, not just survival. Supporting your mum matters to you. Put it where it belongs.' },
          { text: 'No, cut it.', why: 'It\'s one of her deepest values.' },
          { text: 'It\'s a want.', why: 'For Ada, it\'s a must-have.' },
        ],
        answer: 0,
      },
      {
        kind: 'fillBlank',
        prompt: 'The creep total.',
        template: 'Rides [[1]] + delivery 250 + phone 200 + gym 120 + subscriptions 80 = [[2]] dollars.',
        blanks: [['350'], ['1,000', '1000']],
        distractors: ['45', '60'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line on a copy of Ada\'s line is misplaced?',
        lines: [
          'Must-have: basic food $700.',
          'Must-have: gym $120.',
          'Nice-to-have: rides on top $350.',
        ],
        bug: 1,
        fix: 'Want: gym $120 (2 visits).',
        explanation: 'A gym used twice a month isn\'t a must-have.',
      },
      {
        kind: 'typeAnswer',
        prompt: 'If Ada cut every "want" line, how much would she save each month?',
        answers: ['650', '$650'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Should Ada cut every want?',
        options: [
          { text: 'Yes, all of them', why: 'Zero wants is how plans break.' },
          { text: 'No, keep them all', why: 'Some clearly aren\'t worth it to her.' },
          { text: 'Not necessarily: she\'ll choose which wants matter to her (Chapter 3)' },
        ],
        answer: 2,
      },
      {
        kind: 'orderLines',
        prompt: 'Order how to draw your own line.',
        lines: ['List every spending category', 'Find the basic version of each need', 'Place the basic part', 'Place the extra on top', 'Add up the creep'],
      },
    ],
  },
  reflect: {
    prompt: 'Draw your own line: must-have, should-have, nice-to-have, want. Which column surprises you most?',
    starters: ['Must-have:...', 'Want:...', 'The surprise:...'],
  },
  deepen: {
    title: 'Revisit the line',
    summary: 'Ada\'s line v1 is a snapshot. Over the next four chapters it changes as she decides what she values and what she\'ll cut. Draw yours today, and redraw it after the course.',
  },
  notes: 'Ada\'s line v1 (fictional, monthly $). Family support $400 and art class $150 are new detail consistent with Ada\'s character; utilities/data $350.',
};

export default lesson;

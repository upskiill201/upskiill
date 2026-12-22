import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 9. Tap to explore: Ada's line v2. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: 'Ada\'s line v2: the first $650',
  summary: 'Two weeks in. Ada redraws her line with the first cuts made. Tap through what moved, what stayed, and how far she\'s come.',
  minutes: 11,
  outcomes: [
    'Read an updated need–want line',
    'See the effect of cutting in the right order',
    'Update your own line',
  ],
  learn: [
    {
      kind: 'explore',
      title: 'Ada\'s line v2 (two weeks in)',
      text: 'MUST-HAVE: Food (cooking with Naomi) $700. Transport (bus, plus rides at night and in rain) $550. Utilities and data $350. Family support $400. SHOULD-HAVE: Weekend art class $150, protected. Laptop fix $400, once. WANT: Phone instalment $200 (9 months left). CUT: Gym $120. Extra subscriptions $80. Daily delivery. SAVING: $850 a month (was $200). MEXICO TARGET: $1,500 a month. STILL TO FIND: $650.',
      hotspots: [
        { phrase: 'Food (cooking with Naomi) $700', note: 'The Sunday cook-up. Down $250, and Friday dinner out survived.' },
        { phrase: 'Transport (bus, plus rides at night and in rain) $550', note: 'The four questions kept the safety rides and cut the sunny-morning ones. Down $200.' },
        { phrase: 'Weekend art class $150, protected', note: 'Never on the cut list. The thing she loves most.' },
        { phrase: 'Laptop fix $400, once', note: 'A later need handled with a cheap fix instead of a $9,000 laptop.' },
        { phrase: 'Phone instalment $200 (9 months left)', note: 'Fixed for now. The end date is in her calendar.' },
        { phrase: 'SAVING: $850 a month', note: '$200 + 650 of cuts. Four times what she was saving two weeks ago.' },
        { phrase: 'STILL TO FIND: $650', note: 'The easy cuts are done. The rest needs harder questions: what does Ada actually value?' },
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Redraw your line after every round of changes. Seeing the saving grow is what keeps you going.',
    },
  ],
  apply: {
    scenario: 'Reading line v2.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'Saving $200 + cuts $650. What\'s Ada saving now?',
        answers: ['850', '$850'],
        placeholder: 'A number',
      },
      {
        kind: 'typeAnswer',
        prompt: 'Target $1,500 a month, saving $850. How much is still to find?',
        answers: ['650', '$650'],
        placeholder: 'A number',
      },
      {
        kind: 'sortGroups',
        prompt: 'Cut, protected, or fixed for now?',
        groups: ['Cut', 'Protected', 'Fixed for now'],
        items: [
          { text: 'Gym', group: 0 },
          { text: 'Art class', group: 1 },
          { text: 'Phone instalment', group: 2 },
          { text: 'Extra subscriptions', group: 0 },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each change to the lesson behind it.',
        pairs: [
          ['Gym and subscriptions cut', 'The first cut'],
          ['Safety rides kept', 'Four questions'],
          ['Cook-up with Naomi', 'A week of food, two ways'],
          ['Laptop fix, not a new one', 'Need it, or need it now?'],
        ],
      },
      {
        kind: 'mcq',
        prompt: 'How many times more is Ada saving than two weeks ago?',
        options: [
          { text: 'About four times' },
          { text: 'Twice', why: '850 ÷ 200 ≈ 4.' },
          { text: 'The same', why: 'Up from 200 to 850.' },
        ],
        answer: 0,
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'The easy cuts are done. Where does the last $650 come from?',
        prompt: 'Lucía\'s best reply?',
        options: [
          { text: 'Cut the art class.', why: 'Still protected.' },
          { text: 'From knowing what you really value. Next we look at what matters to you, and what you\'re spending on that doesn\'t.' },
          { text: 'A loan.', why: 'Never for a trip.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'Line v2 in one line.',
        template: 'Cut the [[1]], kept the safety [[2]], protected the art [[3]].',
        blanks: [['gym'], ['rides'], ['class']],
        distractors: ['bus', 'phone'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line on a copy of v2 is wrong?',
        lines: [
          'Food: $700.',
          'Transport: $550.',
          'Saving: $1,500.',
          'Still to find: $650.',
        ],
        bug: 2,
        fix: 'Saving: $850.',
        explanation: 'If she were saving $1,500 there\'d be nothing left to find.',
      },
      {
        kind: 'typeAnswer',
        prompt: 'At $850 a month for 6 months, how much would Ada have?',
        answers: ['5100', '5,100', '$5,100', '$5100'],
        placeholder: 'A number',
      },
      {
        kind: 'orderLines',
        prompt: 'Order Ada\'s line so far.',
        lines: ['v1: where the raise went', 'v2: the first $650', 'Next: what Ada really values'],
      },
    ],
  },
  reflect: {
    prompt: 'Redraw your line with one change you\'ve made. How much has it freed?',
    starters: ['I changed...', 'It freed...'],
  },
  deepen: {
    title: 'Momentum',
    summary: 'Ada found $650 in two weeks with changes she barely feels. That\'s why easy cuts come first: the progress makes the harder decisions in Chapter 3 feel worth facing.',
  },
  notes: 'Ada\'s line v2 per running numbers: saving 85,000; still to find 65,000.',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 9. Tap to explore: Ada's line v5. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: 'Ada\'s line v5: on purpose',
  summary: 'The final version of Ada\'s line, the one pinned to her fridge with the Nopal magnet. Tap through a spending plan that finally sounds like her.',
  minutes: 11,
  outcomes: [
    'Read a complete values-based spending plan',
    'See every chapter\'s tool in one place',
    'Write your own final line',
  ],
  learn: [
    {
      kind: 'explore',
      title: 'Ada\'s line v5',
      text: 'BASE (protected): Food $700. Transport $450. Utilities and data $300. Rent savings $550. FAMILY: Support $400. Family line $200. GROWTH: Art class $150. Course $100. Laptop fund $500. ADVENTURE: Car fund $500. Next trip $300. CONNECTION: Friday dinners $320. GIVING: Church $200. SECURITY: Emergency fund $130. CHECKS: 15 minutes on the 1st. Next raise: half to goals. Freelance: 50, 25, 25.',
      hotspots: [
        { phrase: 'BASE (protected)', note: 'Must-haves at their basic versions. These never flex.' },
        { phrase: 'Transport $450', note: 'Bus on dry days, rides at night and in rain. Down from $750.' },
        { phrase: 'Family line $200', note: 'New after the freezer: family help, planned instead of panicked.' },
        { phrase: 'Art class $150', note: 'Never cut. Generous where it matters.' },
        { phrase: 'Car fund $500', note: '"Not now" became a real goal with a number and a date.' },
        { phrase: 'Friday dinners $320', note: 'Joy per dollar: 9 out of 10. Protected.' },
        { phrase: 'Next raise: half to goals.', note: 'The creep lesson from Chapter 1, turned into a rule.' },
        { phrase: 'Freelance: 50, 25, 25.', note: 'Extra income gets a job before it lands.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Your final line: a protected base, your values in order with amounts, security, and the rules that keep it going.',
    },
  ],
  apply: {
    scenario: 'Reading line v5.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'Base: 700 + 450 + 300 + 550. Total?',
        answers: ['2000', '2,000', '$2,000', '$2000'],
        placeholder: 'A number',
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each part of v5 to its chapter.',
        pairs: [
          ['Base at basic versions', 'Ch 2: the space between'],
          ['Values with amounts', 'Ch 3: what matters'],
          ['Car fund', 'Ch 4: hard choices'],
          ['Family line', 'Ch 5: choosing on purpose'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'Which value does each line serve?',
        groups: ['Family', 'Growth', 'Adventure'],
        items: [
          { text: 'Family line', group: 0 },
          { text: 'Laptop fund', group: 1 },
          { text: 'Car fund', group: 2 },
          { text: 'Course', group: 1 },
        ],
      },
      {
        kind: 'mcq',
        prompt: 'Which rule stops the next raise from vanishing?',
        options: [
          { text: 'Freelance: 50, 25, 25', why: 'That\'s for freelance income.' },
          { text: 'Next raise: half to goals' },
          { text: 'Checks on the 1st', why: 'Helpful, but the raise rule is the one.' },
        ],
        answer: 1,
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'v1 was "where did my money go?". v5 is "this is where it goes."',
        prompt: 'Lucía\'s best reply?',
        options: [
          { text: 'Same thing really.', why: 'Opposite things.' },
          { text: 'Start again at v1.', why: 'She\'s done the work.' },
          { text: 'And every line has a reason you care about. That\'s the whole course in one sentence.' },
        ],
        answer: 2,
      },
      {
        kind: 'fillBlank',
        prompt: 'The final line.',
        template: 'A protected [[1]], values in [[2]], security, and the [[3]] that keep it going.',
        blanks: [['base'], ['order'], ['rules']],
        distractors: ['loan', 'secret'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line on a copy of v5 is wrong?',
        lines: [
          'Art class $150.',
          'Friday dinners $320.',
          'Gym $120 (2 visits).',
        ],
        bug: 2,
        fix: 'Gym cancelled; Saturday runs with Naomi.',
        explanation: 'The gym was cut in Chapter 2.',
      },
      {
        kind: 'typeAnswer',
        prompt: 'Family: support $400 + family line $200. Total?',
        answers: ['600', '$600'],
        placeholder: 'A number',
      },
      {
        kind: 'orderLines',
        prompt: 'Order the five versions of Ada\'s line.',
        lines: ['v1: where the raise went', 'v2: the first $650', 'v3: the values map', 'v4: the hard choices', 'v5: on purpose'],
      },
      {
        kind: 'mcq',
        prompt: 'What makes v5 different from all the others?',
        options: [
          { text: 'It\'s a plan for life, with rules for raises and extra income, not just a fix for one goal' },
          { text: 'It has the most cuts', why: 'It\'s about direction, not cuts.' },
          { text: 'Nothing', why: 'It\'s built to last.' },
        ],
        answer: 0,
      },
    ],
  },
  reflect: {
    prompt: 'Write your own line v5: base, values with amounts, security and your rules.',
    starters: ['Base:...', 'Values:...', 'Rules:...'],
  },
  deepen: {
    title: 'Pin it',
    summary: 'Ada\'s line lives on her fridge and in her phone notes. Somewhere you see it every week is enough. A plan you can see is a plan you follow.',
  },
  notes: 'Line v5 (fictional): base 200,000 (food 70, transport 45, utilities/data 30, rent savings 55); family 60; growth 75; adventure 80; connection 32; giving 20; security 13 → 480,000.',
};

export default lesson;

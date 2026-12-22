import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 10. Unit Challenge: build the month. Cliffhanger: Fort Collins. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: 'Challenge: build the month',
  summary: 'Emma\'s cousin Anika starts at STATE next semester and begs Niko for "the sheet". Build her budget from scratch with everything from Chapter 3. Meanwhile, Niko\'s week 1 goes perfectly. Until Max makes an announcement.',
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: ['Build a full zero-based budget for someone else', 'Use 50/30/20, weekly money and a cushion together'],
  learn: [
    {
      kind: 'story',
      title: 'Week 1',
      beats: [
        { speaker: 'narrator', text: 'Sunday night, end of week 1. Niko checks: $14 of his $205 left. Savings untouched. Surprises untouched.' },
        { speaker: 'kofi', text: 'It worked. A whole week. It actually worked.' },
        { speaker: 'efua', text: 'Good. My cousin Anika is starting here next semester. Her mum sends $1,200. She wants "Niko\'s sheet". Help me build hers?' },
        { speaker: 'narrator', text: 'Then the door bangs open. Max, grinning, holding up his phone.' },
        { speaker: 'yaw', text: 'Gentlemen! And Emma. My birthday is next Saturday. We\'re going to FORT COLLINS. Beach, castle, the works. Only $250 each. Who\'s in?' },
        { speaker: 'kofi', text: '...$250.' },
        { speaker: 'tey', text: 'That\'s Chapter 3: every dollar gets a job, savings first, spend weekly, plan honestly. But plans meet life. Chapter 4: when life happens. First, help Anika.' },
      ],
    },
  ],
  apply: {
    scenario: 'Chapter 3 challenge: Anika\'s first budget ($1,200 a month).',
    items: [
      {
        kind: 'orderLines',
        prompt: 'Order the steps for Anika\'s budget.',
        lines: ['Write her income: $1,200', 'List fixed costs', 'Set savings and surprises', 'Plan weekly and monthly lines', 'Check it equals zero'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Anika\'s fixed costs: data $70, dues $20, toiletries $40. Total?',
        answers: ['130', '$130'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'What should Anika\'s savings be?',
        options: [
          { text: 'Whatever is left at the end of the month', why: 'Leftovers rarely survive. Decide it first.' },
          { text: 'A set amount decided first, even if it\'s small, like $100' },
          { text: 'Nothing until she earns more', why: 'The habit matters more than the size.' },
        ],
        answer: 1,
      },
      {
        kind: 'typeAnswer',
        prompt: '$1,200 − fixed $130 − savings $100 − surprises $120. What\'s left for weekly and monthly lines?',
        answers: ['850', '$850'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Anika plans $700 of weekly money for 4 weeks. Per week?',
        options: [
          { text: '$175' },
          { text: '$170', why: '700 ÷ 4 = 175.' },
          { text: '$200', why: 'That would be $800.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: '$850 − $700 weekly. How much is left for monthly lines (school, haircut)?',
        answers: ['150', '$150'],
        placeholder: 'A number',
      },
      {
        kind: 'findBug',
        prompt: 'Anika\'s draft. Which line will cause trouble?',
        lines: [
          'Income: $1,200.',
          'Fixed: $130. Savings: $100. Surprises: $120.',
          'Weekly: $175 x 4. Fun included: $0.',
          'Monthly: $150. Left: $0.',
        ],
        bug: 2,
        fix: 'Weekly: $175 x 4, including $20 fun.',
        explanation: 'Zero fun is the classic too-tight budget. A small fun line protects the rest.',
      },
      {
        kind: 'sortGroups',
        prompt: 'Which Chapter 3 idea is each?',
        groups: ['Zero-based', 'Planning fallacy fix', 'Weekly money'],
        items: [
          { text: 'Left without a job: $0', group: 0 },
          { text: 'Surprises line', group: 1 },
          { text: 'Move $175 every Sunday', group: 2 },
          { text: 'Use last month\'s real numbers', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'efua',
        message: 'Anika\'s needs come to about 60% of her money. Is that a problem?',
        prompt: 'Niko\'s best reply?',
        options: [
          { text: 'Yes, she has to get it to 50%.', why: 'On a small income, needs are often over half. That\'s normal.' },
          { text: 'Normal on a small income. Needs first at their real size, keep some savings, keep wants small.' },
          { text: 'She should skip savings then.', why: 'Keep some savings. The habit counts.' },
        ],
        answer: 1,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each Chapter 3 idea to its one-liner.',
        pairs: [
          ['Zero-based budget', 'Every dollar gets a job'],
          ['50/30/20', 'A health check, not a law'],
          ['Weekly money', 'Monthly in, weekly out'],
          ['Too-tight plan', 'Cut what you\'d bet on'],
        ],
      },
      {
        kind: 'mcq',
        prompt: 'Max\'s Fort Collins trip costs $250. Niko\'s fun line is $30 a week. What does that tell him?',
        options: [
          { text: 'It fits easily', why: '$250 is more than eight weeks of fun money.' },
          { text: 'He can never go', why: 'Not necessarily. Chapter 4 looks at ways to make it work, or not.' },
          { text: 'It doesn\'t fit his fun line, so going would mean changing the plan on purpose' },
        ],
        answer: 2,
      },
      {
        kind: 'fillBlank',
        prompt: 'Chapter 3 in one line.',
        template: 'Every dollar gets a [[1]], savings come [[2]], and you spend [[3]].',
        blanks: [['job'], ['first'], ['weekly']],
        distractors: ['last', 'daily'],
      },
    ],
  },
  reflect: {
    prompt: 'Who in your life could use "the sheet"? What would you tell them first?',
    starters: ['I\'d help...', 'The first thing I\'d tell them is...'],
  },
  notes: 'Chapter 3 challenge. Abena (Emma\'s cousin, narrated; mentioned only). Her budget (fictional): 1,200 = fixed 130 + savings 100 + surprises 120 + weekly 700 (175/wk incl. fun) + monthly 150. Cliffhanger: Max\'s birthday trip to Cape Coast, $250 each (Chapter 4 L1).',
};

export default lesson;

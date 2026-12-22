import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 6. Before/After: saving by hand vs automatic. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: 'By hand vs automatic',
  summary: 'Miracle\'s old system: 13%, by hand, when she remembered. Her new one: 20%, automatic, on payday. Same person, same salary. Side by side, over a year.',
  minutes: 11,
  outcomes: [
    'Compare saving by hand with saving automatically',
    'See how small "missed months" add up',
    'Set up long-term saving that runs on its own',
  ],
  learn: [
    {
      kind: 'compare',
      title: 'A year of saving, two ways',
      before: {
        label: 'Old system: by hand',
        text: 'Plan: 13% ($1,200) "when I remember"\nMonths she remembered: 8 of 12\nMonths she moved less "just this once": 3\nSaved in the year: about $8,500\nWhere: one savings account, mixed with emergency money\nLong-term investing: none',
      },
      after: {
        label: 'New system: automatic',
        text: 'Plan: 20% ($1,800) on payday, every month\nMonths missed: 0\nSplit: $500 extra pension, $1,300 long-term pot\nSaved in the year: $21,600\nEmergency fund: separate, full at 3 months\nDecisions needed each month: none',
      },
      notes: [
        'The amount went up, but the bigger change is reliability: 12 months out of 12.',
        'By hand, every month is a vote that "now" can win. Automatic means no vote.',
        'Separate pots stop long-term money being used for emergencies.',
        'Over a year, the gap is more than $13,000, before any growth.',
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Automate long-term saving on payday into separate pots. Reliability beats good intentions.',
    },
  ],
  apply: {
    scenario: 'A year, two ways.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: '$1,800 a month for 12 months. How much saved?',
        answers: ['21600', '21,600', '$21,600', '$21600'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Old system: about $8,500. New: $21,600. What\'s the gap?',
        options: [
          { text: 'About $13,100' },
          { text: 'About $8,500', why: 'That\'s the old total.' },
          { text: 'About $21,600', why: 'That\'s the new total.' },
        ],
        answer: 0,
      },
      {
        kind: 'sortGroups',
        prompt: 'Old system or new?',
        groups: ['Old', 'New'],
        items: [
          { text: 'Saves when she remembers', group: 0 },
          { text: 'Moves on payday automatically', group: 1 },
          { text: 'Long-term money mixed with emergency money', group: 0 },
          { text: 'Separate named pots', group: 1 },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each part of the new $1,800 to its pot.',
        pairs: [
          ['$500', 'Extra pension contribution'],
          ['$1,300', 'Long-term pot'],
          ['$0 a month (already full)', 'Emergency fund'],
        ],
      },
      {
        kind: 'chatReply',
        from: 'halima',
        message: 'I remember to save most months. Isn\'t that good enough?',
        prompt: 'Miracle\'s best reply?',
        options: [
          { text: 'Yes, that\'s fine.', why: 'Missed months add up.' },
          { text: 'Most months isn\'t every month. I missed four last year. Automatic doesn\'t forget, and you\'ll never notice it leaving.' },
          { text: 'Stop saving.', why: 'The opposite.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'The lesson.',
        template: '[[1]] beats good [[2]].',
        blanks: [['Reliability'], ['intentions']],
        distractors: ['Luck', 'salaries'],
      },
      {
        kind: 'findBug',
        prompt: 'Which part of this set-up weakens it?',
        lines: [
          'Transfer on payday.',
          'Separate long-term pot.',
          'I\'ll pause it whenever money feels tight.',
        ],
        bug: 2,
        fix: 'Pause only for a real emergency, and restart the next month.',
        explanation: '"Whenever money feels tight" brings back the monthly vote.',
      },
      {
        kind: 'typeAnswer',
        prompt: 'Old plan $1,200 × 12 would be $14,400. She actually saved about $8,500. How much did forgetting and "just this once" cost?',
        answers: ['5900', '5,900', '$5,900', '$5900'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Why keep the emergency fund separate from long-term money?',
        options: [
          { text: 'Banks require it', why: 'It\'s for protection.' },
          { text: 'No reason', why: 'Mixing them is how long-term money disappears.' },
          { text: 'So long-term money isn\'t used for emergencies or everyday shortfalls' },
        ],
        answer: 2,
      },
      {
        kind: 'orderLines',
        prompt: 'Order Miracle\'s payday.',
        lines: ['Salary arrives', 'Pension contributions taken by payroll', 'Extra pension transfer', 'Long-term pot transfer', 'Spend the rest'],
      },
    ],
  },
  reflect: {
    prompt: 'How many months last year did you save what you meant to? What would automatic saving change?',
    starters: ['I saved in... months', 'Automatic would...'],
  },
  deepen: {
    title: 'Set it and check it',
    summary: 'Automatic doesn\'t mean forgotten. Check twice a year that transfers are running and pots are where you expect. Miracle\'s pension shows why.',
  },
  notes: 'Running numbers: new system 180,000/month = 50,000 voluntary pension + 130,000 long-term pot. Old system (fictional) ~850,000/yr.',
};

export default lesson;

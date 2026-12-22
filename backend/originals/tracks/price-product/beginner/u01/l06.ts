import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 6. Chat with Tey: your time is a cost too. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: 'Your time is a cost too',
  summary: '$3.75 a bag, 20 bags, 12 hours. Tey helps Clinton work out what WashDay pays him per hour, and compares it with the job at the campus library.',
  minutes: 12,
  outcomes: [
    'Work out what your business pays you per hour',
    'Compare it with what your time could earn elsewhere',
    'Work out the margin you need for a fair hourly rate',
  ],
  learn: [
    {
      kind: 'chat',
      turns: [
        { tey: 'Let\'s price Clinton\'s time. 20 bags at $3.75 margin is $75 for the weekend. He worked 12 hours. What\'s that per hour?', replies: ['$6.25 an hour?'] },
        { tey: 'Right. The campus library pays student assistants about $10 an hour, indoors, no hills, no rain. That\'s Clinton\'s "opportunity cost": what his time could earn instead.', replies: ['So WashDay pays less than the library?'] },
        { tey: 'Right now, yes. To earn 10 an hour over 12 hours, he needs $120 from 20 bags: 6 margin a bag, not $3.75.', replies: ['So the price should be...?'] },
        { tey: 'Cost $11.25 plus 6 is $17.25, just to match the library, with no buffer and no profit. That doesn\'t mean customers will pay it. That\'s Chapter 2. But now he knows what "fair to me" looks like.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'remember',
      text: 'If your price doesn\'t pay for your hours, your business is borrowing from you.',
    },
  ],
  apply: {
    scenario: 'What\'s an hour worth?',
    items: [
      {
        kind: 'typeAnswer',
        prompt: '20 bags at $3.75 margin. How much margin for the weekend, in dollars?',
        answers: ['75'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: '$75 for 12 hours. How much per hour?',
        options: [
          { text: '$8.33', why: 'That uses the 5 he thought he kept.' },
          { text: '$10', why: 'That\'s the library job.' },
          { text: '$6.25' },
        ],
        answer: 2,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the number to what it means.',
        pairs: [
          ['$6.25', 'What WashDay pays Clinton an hour'],
          ['$10', 'What the library pays an hour'],
          ['$6', 'Margin per bag to match the library'],
          ['$17.25', 'Price to match the library'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'Part of Clinton\'s time, or not?',
        groups: ['His time', 'Not his time'],
        items: [
          { text: 'Cycling to pickups', group: 0 },
          { text: 'Answering WhatsApp orders', group: 0 },
          { text: 'Mama Rose washing', group: 1 },
          { text: 'Chasing a late payment', group: 0 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'I\'d earn more at the library. Should I just quit WashDay?',
        prompt: "Miracle's best reply?",
        options: [
          { text: 'Yes, quit today.', why: 'Demand is strong; the price is what\'s wrong.' },
          { text: 'Not yet: the problem is the price, not the business. Students value it. Find out what it\'s worth to them before you decide.' },
          { text: 'Work more hours to earn more.', why: 'More hours at $6.25 an hour doesn\'t fix the rate.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'Opportunity cost.',
        template: 'What your [[1]] could earn [[2]].',
        blanks: [['time'], ['instead', 'elsewhere']],
        distractors: ['bike', 'never'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'To earn $10 an hour for 12 hours from 20 bags, what margin per bag is needed, in dollars?',
        answers: ['6'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Why is $17.25 not automatically the right price?',
        options: [
          { text: 'It\'s too low to ever work', why: 'It might be fine; it hasn\'t been tested.' },
          { text: 'Prices must end in 00', why: 'Rounding is a detail; value is the point.' },
          { text: 'It only covers costs and his time; customers\' view of the value hasn\'t been checked' },
        ],
        answer: 2,
      },
      {
        kind: 'findBug',
        prompt: 'Which line of Clinton\'s reasoning ignores his time?',
        lines: [
          'Each bag leaves $3.75.',
          'A weekend takes 12 hours.',
          'So the business is profitable, because $3.75 is more than zero.',
          'The library pays 10 an hour.',
        ],
        bug: 2,
        fix: 'At $6.25 an hour, it pays less than the library.',
        explanation: '"More than zero" ignores what his hours could earn.',
      },
      {
        kind: 'orderLines',
        prompt: 'Order the steps to price your own time.',
        lines: ['Count your hours', 'Work out what you earn per hour', 'Compare with what your time could earn elsewhere', 'Work out the margin you\'d need'],
      },
    ],
  },
  reflect: {
    prompt: 'How many hours does one sale of yours take? What does your price pay you per hour?',
    starters: ['One sale takes...', 'Per hour I earn...'],
  },
  deepen: {
    title: 'Opportunity cost',
    summary: 'Economists call it opportunity cost: the value of the best thing you gave up. For a student founder, it might be a campus job, or study time before exams.',
  },
  notes: 'Fictional: 20 bags × 3.75 = $75 for 12 hours = $6.25/hour; campus library assistant ~$10/hour (fictional); $6 margin needed; 11.25 + 6 = $17.25.',
};

export default lesson;

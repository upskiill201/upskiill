import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 10 — Checkpoint 2. Reviews lessons 6–9: powers, round(), floats, cents. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: 'Checkpoint: cents, not crumbs',
  summary: 'The tracker now stores every amount in cents. Kira runs her own check against the bank statement and it balances to the last cent. Quick check before running totals.',
  minutes: 12,
  milestone: 'CHECKPOINT',
  outcomes: ['Use **, round() and cents maths without notes', 'Explain why floats can be slightly off'],
  learn: [
    {
      kind: 'story',
      title: 'The bank statement',
      beats: [
        { speaker: 'narrator', text: 'Kira lays the bank statement next to Ada\'s phone. She ticks off each payment. Every cent matches.' },
        { speaker: 'narrator', text: 'Kira: "In fifteen years, this is the first club I\'ve seen that balances."' },
      ],
    },
  ],
  apply: {
    scenario: 'Checkpoint 2: powers, rounding and cents.',
    items: [
      {
        kind: 'writeCode',
        prompt: 'Convert $3,300 to cents and split it 7 ways: print each share and what\'s left, in cents',
        starter: 'pot_dollars = 3300\npeople = 7\n',
        solution: 'pot_dollars = 3300\npeople = 7\npot_cents = pot_dollars * 100\nprint(pot_cents // people)\nprint(pot_cents % people)\n',
        hint: 'pot_cents = pot_dollars * 100, then // and %.',
        checks: [{ message: 'Print 47142 then 6', outputEquals: '47142\n6' }],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(round(3.5) + round(2.5))',
        explanation: 'Halves go to the even number: round(3.5) is 4 and round(2.5) is 2.',
        language: 'python',
        options: [
          { text: '7', why: 'round(2.5) is 2, not 3.' },
          { text: '6.0', why: 'round() with no places gives ints.' },
          { text: '6' },
        ],
        answer: 2,
      },
      {
        kind: 'sortGroups',
        prompt: 'True or False?',
        groups: ['True', 'False'],
        items: [
          { text: '0.1 + 0.2 == 0.3', group: 1 },
          { text: '10 + 20 == 30', group: 0 },
          { text: 'round(0.1 + 0.2, 2) == 0.3', group: 0 },
          { text: '2 ** 3 == 6', group: 1 },
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Print the seven-way share in dollars, rounded to 2 places',
        starter: 'pot = 3300\npeople = 7\n',
        solution: 'pot = 3300\npeople = 7\nprint(round(pot / people, 2))\n',
        hint: 'round(pot / people, 2)',
        checks: [{ message: 'Print 471.43', outputEquals: '471.43' }],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the code to its result.',
        pairs: [
          ['4 ** 2', '16'],
          ['round(16.66, 1)', '16.7'],
          ['1700 // 100', '17'],
          ['1650 % 100', '50'],
        ],
      },
      {
        kind: 'findBug',
        prompt: 'Which line could make the books not balance?',
        language: 'python',
        lines: ['share_cents = 30000', 'fee = 0.1 + 0.2', 'pot_cents = share_cents * 11'],
        bug: 1,
        fix: 'fee_cents = 30',
        explanation: 'Floats can be slightly off. Store the fee in whole cents.',
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(2 + 3 ** 2)',
        language: 'python',
        options: [
          { text: '11' },
          { text: '25', why: '** goes first: 3 ** 2 = 9.' },
          { text: '10', why: '3 ** 2 is 9, not 8.' },
        ],
        answer: 0,
      },
      {
        kind: 'writeCode',
        prompt: 'Print 471 dollars 42 cents from 47142 cents',
        starter: 'each_cents = 47142\n',
        solution: 'each_cents = 47142\nprint(f"{each_cents // 100} dollars {each_cents % 100} cents")\n',
        hint: '// 100 for dollars, % 100 for cents.',
        checks: [{ message: 'Print 471 dollars 42 cents', outputEquals: '471 dollars 42 cents' }],
      },
      {
        kind: 'fillBlank',
        prompt: 'Dollars to cents.',
        language: 'python',
        template: 'share_cents = SHARE_DOLLARS [[1]] [[2]]',
        blanks: [['*'], ['100']],
        distractors: ['/', '10'],
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'Kira says the books balance. What made the difference?',
        prompt: "Ada's best answer?",
        options: [
          { text: 'Luck.', why: 'It\'s design, not luck.' },
          { text: 'All the maths is in whole cents, with // and %, so nothing is rounded or lost.' },
          { text: 'Using floats everywhere.', why: 'The opposite.' },
        ],
        answer: 1,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the cents recipe.',
        lines: ['Convert dollars to cents', 'Do all the maths in cents', 'Split with // and %', 'Convert to dollars only to show it'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'What does print(10 ** 2) show?',
        answers: ['100'],
        placeholder: 'Output',
      },
    ],
  },
  reflect: {
    prompt: 'Kira trusts the tracker because it balances against an independent record. What do you check your own records against?',
    starters: ['I check against...', 'It catches...'],
  },
  notes: 'Checkpoint for Chapter 3 lessons 6-9. 33000000 // 7 = 4714285, % 7 = 5; round(330000/7, 2) = 47142.86; round(3.5) + round(2.5) = 4 + 2 = 6; 2 + 3**2 = 11.',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 12 — Percentages and fees: the 5% late fee, in dollars and in cents. */
const lesson: OriginalLesson = {
  key: 'l12',
  title: 'Percentages and fees',
  summary: 'After three late payments in a row, the group agrees a rule: pay after the 25th and you add 5% of the share. Ada has to teach the tracker what "5% of" means.',
  minutes: 11,
  outcomes: [
    'Work out a percentage of an amount',
    'Add a fee to a total',
    'Keep percentage maths exact in cents',
  ],
  learn: [
    {
      kind: 'chat',
      turns: [
        { tey: '"5% of" means 5 out of every 100. So 5% of 300 is 300 * 5 / 100, which is 15.0 dollars. You can also write 300 * 0.05.', replies: ['Which is better?'] },
        { tey: 'Both give 15.0. But 0.05 is a float, with the tiny-error problem from lesson 8. For money, Kira\'s rule wins: work in cents with whole numbers.', replies: ['Show me in cents'] },
        { tey: 'share_cents = 30000. late_fee_cents = share_cents * 5 // 100, which is 1500 cents, exactly $15. Multiply first, then // 100, so nothing is lost.', replies: ['And the total owed?'] },
        { tey: 'owed_cents = share_cents + late_fee_cents: 31500 cents, or $315. Name the rate too: LATE_FEE_PERCENT = 5. If the group changes the rule, it\'s one line.' },
      ],
    },
    {
      kind: 'tryIt',
      title: 'The late fee',
      caption: 'Change LATE_FEE_PERCENT to 10 and run it again.',
      code: 'SHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\n\nlate_fee_cents = SHARE_CENTS * LATE_FEE_PERCENT // 100\nowed_cents = SHARE_CENTS + late_fee_cents\n\nprint(f"Late fee: {late_fee_cents // 100} dollars")\nprint(f"Owed: {owed_cents // 100} dollars")\n',
      challenge: 'What would a 2.5% fee be? (Hint: multiply by 25, then // 1000.)',
    },
  ],
  apply: {
    scenario: 'The 5% late fee.',
    items: [
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(300 * 5 / 100)',
        language: 'python',
        options: [
          { text: '1500.0', why: 'Divide by 100, not 1.' },
          { text: '15.0' },
          { text: '15', why: '/ gives a float.' },
        ],
        answer: 1,
      },
      {
        kind: 'writeCode',
        prompt: 'Work out the 5% late fee in cents and print it',
        starter: 'SHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\n',
        solution: 'SHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\nprint(SHARE_CENTS * LATE_FEE_PERCENT // 100)\n',
        hint: 'SHARE_CENTS * LATE_FEE_PERCENT // 100',
        checks: [
          { message: 'Print 1500', outputEquals: '1500' },
          { message: 'Use the constant for the rate', codeIncludes: 'LATE_FEE_PERCENT' },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the percentage to its amount, on a 300 share.',
        pairs: [
          ['10%', '30'],
          ['5%', '15'],
          ['50%', '150'],
          ['1%', '3'],
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Print what a late payer owes in dollars: the share plus the 5% fee',
        starter: 'SHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\n',
        solution: 'SHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\nowed_cents = SHARE_CENTS + SHARE_CENTS * LATE_FEE_PERCENT // 100\nprint(owed_cents // 100)\n',
        hint: 'Share plus fee, in cents, then // 100 for dollars.',
        checks: [{ message: 'Print 315', outputEquals: '315' }],
      },
      {
        kind: 'findBug',
        prompt: 'Which line gives the wrong 5% fee?',
        language: 'python',
        lines: ['share = 300', 'fee = share * 5 // 100', 'fee = share * 5 / 1000'],
        bug: 2,
        fix: 'fee = share * 5 / 100',
        explanation: 'Per cent means per hundred: divide by 100, not 1000.',
      },
      {
        kind: 'sortGroups',
        prompt: 'Exact in whole cents, or a float?',
        groups: ['Whole cents (int)', 'Float'],
        items: [
          { text: '30000 * 5 // 100', group: 0 },
          { text: '300 * 0.05', group: 1 },
          { text: '30000 * 25 // 1000', group: 0 },
          { text: '300 * 5 / 100', group: 1 },
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'A percentage in whole cents.',
        language: 'python',
        template: 'fee_cents = SHARE_CENTS * LATE_FEE_PERCENT [[1]] 100',
        blanks: [['//']],
        distractors: ['/', '%'],
      },
      {
        kind: 'mcq',
        prompt: 'Why multiply before // 100, not after?',
        options: [
          { text: 'Dividing first could throw away cents before you multiply' },
          { text: 'Python requires it', why: 'Both run. One loses precision.' },
          { text: 'It doesn\'t matter', why: 'With //, the order can change the answer.' },
        ],
        answer: 0,
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'Why make LATE_FEE_PERCENT a constant instead of typing 5?',
        prompt: "Ada's best answer?",
        options: [
          { text: 'Because 5 is unlucky.', why: 'It\'s about readability and change.' },
          { text: 'So the rule is named, and when the group changes it, I change one line.' },
          { text: 'Python needs constants for percentages.', why: 'It doesn\'t. People do.' },
        ],
        answer: 1,
      },
      {
        kind: 'typeAnswer',
        prompt: 'What is 10% of 300? (a whole number)',
        answers: ['30', '30.0', '$30'],
        placeholder: 'A number',
      },
    ],
  },
  reflect: {
    prompt: 'Percentages hide in prices, fees and discounts. Which one do you most want to check next time you pay?',
    starters: ['Next time I pay...', 'I\'ll work out...'],
  },
  deepen: {
    title: 'Percentage change',
    summary: 'A rise from 250 to 300 is (300 - 250) / 250 * 100 = 20%. Try it in the Try it card.',
  },
  notes: '5% of 30000 = 1500; in cents 3000000 * 5 // 100 = 150000; owed 3150000 cents = 31500 dollars. 2.5%: 3000000 * 25 // 1000 = 75000. (30000 - 25000) / 25000 * 100 = 20.0. Late-fee rule is a story decision by the club group.',
};

export default lesson;

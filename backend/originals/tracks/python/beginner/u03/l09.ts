import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 9 — Money in cents: store money as whole cents, split exactly, convert back for display. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: 'Money in cents: whole numbers for exact money',
  summary: 'Kira, who does the office accounts, tells Ada the real trick: "We never store dollars with decimals. We store cents." 100 cents is a dollar, and cents are always whole.',
  minutes: 13,
  outcomes: [
    'Store money as whole cents',
    'Split money exactly with // and %',
    'Turn cents back into dollars and cents for display',
  ],
  learn: [
    {
      kind: 'story',
      title: 'Kira\'s rule',
      beats: [
        { speaker: 'narrator', text: 'Ada shows Kira the 0.30000000000000004 problem. Kira isn\'t surprised.' },
        { speaker: 'narrator', text: '"Every accounting system I\'ve used stores money in the smallest unit. For us that\'s cents. 100 cents to the dollar. No decimals, so nothing to go wrong."' },
        { speaker: 'ada', text: 'So 300 dollars is 30000 cents. And splitting the pot seven ways...' },
        { speaker: 'arjun', text: '(on the call) ...is 330000 cents // 7. Whole cents for everyone, % tells you exactly what\'s left. Banks and payment apps work like this.' },
      ],
      choice: {
        prompt: 'How should the tracker store the share?',
        options: [
          {
            text: 'SHARE_CENTS = 30000, and only convert to dollars when printing.',
            outcome: 'All the maths is with whole numbers. Nothing drifts, every check with == works.',
            best: true,
          },
          {
            text: 'SHARE = 300.00 as a float.',
            outcome: 'Fine until the first awkward split, then the 0.30000000000000004 problem comes back.',
          },
          {
            text: 'As text, "300.00".',
            outcome: 'Then every sum needs a conversion first. Text is for showing, not counting.',
          },
        ],
      },
    },
    {
      kind: 'text',
      html: '<p>The recipe:</p><ol><li><strong>Store cents:</strong> <code>pot_cents = 330000</code> (that\'s $3,300).</li><li><strong>Split with // and %:</strong> <code>pot_cents // 7</code> is 47142 cents each, and <code>pot_cents % 7</code> is 6 cents left over.</li><li><strong>Show as dollars:</strong> <code>47142 // 100</code> is 471 dollars and <code>47142 % 100</code> is 42 cents. Or divide by 100 only at the very end, for display.</li></ol>',
    },
    {
      kind: 'tryIt',
      title: 'The exact seven-way split',
      caption: 'Every number is a whole number until the last line.',
      code: 'pot_cents = 3300 * 100\npeople = 7\n\neach_cents = pot_cents // people\nleft_cents = pot_cents % people\n\nprint(f"Each: {each_cents // 100} dollars {each_cents % 100} cents")\nprint(f"Left over: {left_cents} cents")\n',
      challenge: 'Check it adds up: print(each_cents * people + left_cents == pot_cents).',
    },
  ],
  apply: {
    scenario: 'Kira\'s rule: store cents.',
    items: [
      {
        kind: 'mcq',
        prompt: 'How many cents is $300?',
        options: [
          { text: '30000' },
          { text: '3000', why: 'That\'s ×10. There are 100 cents in a dollar.' },
          { text: '300', why: 'That\'s still dollars.' },
        ],
        answer: 0,
      },
      {
        kind: 'writeCode',
        prompt: 'Convert the share to cents and print it',
        starter: 'SHARE_DOLLARS = 300\n',
        solution: 'SHARE_DOLLARS = 300\nprint(SHARE_DOLLARS * 100)\n',
        hint: 'Multiply by 100.',
        checks: [{ message: 'Print 30000', outputEquals: '30000' }],
      },
      {
        kind: 'writeCode',
        prompt: 'Split 330000 cents between 7: print each share in cents, then the cents left over',
        starter: 'pot_cents = 330000\npeople = 7\n',
        solution: 'pot_cents = 330000\npeople = 7\nprint(pot_cents // people)\nprint(pot_cents % people)\n',
        hint: '// for each share, % for what\'s left.',
        checks: [{ message: 'Print 47142 then 6', outputEquals: '47142\n6' }],
      },
      {
        kind: 'matchPairs',
        prompt: 'each_cents = 47142. Match the code to the result.',
        pairs: [
          ['each_cents // 100', '471 (dollars)'],
          ['each_cents % 100', '42 (cents)'],
          ['each_cents / 100', '471.42'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'Cents (whole) or dollars with decimals?',
        groups: ['Cents, int', 'Dollars, float'],
        items: [
          { text: '30000', group: 0 },
          { text: '300.0', group: 1 },
          { text: '47142', group: 0 },
          { text: '471.42', group: 1 },
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Print 471 dollars 42 cents from each_cents, using // and % by 100',
        starter: 'each_cents = 47142\n',
        solution: 'each_cents = 47142\nprint(f"{each_cents // 100} dollars {each_cents % 100} cents")\n',
        hint: 'f"{each_cents // 100} dollars {each_cents % 100} cents"',
        checks: [{ message: 'Print 471 dollars 42 cents', outputEquals: '471 dollars 42 cents' }],
      },
      {
        kind: 'findBug',
        prompt: 'Which line brings floats back into the maths too early?',
        language: 'python',
        lines: ['pot_cents = 330000', 'each = pot_cents / 100 / 7', 'left = pot_cents % 7'],
        bug: 1,
        fix: 'each = pot_cents // 7',
        explanation: 'Divide by 100 only for display. Keep the maths in whole cents.',
      },
      {
        kind: 'fillBlank',
        prompt: 'The cents rule.',
        template: 'Store money in the [[1]] unit, as [[2]] numbers, and convert only to [[3]] it.',
        blanks: [['smallest'], ['whole'], ['show', 'display', 'print']],
        distractors: ['largest', 'decimal'],
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'So what do we do with the 6 cents left over?',
        prompt: "Kira's rule, via Arjun?",
        options: [
          { text: 'Round it away.', why: 'Then the books don\'t balance.' },
          { text: 'Same as before: the group decides. The point is the program knows it\'s exactly 6 cents.' },
          { text: 'Give it to the bank.', why: 'The bank already has its fee.' },
        ],
        answer: 1,
      },
      {
        kind: 'typeAnswer',
        prompt: 'How many cents are in one dollar?',
        answers: ['100'],
        placeholder: 'A number',
      },
    ],
  },
  reflect: {
    prompt: 'Kira\'s rule came from years of accounting, not from a textbook. What rule have you learned from experience that saves you mistakes?',
    starters: ['My rule is...', 'I learned it when...'],
  },
  deepen: {
    title: 'Python\'s decimal module',
    summary: 'Python also has a Decimal type for exact decimals (from decimal import Decimal). Whole cents is simpler for the club, and it\'s what many payment systems do.',
  },
  notes: '100 cents = 1 dollars (Central Bank of Nigeria). Storing currency as integer minor units is standard practice (e.g. Stripe and Paystack APIs take amounts in the smallest currency unit, such as cents). 33000000 // 7 = 4714285; % 7 = 5 (4714285 * 7 = 32999995). 4714285 // 100 = 47142; % 100 = 85. decimal module: Python docs, decimal — Decimal fixed point and floating point arithmetic.',
};

export default lesson;

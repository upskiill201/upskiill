import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 19 — Reading maths in code: translate formulas into words before trusting them. */
const lesson: OriginalLesson = {
  key: 'l19',
  title: 'Reading maths in code',
  summary: 'The startup\'s app has a fee formula Arjun wrote two years ago. Ada\'s manager asks her to explain it in a meeting. She translates it line by line, into plain English.',
  minutes: 12,
  outcomes: [
    'Read a formula in code out loud, in words',
    'Work out its value by hand',
    'Spot when the words and the maths don\'t match',
  ],
  learn: [
    {
      kind: 'text',
      html: '<p>Arjun\'s formula: <code>fee_cents = max(100, amount_cents * 15 // 1000)</code>. Read it out loud, piece by piece:</p><ul><li><code>amount_cents * 15 // 1000</code>: "15 out of every 1000", so 1.5% of the amount, in whole cents.</li><li><code>max(100, ...)</code>: "whichever is bigger", so the fee is never less than 100 cents ($1).</li></ul><p>In words: <strong>"the fee is 1.5% of the amount, but at least $10."</strong></p>',
    },
    {
      kind: 'text',
      html: '<p>Then <strong>try a number</strong>. For a $300 payment: 30,000 cents × 15 // 1000 = 450 cents, or $4.50. That\'s bigger than $1, so the fee is $4.50. For a $50 payment, 1.5% is $0.75, so the minimum, $1, wins. Reading the formula and testing it with real numbers are how you check that the code says what everyone thinks it says.</p>',
    },
    {
      kind: 'tryIt',
      title: "Arjun's fee formula",
      caption: 'Try amount_dollars = 300, then 50.',
      code: 'amount_dollars = 300\namount_cents = amount_dollars * 100\n\nfee_cents = max(100, amount_cents * 15 // 1000)\n\nprint(f"Fee: ${fee_cents / 100:,.2f}")\n',
      challenge: 'At what amount does the 1.5% fee become bigger than the $1 minimum?',
    },
  ],
  apply: {
    scenario: 'Explaining the fee formula.',
    items: [
      {
        kind: 'mcq',
        prompt: 'What does amount_cents * 15 // 1000 mean in words?',
        options: [
          { text: '15% of the amount', why: '15 out of 1000 is 1.5%, not 15%.' },
          { text: '1.5% of the amount, in whole cents' },
          { text: 'The amount plus 15', why: 'It\'s multiplied by 15, then divided by 1000.' },
        ],
        answer: 1,
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(max(100, 75))',
        language: 'python',
        options: [
          { text: '100' },
          { text: '75', why: 'max() picks the bigger one.' },
          { text: '175', why: 'max() doesn\'t add.' },
        ],
        answer: 0,
      },
      {
        kind: 'writeCode',
        prompt: 'Print the fee in cents for a $300 payment, using the formula',
        starter: 'amount_cents = 30000\n',
        solution: 'amount_cents = 30000\nfee_cents = max(100, amount_cents * 15 // 1000)\nprint(fee_cents)\n',
        hint: 'fee_cents = max(100, amount_cents * 15 // 1000)',
        checks: [
          { message: 'Print 450', outputEquals: '450' },
          { message: 'Use max()', codeIncludes: 'max(' },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the code to its meaning in words.',
        pairs: [
          ['x * 15 // 1000', '1.5% of x'],
          ['max(100, fee)', 'At least 100'],
          ['min(fee, 500)', 'At most 500'],
          ['x // 100', 'Cents to whole dollars'],
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Print the fee in cents for a $50 payment: the minimum should win',
        starter: 'amount_cents = 5000\n',
        solution: 'amount_cents = 5000\nfee_cents = max(100, amount_cents * 15 // 1000)\nprint(fee_cents)\n',
        hint: 'Same formula. 1.5% of 5000 cents is 75, less than 100.',
        checks: [{ message: 'Print 100', outputEquals: '100' }],
      },
      {
        kind: 'sortGroups',
        prompt: 'For which payments does the $1 minimum apply?',
        groups: ['Minimum applies', '1.5% applies'],
        items: [
          { text: '$50', group: 0 },
          { text: '$300', group: 1 },
          { text: '$100', group: 1 },
          { text: '$10', group: 0 },
        ],
      },
      {
        kind: 'findBug',
        prompt: 'The rule is "1.5%, but at least $1". Which line doesn\'t match the words?',
        language: 'python',
        lines: ['fee = max(100, amount_cents * 15 // 1000)', 'fee = min(100, amount_cents * 15 // 1000)'],
        bug: 1,
        fix: 'fee = max(100, amount_cents * 15 // 1000)',
        explanation: 'min() would make $1 the most anyone pays, the opposite of the rule.',
      },
      {
        kind: 'fillBlank',
        prompt: 'Never less than 100 cents.',
        language: 'python',
        template: 'fee_cents = [[1]](100, amount_cents * 15 // 1000)',
        blanks: [['max']],
        distractors: ['min', 'round'],
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'How would you explain my fee formula to someone who doesn\'t code?',
        prompt: "Ada's best answer?",
        options: [
          { text: '"max of 100 and amount times 15 floor 1000."', why: 'That\'s reading the code, not explaining it.' },
          { text: '"It\'s complicated."', why: 'It isn\'t, once it\'s in words.' },
          { text: '"1.5% of the payment, but never less than $1." Then show it with $300 and $50.' },
        ],
        answer: 2,
      },
      {
        kind: 'typeAnswer',
        prompt: 'What does print(min(3, 8)) show?',
        answers: ['3'],
        placeholder: 'Output',
      },
    ],
  },
  reflect: {
    prompt: 'Turning a formula into words is how you check it does what people think. What rule at work or school would you like to see written as a formula?',
    starters: ['I\'d like to see...', 'In words, it is...'],
  },
  deepen: {
    title: 'Comments that explain why',
    summary: 'A good comment above a formula says the rule in words: # 1.5% fee, minimum $1 (bank rule, 2024). Then the next reader doesn\'t have to translate.',
  },
  notes: 'max() and min() built-ins (Python docs, Built-in Functions). 3000000 * 15 // 100000 = 45000 cents = $450; 50000 * 15 // 100000 = 750 < 1000. Crossover: 1.5% of X cents = 1000 → X = 66,667 cents ≈ $666.67. The fee formula is a fictional example from Arjun\'s client work.',
};

export default lesson;

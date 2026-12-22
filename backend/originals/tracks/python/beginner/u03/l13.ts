import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 13 — Formatting money with commas: f"{x:,}" and f"{x:,.2f}". */
const lesson: OriginalLesson = {
  key: 'l13',
  title: 'Formatting money with commas',
  summary: 'Timur squints at 3295 on the screen. "Is that three hundred or three thousand?" Ada adds commas, and the dollar sign, with two characters in an f-string.',
  minutes: 11,
  outcomes: [
    'Add thousands commas with :,',
    'Show money to two decimals with :,.2f',
    'Put a currency sign in front',
  ],
  learn: [
    {
      kind: 'compare',
      title: 'Before and after',
      before: {
        label: 'f"{payout}"',
        text: '3295 and 471.42857142857144. Count the digits to read them.',
      },
      after: {
        label: 'f"${payout:,}"',
        text: '$3,295 and $471.43. Readable at a glance.',
      },
      notes: [
        'After the value, :, adds a comma every three digits: f"{3295:,}" is 3,295.',
        ':,.2f adds commas and shows exactly two decimals: f"{471.42857142857144:,.2f}" is 471.43.',
        'The $ is just text before the braces. It\'s for showing only: keep the maths in cents.',
      ],
    },
    {
      kind: 'tryIt',
      title: 'Money that reads well',
      caption: 'The same numbers, raw and formatted.',
      code: 'payout = 3295\nseven_way = 3300 / 7\n\nprint(payout, seven_way)\nprint(f"${payout:,}")\nprint(f"${seven_way:,.2f}")\n',
      challenge: 'Format 2 ** 20 with commas.',
    },
  ],
  apply: {
    scenario: 'Making money readable.',
    items: [
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(f"{3300:,}")',
        language: 'python',
        options: [
          { text: '3300', why: ':, adds the comma.' },
          { text: '33,00', why: 'Python groups in threes.' },
          { text: '3,300' },
        ],
        answer: 2,
      },
      {
        kind: 'writeCode',
        prompt: 'Print the payout with commas: 3,295',
        starter: 'payout = 3295\n',
        solution: 'payout = 3295\nprint(f"{payout:,}")\n',
        hint: 'f"{payout:,}"',
        checks: [
          { message: 'Print 3,295', outputEquals: '3,295' },
          { message: 'Use :, in the f-string', codeIncludes: ':,' },
        ],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(f"{1500:,.2f}")',
        language: 'python',
        options: [
          { text: '1,500.00' },
          { text: '1500.00', why: 'The comma in :, adds the thousands separator.' },
          { text: '1,500', why: '.2f adds two decimals.' },
        ],
        answer: 0,
      },
      {
        kind: 'writeCode',
        prompt: 'Print the seven-way share with commas and 2 decimals: 471.43',
        starter: 'share = 3300 / 7\n',
        solution: 'share = 3300 / 7\nprint(f"{share:,.2f}")\n',
        hint: 'f"{share:,.2f}"',
        checks: [{ message: 'Print 471.43', outputEquals: '471.43' }],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the format to the output for 1234567.891.',
        pairs: [
          [':,', '1,234,567.891'],
          [':,.2f', '1,234,567.89'],
          [':.0f', '1234568'],
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'Show the pot as $3,300.',
        language: 'python',
        template: 'print(f"${pot[[1]]}")',
        blanks: [[':,']],
        distractors: [',:', ':.2'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line prints the raw number, with no commas?',
        language: 'python',
        lines: ['print(f"${pot:,}")', 'print(f"${pot}")', 'print(f"${pot:,.2f}")'],
        bug: 1,
        fix: 'print(f"${pot:,}")',
        explanation: 'No format code after the value, so no commas.',
      },
      {
        kind: 'writeCode',
        prompt: 'The payout is stored in cents. Show it as dollars with commas: 3,295',
        starter: 'payout_cents = 329500\n',
        solution: 'payout_cents = 329500\nprint(f"{payout_cents // 100:,}")\n',
        hint: 'Convert to dollars with // 100 inside the braces, then :,',
        checks: [
          { message: 'Print 3,295', outputEquals: '3,295' },
          { message: 'Convert from cents', codeIncludes: '// 100' },
        ],
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'Should I store the payout as "$3,295" so it\'s always formatted?',
        prompt: "Arjun's best reply?",
        options: [
          { text: 'Yes, saves time.', why: 'Then every sum needs converting back.' },
          { text: 'No: store numbers for maths, format only when you print. Text can\'t be added up.' },
          { text: 'Store both.', why: 'Two copies drift apart. Format when showing.' },
        ],
        answer: 1,
      },
      {
        kind: 'typeAnswer',
        prompt: 'What does print(f"{1000000:,}") show?',
        answers: ['1,000,000'],
        placeholder: 'Output',
      },
    ],
  },
  reflect: {
    prompt: 'Formatting changes how a number looks, not what it is. Where has a badly formatted number confused you?',
    starters: ['I misread...', 'Commas would have...'],
  },
  deepen: {
    title: 'Other ways to group',
    summary: ':_ uses underscores instead of commas: f"{3300:_}" is 3_300. Python also lets you write 3_300 in code, to make long numbers readable.',
  },
  notes: 'Thousands separator option "," in format specs: PEP 378. "_" option and underscores in numeric literals: PEP 515 (Python 3.6). f"{330000/7:,.2f}" = "47,142.86"; f"{1234567.891:,}" = "1,234,567.891"; f"{1234567.891:.0f}" = "1234568".',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 20 — Chapter Challenge. Climax: the payout calculator matches the notebook to the last cent. */
const lesson: OriginalLesson = {
  key: 'l20',
  title: 'Chapter Challenge: Club Tracker v0.2',
  summary: 'Pay day. Kira reads the notebook, Ada reads the tracker, and they match to the last cent. Build the v0.2 payout screen: everything from Chapter 3, harder.',
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: ['Build a money calculator that is exact to the cent', 'Use everything from Chapter 3 together'],
  learn: [
    {
      kind: 'story',
      title: 'Pay day, the 25th',
      beats: [
        { speaker: 'narrator', text: 'Eleven colleagues around a desk. Kira holds the old notebook; Ada holds her phone.' },
        { speaker: 'narrator', text: 'Kira reads: "Shares, 3,300. Late fees, 30. Bank fee, 5." Ada presses Run. $3,325. Kira turns the notebook round to show the same number.' },
        { speaker: 'narrator', text: 'Timur, who started all this by insisting he\'d paid in March, applauds.' },
        { speaker: 'arjun', text: '(on the call) Version 0.2. It does the money properly now.' },
        { speaker: 'tey', text: 'Your turn: build v0.2, then prove it\'s right.' },
      ],
    },
  ],
  apply: {
    scenario: 'Chapter Challenge: Club Tracker v0.2.',
    items: [
      {
        kind: 'writeCode',
        prompt: 'Build the v0.2 payout screen',
        starter:
          'MEMBERS = 11\nSHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\nlate_payers = 2\nBANK_FEE_CENTS = 500\n# Work out, all in cents:\n#   shares_cents, late_fees_cents, payout_cents\n# Then print, in this order:\n#   OFFICE CLUB v0.2\n#   Shares: $3,300\n#   Late fees: $30\n#   Payout: $3,325\n',
        solution:
          'MEMBERS = 11\nSHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\nlate_payers = 2\nBANK_FEE_CENTS = 500\nshares_cents = MEMBERS * SHARE_CENTS\nlate_fees_cents = late_payers * SHARE_CENTS * LATE_FEE_PERCENT // 100\npayout_cents = shares_cents + late_fees_cents - BANK_FEE_CENTS\nprint("OFFICE CLUB v0.2")\nprint(f"Shares: ${shares_cents // 100:,}")\nprint(f"Late fees: ${late_fees_cents // 100:,}")\nprint(f"Payout: ${payout_cents // 100:,}")\n',
        hint: 'Three steps in cents, then four prints. Format with // 100 and :,',
        checks: [
          { message: 'Print the screen exactly, in order', outputEquals: 'OFFICE CLUB v0.2\nShares: $3,300\nLate fees: $30\nPayout: $3,325' },
          { message: 'Keep the payout in cents', expr: 'payout_cents == 332500' },
          { message: 'Use the LATE_FEE_PERCENT constant', codeIncludes: 'LATE_FEE_PERCENT' },
        ],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(332500 // 100 % 1000)',
        language: 'python',
        options: [
          { text: '3325', why: '% 1000 keeps only the last three digits.' },
          { text: '0', why: '3325 % 1000 is 325.' },
          { text: '325' },
        ],
        answer: 2,
      },
      {
        kind: 'writeCode',
        prompt: 'Split the payout between 8 people in cents, and prove it adds back up',
        starter: 'payout_cents = 332500\npeople = 8\n',
        solution: 'payout_cents = 332500\npeople = 8\neach_cents = payout_cents // people\nleft_cents = payout_cents % people\nprint(each_cents, left_cents)\nprint(each_cents * people + left_cents == payout_cents)\n',
        hint: '// and %, then the golden check with ==.',
        checks: [{ message: 'Print 41562 4, then True', outputEquals: '41562 4\nTrue' }],
      },
      {
        kind: 'writeCode',
        prompt: 'Fix every bug in this draft',
        starter: 'share = "300"\nmembers = 11\npot = members * share\npot =+ 30\nprint(f"Pot: {pot}")\n',
        solution: 'share = 300\nmembers = 11\npot = members * share\npot += 30\nprint(f"Pot: {pot:,}")\n',
        hint: 'A number in quotes, a backwards +=, and the pot should show commas.',
        checks: [{ message: 'Print Pot: 3,330', outputEquals: 'Pot: 3,330' }],
      },
      {
        kind: 'sortGroups',
        prompt: 'Which operator does the job?',
        groups: ['//', '%', '**'],
        items: [
          { text: 'Whole dollars each', group: 0 },
          { text: 'What\'s left over', group: 1 },
          { text: 'How fast a chain grows', group: 2 },
          { text: 'Cents to whole dollars', group: 0 },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each idea to its lesson.',
        pairs: [
          ['0.1 + 0.2 isn\'t 0.3', 'Floats are approximate'],
          ['Store cents', 'Exact money'],
          ['round(2.5) is 2', 'Banker\'s rounding'],
          ['f"{x:,}"', 'Readable money'],
        ],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(f"{30000 * 5 // 100 // 100:,}")',
        language: 'python',
        options: [
          { text: '1,500', why: 'That\'s still cents. The second // 100 turns it into dollars.' },
          { text: '15' },
          { text: '150,000', why: 'Divide by 100 twice: 150000 → 1500 → 15.' },
        ],
        answer: 1,
      },
      {
        kind: 'findBug',
        prompt: 'Which line breaks Kira\'s cents rule?',
        language: 'python',
        lines: ['shares_cents = 330000', 'late_fees = 2 * 300 * 0.05', 'payout_cents = shares_cents - 500'],
        bug: 1,
        fix: 'late_fees_cents = 2 * 30000 * 5 // 100',
        explanation: 'A float in dollars, in the middle of cents maths. Keep every step in whole cents.',
      },
      {
        kind: 'orderLines',
        prompt: "Order Ada's chapter.",
        lines: ['Kira pays in halves: floats', 'Seven ways: // and %', '0.1 + 0.2: floats are approximate', 'Kira\'s rule: store cents', 'Late fees and commas', 'v0.2 matches the notebook'],
      },
      {
        kind: 'fillBlank',
        prompt: 'The golden check.',
        language: 'python',
        template: 'print(each * people [[1]] left [[2]] total)',
        blanks: [['+'], ['==']],
        distractors: ['-', '='],
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'v0.2 matches the notebook. What\'s the single biggest lesson of Chapter 3?',
        prompt: "Ada's best answer?",
        options: [
          { text: 'Money is whole cents: do all the maths in ints, check it adds up, and format only at the end.' },
          { text: 'Always use round().', why: 'Rounding is for showing. Cents makes it exact.' },
          { text: 'Floats are evil.', why: 'They\'re fine for measurements. Just not for exact money.' },
        ],
        answer: 0,
      },
      {
        kind: 'tapBuild',
        prompt: 'Build the line that shows the payout in dollars with commas.',
        language: 'python',
        tiles: ['print(', 'f"Payout: ${payout_cents // 100:,}"', ')'],
        distractors: ['f"Payout: ${payout_cents:,}"', 'f"Payout: ${payout_cents / 100}"'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'How many cents is the $5 bank fee?',
        answers: ['500', '500 cents'],
        placeholder: 'Cents',
      },
    ],
  },
  reflect: {
    prompt: 'Chapter 3 done. The tracker is exact to the cent. Which money calculation in your own life would you trust more if it showed its working?',
    starters: ['I\'d trust more...', 'If it showed...'],
  },
  deepen: {
    title: 'Next: Chapter 4',
    summary: 'Members\' names come in typed ten different ways: "TIMUR ", "timur", "Timur". Chapter 4: working with words.',
  },
  notes: 'Chapter Challenge for Chapter 3. 33295000 // 7 = 4756428, % 7 = 4 (4756428 * 7 = 33294996); 33295000 // 100 % 1000 = 950; 11 * 30000 + 3000 = 333000; 3000000 * 5 // 100 // 100 = 1500.',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 16 — The payout calculator: shares + late fees - bank fee, all in cents, formatted. */
const lesson: OriginalLesson = {
  key: 'l16',
  title: 'The payout calculator',
  summary: 'Pay day is next week, and for the first time Ada will read out the payout from the tracker, not the notebook. Shares, late fees and the bank\'s cut, in one program.',
  minutes: 13,
  outcomes: [
    'Combine several money rules in one program',
    'Keep every step in cents, format at the end',
    'Name each step so anyone can check it',
  ],
  learn: [
    {
      kind: 'story',
      title: 'A week before pay day',
      beats: [
        { speaker: 'narrator', text: 'Ada writes the rules on a sticky note: 11 shares of $300. Two late fees of 5%. The bank takes $5 to send the pot.' },
        { speaker: 'ada', text: 'Every one of those is a variable. Every step gets a name. Kira has to be able to check it line by line.' },
        { speaker: 'arjun', text: '(on the call) And all in cents until the last line.' },
      ],
      choice: {
        prompt: 'How should Ada write the calculator?',
        options: [
          {
            text: 'Inputs as constants at the top, one named step per line, format only in the final print.',
            outcome: 'Kira reads it top to bottom and checks every line against her own sums.',
            best: true,
          },
          {
            text: 'One long line that does everything.',
            outcome: 'It might be right, but nobody can check it, and Timur will ask.',
          },
          {
            text: 'Work it out on a calculator and type the answer in.',
            outcome: 'Back to the notebook problem: no working shown.',
          },
        ],
      },
    },
    {
      kind: 'tryIt',
      title: 'The payout, step by step',
      caption: 'Read each line out loud. Then run it.',
      code: 'MEMBERS = 11\nSHARE_CENTS = 30000\nLATE_FEE_PERCENT = 5\nlate_payers = 2\nBANK_FEE_CENTS = 500\n\nshares_cents = MEMBERS * SHARE_CENTS\nlate_fees_cents = late_payers * SHARE_CENTS * LATE_FEE_PERCENT // 100\npayout_cents = shares_cents + late_fees_cents - BANK_FEE_CENTS\n\nprint(f"Shares:    ${shares_cents // 100:,}")\nprint(f"Late fees: ${late_fees_cents // 100:,}")\nprint(f"Payout:    ${payout_cents // 100:,}")\n',
      challenge: 'Nobody is late next month. Change late_payers to 0. What\'s the payout?',
    },
  ],
  apply: {
    scenario: 'Building the payout calculator.',
    items: [
      {
        kind: 'writeCode',
        prompt: 'Work out shares_cents: MEMBERS times SHARE_CENTS. Print it',
        starter: 'MEMBERS = 11\nSHARE_CENTS = 30000\n',
        solution: 'MEMBERS = 11\nSHARE_CENTS = 30000\nshares_cents = MEMBERS * SHARE_CENTS\nprint(shares_cents)\n',
        hint: 'shares_cents = MEMBERS * SHARE_CENTS',
        checks: [
          { message: 'Print 330000', outputEquals: '330000' },
          { message: 'Store it in shares_cents', expr: 'shares_cents == 330000' },
        ],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'late_payers = 2, SHARE_CENTS = 30000, 5% fee. What is late_fees_cents?',
        code: 'print(2 * 30000 * 5 // 100)',
        language: 'python',
        options: [
          { text: '1500', why: 'That\'s one late fee. There are two.' },
          { text: '3000' },
          { text: '30', why: 'That\'s in dollars, for both.' },
        ],
        answer: 1,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the calculator.',
        language: 'python',
        lines: [
          'SHARE_CENTS = 30000',
          'shares_cents = 11 * SHARE_CENTS',
          'late_fees_cents = 2 * SHARE_CENTS * 5 // 100',
          'payout_cents = shares_cents + late_fees_cents - 500',
          'print(f"${payout_cents // 100:,}")',
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Work out payout_cents and print it in dollars with commas',
        starter: 'shares_cents = 330000\nlate_fees_cents = 3000\nBANK_FEE_CENTS = 500\n',
        solution: 'shares_cents = 330000\nlate_fees_cents = 3000\nBANK_FEE_CENTS = 500\npayout_cents = shares_cents + late_fees_cents - BANK_FEE_CENTS\nprint(f"${payout_cents // 100:,}")\n',
        hint: 'Shares plus fees minus the bank fee, then f"${payout_cents // 100:,}".',
        checks: [
          { message: 'Print $3,325', outputEquals: '$3,325' },
          { message: 'Store payout_cents', expr: 'payout_cents == 332500' },
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'Input (a rule or fact) or step (worked out)?',
        groups: ['Input', 'Step'],
        items: [
          { text: 'LATE_FEE_PERCENT = 5', group: 0 },
          { text: 'late_fees_cents = ...', group: 1 },
          { text: 'BANK_FEE_CENTS = 500', group: 0 },
          { text: 'payout_cents = ...', group: 1 },
        ],
      },
      {
        kind: 'findBug',
        prompt: 'Which line adds the bank fee instead of taking it away?',
        language: 'python',
        lines: ['shares_cents = 330000', 'late_fees_cents = 3000', 'payout_cents = shares_cents + late_fees_cents + 500'],
        bug: 2,
        fix: 'payout_cents = shares_cents + late_fees_cents - 500',
        explanation: 'The bank takes its fee: subtract it.',
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the step to its value in dollars.',
        pairs: [
          ['Shares', '3,300'],
          ['Late fees', '30'],
          ['Bank fee', '5'],
          ['Payout', '3,325'],
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'Complete the payout line.',
        language: 'python',
        template: 'payout_cents = shares_cents [[1]] late_fees_cents [[2]] BANK_FEE_CENTS',
        blanks: [['+'], ['-']],
        distractors: ['*', '//'],
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'Kira wants to check your calculator. What makes that easy?',
        prompt: "Ada's best answer?",
        options: [
          { text: 'Every rule is a named constant and every step is its own line, so she can check each one.' },
          { text: 'It\'s short.', why: 'Short helps, but named steps are what make it checkable.' },
          { text: 'She can just trust it.', why: 'The point is that she doesn\'t have to.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: 'With no late payers, what is the payout in dollars? (3300 - 5)',
        answers: ['3295', '3,295', '$3,295'],
        placeholder: 'Dollars',
      },
    ],
  },
  reflect: {
    prompt: 'Ada\'s calculator turns a sticky note of rules into code. What rules from your life could you write as a calculator?',
    starters: ['My rules are...', 'A calculator would...'],
  },
  deepen: {
    title: 'Functions are coming',
    summary: 'In Chapter 8 the payout calculator becomes a function: payout(members, late_payers), reusable every month.',
  },
  notes: '11 x 3000000 = 33000000 cents; 2 x 3000000 x 5 // 100 = 300000; 33000000 + 300000 - 5000 = 33295000 cents = $332,950. With no late payers: 32995000 cents = $329,950.',
};

export default lesson;

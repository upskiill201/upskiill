import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 2 — + - * / with variables: building the pot, the fee and the payout from names. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: '+ - * / with variables',
  summary: 'The bank takes a $5 fee when Ada sends the pot. Now there are four numbers: members, share, fee and payout. Arjun: "Give every number a name, then write the sums with names."',
  minutes: 11,
  outcomes: [
    'Do maths with variables instead of numbers',
    'Store a result in a new variable',
    'Build one result from another',
  ],
  learn: [
    {
      kind: 'steps',
      title: 'From members to payout',
      steps: [
        {
          title: '1. Name the inputs',
          body: 'Everything that could change gets a name.',
          code: 'members = 11\nSHARE = 300\nBANK_FEE = 5',
          language: 'python',
        },
        {
          title: '2. Work out the pot',
          body: 'Multiply, and store the answer in its own variable.',
          code: 'pot = members * SHARE  # 3300',
          language: 'python',
        },
        {
          title: '3. Build on it',
          body: 'The payout uses the pot you just worked out.',
          code: 'payout = pot - BANK_FEE  # 3295',
          language: 'python',
        },
        {
          title: '4. Divide for a share',
          body: 'Dividing gives a float, as you saw last lesson.',
          code: 'per_member = pot / members  # 300.0',
          language: 'python',
        },
      ],
    },
    {
      kind: 'tryIt',
      title: 'The payout',
      caption: 'Change members to 12 and run it. Every number follows.',
      code: 'members = 11\nSHARE = 300\nBANK_FEE = 5\n\npot = members * SHARE\npayout = pot - BANK_FEE\n\nprint(f"Pot: {pot}")\nprint(f"Payout after fee: {payout}")\n',
      challenge: 'The bank raises its fee to 10. Change one line.',
    },
  ],
  apply: {
    scenario: 'Pot, fee and payout.',
    items: [
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'pot = 3300\nfee = 5\nprint(pot - fee)',
        language: 'python',
        options: [
          { text: '3305', why: '- subtracts.' },
          { text: '3295' },
          { text: 'pot - fee', why: 'No quotes, so Python works it out.' },
        ],
        answer: 1,
      },
      {
        kind: 'writeCode',
        prompt: 'Store the payout (pot minus BANK_FEE) and print it',
        starter: 'pot = 3300\nBANK_FEE = 5\n',
        solution: 'pot = 3300\nBANK_FEE = 5\npayout = pot - BANK_FEE\nprint(payout)\n',
        hint: 'payout = pot - BANK_FEE, then print(payout).',
        checks: [
          { message: 'Print 3295', outputEquals: '3295' },
          { message: 'Store it in payout', expr: 'payout == 3295' },
        ],
      },
      {
        kind: 'orderLines',
        prompt: 'Order the lines so each uses only what already exists.',
        language: 'python',
        lines: ['members = 11', 'SHARE = 300', 'pot = members * SHARE', 'payout = pot - 5', 'print(payout)'],
      },
      {
        kind: 'matchPairs',
        prompt: 'members = 11, SHARE = 300. Match the code to its value.',
        pairs: [
          ['members * SHARE', '3300'],
          ['SHARE - 5', '295'],
          ['SHARE / 2', '150.0'],
          ['members + 1', '12'],
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Build pot from members and SHARE, then print the payout after the fee',
        starter: 'members = 11\nSHARE = 300\nBANK_FEE = 5\n',
        solution: 'members = 11\nSHARE = 300\nBANK_FEE = 5\npot = members * SHARE\npayout = pot - BANK_FEE\nprint(payout)\n',
        hint: 'Two new variables: pot, then payout.',
        checks: [
          { message: 'Print 3295', outputEquals: '3295' },
          { message: 'Make pot from the variables', codeIncludes: 'members * SHARE' },
        ],
      },
      {
        kind: 'findBug',
        prompt: 'Which line uses a variable before it exists?',
        language: 'python',
        lines: ['members = 11', 'payout = pot - 5', 'pot = members * 300'],
        bug: 1,
        fix: 'Move payout = pot - 5 below the pot line',
        explanation: 'pot isn\'t created until line 3: NameError on line 2.',
      },
      {
        kind: 'fillBlank',
        prompt: 'Work out the payout.',
        language: 'python',
        template: 'payout = [[1]] - [[2]]',
        blanks: [['pot'], ['BANK_FEE']],
        distractors: ['members', 'SHARE'],
      },
      {
        kind: 'sortGroups',
        prompt: 'Input (set by people) or result (worked out)?',
        groups: ['Input', 'Result'],
        items: [
          { text: 'members = 11', group: 0 },
          { text: 'pot = members * SHARE', group: 1 },
          { text: 'BANK_FEE = 5', group: 0 },
          { text: 'payout = pot - BANK_FEE', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'Why store pot in a variable when you could write members * SHARE - 5 every time?',
        prompt: "Ada's best answer?",
        options: [
          { text: 'Naming the step makes the next line readable: payout = pot - BANK_FEE says what it means.' },
          { text: 'Python can\'t do two operations in one line.', why: 'It can. Naming is for readers.' },
          { text: 'It uses less memory.', why: 'Readability, not memory.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: 'pot = 3300, members = 11. What does print(pot / members) show?',
        answers: ['300.0'],
        placeholder: 'Output',
      },
    ],
  },
  reflect: {
    prompt: 'Naming each step makes a long calculation readable. Where would naming the steps help you check a bill or a budget?',
    starters: ['I\'d name...', 'It would help me...'],
  },
  deepen: {
    title: 'Inputs at the top',
    summary: 'Good programs put inputs first, results after. Read any of Ada\'s programs top to bottom and you\'ll see the story of the maths.',
  },
  notes: 'Club numbers from Chapter 2 finale: 11 members x 30000 = 330000. $50 bank fee on the payout transfer is a fictional, plausible figure for the story. 330000 - 50 = 329950.',
};

export default lesson;

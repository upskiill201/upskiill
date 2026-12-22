import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 6. Before/After: the Logan flat vs the York upgrade. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: 'Logan or York?',
  summary: 'The group chat wants sea views. Miracle runs the numbers on two flats: the Logan dream and a bigger place near her current one in York.',
  minutes: 11,
  outcomes: [
    'Compare a big upgrade to a planned one',
    'Work out what housing costs as a share of income',
    'Upgrade without losing the gap',
  ],
  learn: [
    {
      kind: 'compare',
      title: 'Two flats, one raise',
      before: {
        label: 'The Logan flat',
        text: 'Rent: $70,000 a year, up front, plus agency and legal fees\nPer month: about $5,830\nVs her current $2,000 a month: about $3,830 more\nThe whole raise and more, gone\nUp front cost: wipes out her emergency fund\nCommute: much longer to the office',
      },
      after: {
        label: 'The bigger York flat',
        text: 'Rent: $30,000 a year\nPer month: $2,500\nVs her current $2,000: $500 more\nA real upgrade: a second room for working and guests\nPaid from the "now" half of the raise\nEmergency fund untouched, commute the same',
      },
      notes: [
        'Housing is usually the biggest cost. A big jump here is the fastest way to lose the gap.',
        'Paying a year up front from savings can empty an emergency fund in one day. Save the rent separately first.',
        'Miracle still upgrades. She just picks the upgrade her plan can carry.',
        'Sea views are lovely. They\'re not worth her dad\'s retirement plan or her own.',
      ],
    },
    {
      kind: 'callout',
      tone: 'remember',
      text: 'Upgrade housing with the "now" half, not with your whole raise or your emergency fund. Housing creep is the most expensive kind.',
    },
  ],
  apply: {
    scenario: 'Logan vs York.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: '$30,000 a year in rent. How much is that per month?',
        answers: ['2500', '2,500', '$2,500', '$2500'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'The Logan flat costs about $3,830 more a month. Her raise is $2,500. What happens?',
        options: [
          { text: 'She saves more', why: 'It costs more than the raise.' },
          { text: 'Nothing changes', why: 'It takes more than the raise.' },
          { text: 'The whole raise is gone, and she\'d have to cut saving too' },
        ],
        answer: 2,
      },
      {
        kind: 'sortGroups',
        prompt: 'Logan or York?',
        groups: ['Logan', 'York'],
        items: [
          { text: 'Costs more than the whole raise', group: 0 },
          { text: 'Paid from the "now" half', group: 1 },
          { text: 'Empties the emergency fund', group: 0 },
          { text: 'A second room for working', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'bisi',
        message: 'York?! You\'re a lead now! Live like it!',
        prompt: 'Miracle\'s best reply?',
        options: [
          { text: 'Fine, Logan.', why: 'Pressure isn\'t a plan.' },
          { text: 'I\'m living better than last year, with a second room. I\'m just not handing my whole raise to a landlord.' },
          { text: 'I can\'t afford anything.', why: 'She can; she\'s choosing.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'The rule.',
        template: 'Upgrade housing with the [[1]] half, not your whole [[2]].',
        blanks: [['"now"', 'now'], ['raise']],
        distractors: ['future', 'pension'],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each flat to its monthly rent.',
        pairs: [
          ['Current York flat', '$2,000'],
          ['Bigger York flat', '$2,500'],
          ['Logan flat', 'About $5,830'],
        ],
      },
      {
        kind: 'findBug',
        prompt: 'Which step of a move plan is risky?',
        lines: [
          'Choose a flat the "now" half can carry.',
          'Save the rent separately before moving.',
          'Pay the year up front from the emergency fund.',
        ],
        bug: 2,
        fix: 'Save the rent in its own pot first.',
        explanation: 'An emptied emergency fund leaves her one shock from debt.',
      },
      {
        kind: 'mcq',
        prompt: 'Why is housing creep "the most expensive kind"?',
        options: [
          { text: 'Housing is usually the biggest cost, and it\'s hard to undo quickly' },
          { text: 'It isn\'t', why: 'It\'s the biggest line in most budgets.' },
          { text: 'Landlords are greedy', why: 'It\'s about the share of income.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: 'At the bigger York flat, what share of $12,500 is $2,500 rent? (In percent.)',
        answers: ['20', '20%'],
        placeholder: 'A percent',
      },
      {
        kind: 'orderLines',
        prompt: 'Order a sensible housing upgrade.',
        lines: ['Decide the most the "now" half can carry', 'Look at flats in that range', 'Save the rent in its own pot', 'Move'],
      },
    ],
  },
  reflect: {
    prompt: 'What share of your income goes on housing? Is there a pressure in your life to upgrade it?',
    starters: ['About...', 'The pressure comes from...'],
  },
  deepen: {
    title: 'Paying rent up front',
    summary: 'In many cities, including Boston, landlords often ask for a year or more of rent up front. Treat it like any big known cost: save towards it monthly in a separate pot, so it never comes from your emergency fund.',
  },
  notes: '7,000,000/12 ≈ 583,333; 3,000,000/12 = 250,000; 250,000/1,250,000 = 20%. Beth per CAST. Illustrative rents.',
};

export default lesson;

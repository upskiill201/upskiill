import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 6. Before/After: a budget that's too tight vs one that works. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: 'Too tight vs just right',
  summary: 'Max catches the budgeting bug and writes his own plan. It\'s heroic, strict, and doomed. Side by side with a plan that works, see exactly why.',
  minutes: 11,
  outcomes: [
    'Spot the signs of a budget that will break',
    'Fix a too-tight budget without giving up its goal',
    'Use your real spending to set believable numbers',
  ],
  learn: [
    {
      kind: 'compare',
      title: 'Max\'s plan, before and after Emma',
      before: {
        label: 'Max\'s first plan ($1,800 a month)',
        text: 'Food: $200 (last month: $950)\nFun: $0\nClothes and sneakers: $0 (last month: $400)\nSurprises: nothing planned\nSavings: $1,300\n"Starting Monday I\'m a new man."',
      },
      after: {
        label: 'Max\'s plan after Emma',
        text: 'Food: $700 (cut from $950, with shared cooking)\nFun: $150\nClothes: $150 (cut from $400)\nSurprises: $150\nApp repayments: $250\nSavings: $400\n"Starting Monday, a slightly better man."',
      },
      notes: [
        'The first plan cuts food by almost 80% overnight. Nobody changes that fast; the plan breaks in days.',
        'Zero fun and zero clothes for someone who loves both means a binge by week two.',
        'No surprises line means the first surprise wrecks the month.',
        'The second plan still cuts $250 from food and $250 from clothes. Big change, but believable.',
        'It also names a line Max kept quiet about: app repayments. A budget only works if everything\'s in it.',
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Start from what you really spent last month, then cut by an amount you\'d bet on. A smaller cut you keep beats a huge one you drop.',
    },
  ],
  apply: {
    scenario: 'Fixing Max\'s plan.',
    items: [
      {
        kind: 'sortGroups',
        prompt: 'Sign of a plan that will break, or of one that works?',
        groups: ['Will break', 'Works'],
        items: [
          { text: 'Food cut by 80% overnight', group: 0 },
          { text: 'A surprises line', group: 1 },
          { text: 'Zero fun', group: 0 },
          { text: 'Numbers based on last month\'s real spending', group: 1 },
        ],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Max\'s food last month: $950. New plan: $700. How much is he cutting?',
        answers: ['250', '$250'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Why is $200 for food a bad target for Max?',
        options: [
          { text: 'He spent $950 last month; dropping that far overnight isn\'t believable' },
          { text: 'Food should never be cut', why: 'Food out can be cut. Just not by 80% in a day.' },
          { text: '$200 is too much', why: 'The opposite: it\'s far too little for his real habits.' },
        ],
        answer: 0,
      },
      {
        kind: 'chatReply',
        from: 'yaw',
        message: '$1,300 savings! Starting Monday I\'m a new man.',
        prompt: 'Emma\'s best reply?',
        options: [
          { text: 'You\'ll never save anything, Max.', why: 'Discouraging, and not true. He can, with a believable plan.' },
          { text: 'Love the energy. Now let\'s make it a plan you\'ll still be following in week 3.' },
          { text: 'Amazing, do it!', why: 'Cheering on a plan that will break sets him up to quit.' },
        ],
        answer: 1,
      },
      {
        kind: 'findBug',
        prompt: 'What\'s missing from Max\'s first plan that his second one has?',
        lines: [
          'Food: $200.',
          'Fun: $0.',
          'Savings: $1,300.',
          'Everything I owe: not mentioned.',
        ],
        bug: 3,
        fix: 'App repayments: $250.',
        explanation: 'Debts left out of a budget don\'t disappear. They arrive as surprises.',
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the problem to the fix.',
        pairs: [
          ['Food cut by 80%', 'Cut by an amount you\'d bet on'],
          ['Zero fun', 'A small, fixed fun line'],
          ['No surprises line', 'Add $150 for surprises'],
          ['Hidden debts', 'Put repayments in the plan'],
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'Tey\'s rule.',
        template: 'A smaller cut you [[1]] beats a huge one you [[2]].',
        blanks: [['keep'], ['drop']],
        distractors: ['spend', 'borrow'],
      },
      {
        kind: 'mcq',
        prompt: 'Max\'s second plan saves $400, not $1,300. Which is better?',
        options: [
          { text: '$1,300, because it\'s bigger', why: 'Only on paper. If it breaks in a week, he saves nothing.' },
          { text: '$400, because he\'ll actually save it' },
          { text: 'Neither: he shouldn\'t save', why: 'Saving something is the point.' },
        ],
        answer: 1,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the fix for a too-tight plan.',
        lines: ['Look at last month\'s real spending', 'Cut each line by a believable amount', 'Add fun and surprises lines', 'Put every debt in', 'Check it adds up'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Max\'s clothes: $400 last month, $150 in the new plan. How much does he cut?',
        answers: ['250', '$250'],
        placeholder: 'A number',
      },
    ],
  },
  reflect: {
    prompt: 'Pick one line from your own spending. What did you really spend last month, and what cut would you actually bet on?',
    starters: ['Last month I spent...', 'A cut I\'d bet on is...'],
  },
  deepen: {
    title: 'The "what-the-hell" effect',
    summary: 'Psychologists describe a pattern where breaking a strict rule once makes people abandon it completely: "I\'ve blown it, so what the hell." Strict budgets trigger it. Believable ones, with room built in, don\'t.',
  },
  notes: 'Max\'s numbers fictional: income 1,800 (allowance + family in Takoradi). Plan 2 sums: 700 + 150 + 150 + 150 + 250 + 400 = 1,800 (other lines like data folded in elsewhere; lesson shows the main lines). First mention of Max\'s "app repayments" — seed for Course 3 Ch4 ($2,900 pay-later debt). "What-the-hell effect": Polivy & Herman (1985) on dieting; Cochran & Tesser (1996) term; stated generally.',
};

export default lesson;

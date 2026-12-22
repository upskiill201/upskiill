import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 10. Final challenge: your own budget. Cliffhanger: the laptop. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: 'Final challenge: your own budget',
  summary: 'Day 30 of month 3. Mum sends a voice note Niko will keep forever. Then it\'s your turn: build a complete budget, using everything from the course. And that night, Niko\'s laptop won\'t switch on.',
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  xp: 30,
  outcomes: ['Build a complete monthly budget from scratch', 'Use every tool from the course together', 'Start your own first month'],
  learn: [
    {
      kind: 'story',
      title: 'Day 30',
      beats: [
        { speaker: 'narrator', text: 'Day 30 of month 3. Niko sends Mum his month-end card: $200 saved, bus fund full, zero loans, $210 left over.' },
        { speaker: 'narrator', text: 'Her reply comes that evening, with the noise of the stall closing behind her.' },
        { speaker: 'narrator', text: '"Niko. I showed your card to Aunt Eva at the next stall. She said, \'Your son is a Union Market man now.\' I am very proud of you. Keep the sheet. Next time I go to the bank about the stall, you\'re coming with me."' },
        { speaker: 'kofi', text: '...' },
        { speaker: 'efua', text: 'Are you crying?' },
        { speaker: 'kofi', text: 'It\'s the pepper.' },
        { speaker: 'narrator', text: 'That night, 11 p.m. A programming assignment is due Friday. Niko presses the power button on his five-year-old laptop. Nothing. He tries again. A click, a smell of burning plastic, and silence.' },
        { speaker: 'narrator', text: 'Next semester\'s programming module needs a laptop. The cheapest used one that meets the department\'s spec: about $3,500. Next semester starts in 16 weeks.' },
        { speaker: 'tey', text: 'That\'s the course: find the leaks, needs first, give every dollar a job, bend don\'t break, and keep checking. You have a budget now. Next, in How to Save Money on a Low Income: $3,500, 16 weeks, and Niko\'s biggest money challenge yet. First, your final challenge.' },
      ],
    },
  ],
  apply: {
    scenario: 'Final challenge. Practise on Zoe, then build your own. Zoe is 23, works at a phone shop in Denver and takes home $2,400 a month.',
    items: [
      {
        kind: 'orderLines',
        prompt: 'Order the steps to build Zoe\'s budget.',
        lines: ['Read her history: find the leaks', 'Write her certain income', 'List fixed costs', 'Pay future-Zoe: savings and surprises', 'Add sinking funds', 'Plan weekly and monthly lines', 'Check it equals zero'],
      },
      {
        kind: 'sortGroups',
        prompt: 'Zoe\'s costs: fixed, flexible or one-off?',
        groups: ['Fixed', 'Flexible', 'One-off'],
        items: [
          { text: 'Room rent $600', group: 0 },
          { text: 'Lunch near the shop', group: 1 },
          { text: 'A cousin\'s wedding outfit', group: 2 },
          { text: 'Phone contract $80', group: 0 },
          { text: 'Bus to work', group: 1 },
        ],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Zoe\'s fixed costs: rent $600 + phone $80 + church $40 + family support $150. Total?',
        answers: ['870', '$870'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Zoe sells phone accessories on commission: $0 to $400 a month. How should her budget treat it?',
        options: [
          { text: 'Plan $400: her best month', why: 'Budgeting on the best month breaks in a slow one.' },
          { text: 'Plan $200: the middle', why: 'Still relies on money that might not come.' },
          { text: 'Plan $0 and split commission by a rule when it arrives' },
        ],
        answer: 2,
      },
      {
        kind: 'typeAnswer',
        prompt: 'Zoe sets savings $240 and surprises $150. With fixed costs $870, how much of $2,400 is left for sinking funds, weekly and monthly lines?',
        answers: ['1140', '1,140', '$1,140', '$1140'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'The wedding is in 4 months; the outfit and gift will cost about $400. What does Zoe set aside each month?',
        options: [
          { text: '$100' },
          { text: '$400, all now', why: 'She can spread it: 400 ÷ 4 = 100.' },
          { text: 'Nothing; she\'ll use surprises', why: 'It isn\'t a surprise. It\'s on the calendar.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: 'After the $100 wedding fund, Zoe has $1,040 for weekly and monthly lines. She plans $240 for monthly lines. What\'s her weekly money (4 weeks)?',
        answers: ['200', '$200'],
        placeholder: 'A number',
        explanation: '1,040 − 240 = 800. 800 ÷ 4 = 200 a week.',
      },
      {
        kind: 'findBug',
        prompt: 'Zoe\'s first draft. Which line will break the plan?',
        lines: [
          'Weekly: $200 for food, transport and fun.',
          'Fun: $0, I\'m serious this time.',
          'Weekly check: Sunday after church.',
          'Left without a job: $0.',
        ],
        bug: 1,
        fix: 'Fun: $25 a week, inside the $200.',
        explanation: 'Zero fun is the too-tight plan. A small fun line protects the rest.',
      },
      {
        kind: 'chatReply',
        from: 'kofi',
        message: 'Zoe\'s lunch line went over in week 2. What should she do?',
        prompt: 'Your best advice?',
        options: [
          { text: 'Quit and restart next month.', why: 'That turns a slip into weeks of no plan.' },
          { text: 'Move money from a line that\'s under, write it down, and resize lunch next month if it keeps happening.' },
          { text: 'Take it from savings.', why: 'Flexible lines first. Savings protect future-Zoe.' },
        ],
        answer: 1,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each problem to the course tool.',
        pairs: [
          ['"Where did it go?"', 'Read your history'],
          ['Money is short this week', 'Needs first, swaps'],
          ['A big cost on the calendar', 'Sinking fund'],
          ['Extra money arrives', 'Split rule'],
          ['Budget fading in a good month', 'The weekly check'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'Which of these belong in a first budget?',
        groups: ['Belongs', 'Doesn\'t belong'],
        items: [
          { text: 'A savings amount decided first', group: 0 },
          { text: 'Commission planned at the best month', group: 1 },
          { text: 'A small fun line', group: 0 },
          { text: 'A surprises line', group: 0 },
          { text: 'Money left without a job', group: 1 },
        ],
      },
      {
        kind: 'mcq',
        prompt: 'Zoe\'s budget is finished. What matters most from here?',
        options: [
          { text: 'Never changing it', why: 'Budgets are drafts that improve each month.' },
          { text: 'A fixed weekly check, and adjusting the draft each month' },
          { text: 'Earning more', why: 'Helpful, but the habits are what make any income work.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'The whole course in one line.',
        template: 'Find the [[1]], needs [[2]], every dollar gets a [[3]], bend don\'t [[4]], and keep [[5]].',
        blanks: [['leaks'], ['first'], ['job'], ['break'], ['checking']],
        distractors: ['loans', 'last'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Niko needs about $3,500 in 16 weeks. About how much is that per week? (Round to the nearest dollar.)',
        answers: ['219', '$219', '218.75', '218'],
        placeholder: 'A number',
        explanation: '3,500 ÷ 16 = 218.75, so about $219 a week. His budget saves about $50 a week. That\'s the next course.',
      },
    ],
  },
  reflect: {
    prompt: 'Your project: build your own budget for next month on one page, with income, fixed costs, future you, sinking funds, weekly and monthly lines, and a zero at the bottom. Then put your first weekly check in your calendar. What\'s your first line?',
    starters: ['My income next month is...', 'My savings line is...', 'My weekly check is on...'],
  },
  deepen: {
    title: 'Your project, step by step',
    summary: 'Tonight: read the last 30 days of your history (Ch1). Mark needs and wants (Ch2). Build the five blocks so they equal zero (Ch3). Add a surprises line and one sinking fund (Ch4). Book your weekly check (Ch5). Then live it for one month, and improve the draft.',
  },
  notes: 'Final challenge. Zoe (practice persona, Accra, $2,400 take-home, fictional): fixed 870 (rent 600, phone 80, church 40, family 150); savings 240 (10%); surprises 150; wedding fund 100; monthly 240; weekly 200 × 4 = 800. Sum 870 + 240 + 150 + 100 + 240 + 800 = 2,400. Aunt Esi narrated only. Laptop dies: used laptop ~$3,500, 16 weeks (Course 2 setup). 3,500/16 = 218.75. Niko saves ~$200/month ≈ $50/week.',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 10. Unit Challenge: prepare the salary talk (practice run). */
const lesson: OriginalLesson = {
  key: 'l10',
  title: 'Challenge: prepare the review',
  summary: 'The rent is ready. Lucía sets the harder test: prepare Ada\'s salary review the same way, with her goal, evidence, BATNA and Toby\'s side. Everything from Chapter 2.',
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: ['Prepare a salary negotiation in five steps', 'Use everything from Chapter 2 together'],
  learn: [
    {
      kind: 'reading',
      title: 'The review, on one page',
      html: '<p><strong>Now:</strong> $3,500 a month, plus the second project and the design system.</p><p><strong>Evidence:</strong> similar roles in Boston pay about $4,000 to $5,500.</p><p><strong>BATNA:</strong> a recruiter has a junior role at another startup for $4,200, but it means starting again, with no design system to lead.</p><p><strong>Toby\'s side:</strong> he needs the design system done before a big launch. Hiring and training someone new would take months. His budget is set every quarter.</p>',
    },
    {
      kind: 'story',
      title: 'Saturday morning',
      beats: [
        { speaker: 'ada', text: 'It\'s the same five steps. Goal, reasons, BATNA, walk-away, his side.' },
        { speaker: 'lucia', text: 'Now you\'re ready for the rent at noon. Next, you\'ll learn how to say your number.' },
        { speaker: 'tey', text: 'That\'s Chapter 2: prepare goal and walk-away, find interests, cost your BATNA and theirs, and gather evidence.' },
      ],
    },
  ],
  apply: {
    scenario: 'Chapter 2 challenge: prepare the review.',
    items: [
      {
        kind: 'mcq',
        prompt: 'Which is the best goal for Ada\'s review?',
        options: [
          { text: '$3,600', why: 'Below the market range.' },
          { text: '$9,000', why: 'Far outside the evidence; easy to dismiss.' },
          { text: '$4,800: ambitious, inside the range, matching her bigger role' },
        ],
        answer: 2,
      },
      {
        kind: 'typeAnswer',
        prompt: 'What is Ada\'s BATNA salary from the recruiter, in dollars a month?',
        answers: ['4200', '4,200'],
        placeholder: 'A number',
      },
      {
        kind: 'sortGroups',
        prompt: 'Which step is this?',
        groups: ['Evidence', 'BATNA', 'Their side'],
        items: [
          { text: 'Similar roles pay $4,000 to $5,500', group: 0 },
          { text: 'The $4,200 offer elsewhere', group: 1 },
          { text: 'Toby needs the design system before launch', group: 2 },
          { text: 'Budgets are set every quarter', group: 2 },
        ],
      },
      {
        kind: 'mcq',
        prompt: 'Why isn\'t her walk-away simply $4,200?',
        options: [
          { text: 'Leading the design system has value too, so she might accept a bit less to stay if the path is clear' },
          { text: 'It must be exactly the BATNA', why: 'Non-money parts of each option matter too.' },
          { text: 'Walk-aways don\'t matter', why: 'They stop bad yeses.' },
        ],
        answer: 0,
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'Should I tell Toby about the $4,200 offer?',
        prompt: "Lucía's best reply?",
        options: [
          { text: 'Exaggerate it to $6,000.', why: 'Lies get found out.' },
          { text: 'Threaten to leave tomorrow.', why: 'Threats damage the relationship.' },
          { text: 'Only if it\'s real and you\'d take it. Say it calmly as context, not as a threat. Lead with your value and the market range.' },
        ],
        answer: 2,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match Toby\'s interest to something Ada can offer.',
        pairs: [
          ['Design system before launch', 'A clear plan to deliver it'],
          ['Avoid months of hiring', 'Her staying and growing'],
          ['Quarterly budgets', 'A raise timed to the next quarter'],
        ],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Goal $4,800, current pay $3,500. How much more a month is the goal, in dollars?',
        answers: ['1300', '1,300'],
        placeholder: 'A number',
      },
      {
        kind: 'fillBlank',
        prompt: 'Chapter 2 in one line.',
        template: 'Know your goal, your [[1]], your BATNA and their [[2]].',
        blanks: [['walk-away', 'walkaway', 'reasons'], ['side', 'interests']],
        distractors: ['mood', 'secrets'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line of Ada\'s review preparation is wrong?',
        lines: [
          'Goal: $4,800.',
          'Evidence: $4,000 to $5,500.',
          'BATNA: no idea, I\'ll see.',
          'Toby\'s side: needs the design system.',
        ],
        bug: 2,
        fix: 'BATNA: the $4,200 role elsewhere.',
        explanation: 'Without a BATNA, she has no walk-away.',
      },
      {
        kind: 'orderLines',
        prompt: 'Order Ada\'s review preparation.',
        lines: ['Set the goal', 'Gather evidence', 'Cost the BATNA', 'Set a private walk-away', 'Think through Toby\'s side'],
      },
    ],
  },
  reflect: {
    prompt: 'Prepare a pay or price conversation of your own using the five steps.',
    starters: ['My goal is...', 'Their side:...'],
  },
  deepen: {
    title: 'Non-money value',
    summary: 'A job, a deal or a flat isn\'t just a number. Learning, title, flexibility and location all count. Put them in your BATNA comparison, or you\'ll compare the wrong things.',
  },
  notes: 'Chapter 2 challenge (fictional): Ada $3,500; range $4,000–$5,500; BATNA offer $4,200; goal $4,800 (+$1,300).',
};

export default lesson;

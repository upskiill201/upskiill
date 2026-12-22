import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 10. Unit Challenge: every option must earn. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: 'Challenge: every option must earn',
  summary: 'David plays the sceptical reviewer. For a sample Saturday of 22 orders across the new options, he wants every margin checked and one total. Everything from Chapter 3.',
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: ['Check margins across a full menu', 'Use everything from Chapter 3 together'],
  learn: [
    {
      kind: 'reading',
      title: 'A sample Saturday on price card v3',
      html: '<table><tr><th>Option</th><th>Orders</th><th>Margin each</th></tr><tr><td>Saver (14)</td><td>5</td><td>$2.75</td></tr><tr><td>Standard, nearby (18)</td><td>10</td><td>$6.75</td></tr><tr><td>Standard, hill (23)</td><td>3</td><td>$7.75</td></tr><tr><td>Express, nearby (25)</td><td>2</td><td>$10.75</td></tr><tr><td>Ironing extra (+2)</td><td>2</td><td>1</td></tr></table><p>Plus 4 Saturday Plan members, who each use one bag this weekend (margin $4.75 each).</p><p>On price card v1, the same 22 bags at 15 would have earned $3.75 each, and the hill bags would have lost money.</p>',
    },
    {
      kind: 'story',
      title: 'David\'s red pen',
      beats: [
        { speaker: 'david', text: 'Check every row, then give me one total. If any row is negative, it goes.' },
        { speaker: 'tey', text: 'That\'s Chapter 3: different needs, different options, each priced to earn. Chapter 4: raising prices for real, without losing the regulars.' },
      ],
    },
  ],
  apply: {
    scenario: 'Chapter 3 challenge: every option must earn.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: '5 Saver bags at $2.75 margin. Total, in dollars?',
        answers: ['13.75', '$13.75'],
        placeholder: 'A number',
      },
      {
        kind: 'typeAnswer',
        prompt: '10 nearby Standard bags at $6.75. Total, in dollars?',
        answers: ['67.50', '67.5', '$67.50'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: '3 hill Standard bags at $7.75 margin. Total?',
        options: [
          { text: '$20.25', why: '3 × 7.75 = 23.25.' },
          { text: '$23.25' },
          { text: '$7.75', why: 'That\'s one bag.' },
        ],
        answer: 1,
      },
      {
        kind: 'typeAnswer',
        prompt: '2 Express bags at $10.75. Total, in dollars?',
        answers: ['21.50', '21.5', '$21.50'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Ironing on 2 bags (1 each) plus 4 plan bags ($4.75 each). How much do these add?',
        options: [
          { text: '$5.75', why: 'Multiply by the number of each.' },
          { text: '$19', why: 'Add the ironing too.' },
          { text: '$21 (2 + 19)' },
        ],
        answer: 2,
      },
      {
        kind: 'typeAnswer',
        prompt: 'Add it all up: 13.75 + 67.50 + 23.25 + 21.50 + 21. Total margin for the Saturday, in dollars?',
        answers: ['147'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'On v1, 24 bags (20 regular + 4 plan) at $3.75 each would have earned 90, minus hill losses. How does v3 compare?',
        options: [
          { text: 'v3 earns about $57 more, with no losing orders' },
          { text: 'v3 earns less', why: '$147 is more than $90.' },
          { text: 'The same', why: 'Options changed the margins.' },
        ],
        answer: 0,
      },
      {
        kind: 'sortGroups',
        prompt: 'Does this row earn its place?',
        groups: ['Earns', 'Doesn\'t'],
        items: [
          { text: 'Saver: $2.75 a bag', group: 0 },
          { text: 'Hill Standard: $7.75 a bag', group: 0 },
          { text: 'A hill pickup at the old $15: minus $8.25', group: 1 },
          { text: 'Ironing: 1 a bag', group: 0 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'Saver only earns $2.75. Should I drop it?',
        prompt: "David's best reply?",
        options: [
          { text: 'Yes, drop anything under 5.', why: 'Per minute, Saver is excellent.' },
          { text: 'Make Saver free.', why: 'It must stay above cost.' },
          { text: 'It earns $2.75 for about 10 minutes, the best rate per minute on the card, and keeps budget students. Keep it.' },
        ],
        answer: 2,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the Chapter 3 idea to the card.',
        pairs: [
          ['Good, better, best', 'Saver, Standard, Express'],
          ['Zone fee', 'Hill +5'],
          ['Extra', 'Ironing +2'],
          ['Plan', '64 a month'],
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'The chapter in one line.',
        template: 'Different [[1]], different options, each priced to [[2]].',
        blanks: [['needs'], ['earn']],
        distractors: ['logos', 'lose'],
      },
      {
        kind: 'orderLines',
        prompt: 'Order David\'s review.',
        lines: ['List every option sold', 'Multiply orders by margin for each', 'Add up the total', 'Remove any row that loses money'],
      },
    ],
  },
  reflect: {
    prompt: 'Take a typical week of your own sales across your options. Which option earns most in total? Which earns most per hour?',
    starters: ['Most in total:...', 'Most per hour:...'],
  },
  notes: 'Chapter 3 challenge (fictional sample Saturday on v3): Saver 5 × 275 = 1,375; Standard nearby 10 × 675 = 6,750; Standard hill 3 × 775 = 2,325; Express 2 × 1,075 = 2,150; ironing 2 × 100 = 200; plan bags 4 × 475 = 1,900. Total 14,700 vs ~9,000 on v1 (24 × 375) before hill losses.',
};

export default lesson;

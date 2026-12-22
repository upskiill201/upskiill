import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 10. Unit Challenge: the 1,800 test. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: 'Challenge: the 18 test',
  summary: 'Before November, David asks the scary question: how many customers could WashDay lose at 18 and still earn what it did at 15? Then the first weekend\'s results arrive. Everything from Chapter 4.',
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: ['Work out how many customers a price rise can afford to lose', 'Use everything from Chapter 4 together'],
  learn: [
    {
      kind: 'reading',
      title: 'Before and after',
      html: '<p><strong>Before (October, at 15):</strong> a typical weekend, 20 Standard bags, $3.75 margin each.</p><p><strong>David\'s question:</strong> at 18 ($6.75 margin), how many bags earn the same?</p><p><strong>First weekend of November:</strong> 19 Standard bags. Two students left ("too much for me now"), one of them moved to Saver. One new student came through bring-a-friend. Clinton worked about 12 hours.</p>',
    },
    {
      kind: 'story',
      title: 'The numbers',
      beats: [
        { speaker: 'clinton', text: 'Two people left. I feel terrible.' },
        { speaker: 'david', text: 'Do the sums before you feel anything.' },
        { speaker: 'tey', text: 'That\'s Chapter 4: discounts cost margin, deals need a reason, rises need notice and fairness, and tests beat guesses. Chapter 5: say it, defend it, and check it worked.' },
      ],
    },
  ],
  apply: {
    scenario: 'Chapter 4 challenge: the 18 test.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: '20 bags at $3.75 margin. What was a typical October weekend\'s margin, in dollars?',
        answers: ['75'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'At 6.75 margin, how many bags earn the same 75? (75 ÷ 6.75, rounded up)',
        options: [
          { text: '20 bags', why: 'Each bag earns more now.' },
          { text: '11 bags', why: '11 × 6.75 = 74.25, just short.' },
          { text: '12 bags' },
        ],
        answer: 2,
      },
      {
        kind: 'typeAnswer',
        prompt: 'So from 20 bags, how many could WashDay lose and still earn as much?',
        answers: ['8', 'eight'],
        placeholder: 'A number',
      },
      {
        kind: 'typeAnswer',
        prompt: 'The first November weekend: 19 bags at $6.75. Margin, in dollars?',
        answers: ['128.25', '$128.25'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: '$128.25 for about 12 hours. Roughly what does Clinton earn per hour now?',
        options: [
          { text: 'About $6.25', why: 'That was at 15.' },
          { text: 'About $10.69, above the library\'s 10' },
          { text: 'About $128.25', why: 'Divide by 12 hours.' },
        ],
        answer: 1,
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'Two people left. Was the rise a mistake?',
        prompt: "David's best reply?",
        options: [
          { text: 'Yes, go back to 15.', why: 'The numbers say the opposite.' },
          { text: 'Raise it to 24 now.', why: 'Check and review first; don\'t overcorrect.' },
          { text: 'You could have lost eight and still earned the same. You lost two, one moved to Saver, and you\'re earning 71% more. It worked.' },
        ],
        answer: 2,
      },
      {
        kind: 'sortGroups',
        prompt: 'Good sign or warning sign from the first weekend?',
        groups: ['Good sign', 'Warning sign'],
        items: [
          { text: 'Margin up from 75 to $128.25', group: 0 },
          { text: 'Two students said "too much for me now"', group: 1 },
          { text: 'One leaver moved to Saver', group: 0 },
          { text: 'A new student came via bring-a-friend', group: 0 },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the Chapter 4 idea to what happened.',
        pairs: [
          ['Test first', 'Hostel A before everyone'],
          ['Look after regulars', '16 until month end'],
          ['Deals with a reason', 'Bring-a-friend brought one'],
          ['Options catch leavers', 'One moved to Saver'],
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'The sum that takes the fear away.',
        template: 'Old margin [[1]] new margin per sale = sales you need to earn the [[2]].',
        blanks: [['divided by'], ['same']],
        distractors: ['plus', 'least'],
      },
      {
        kind: 'findBug',
        prompt: 'Which line of Clinton\'s weekend report draws the wrong conclusion?',
        lines: [
          'October weekend: 20 bags, 75 margin.',
          'November weekend: 19 bags, $128.25 margin.',
          'Two left; one moved to Saver; one new via a friend.',
          'Conclusion: fewer bags, so the rise failed.',
        ],
        bug: 3,
        fix: 'Conclusion: margin up 71%; watch the two leavers\' feedback.',
        explanation: 'Judge by margin, not bag count.',
      },
      {
        kind: 'typeAnswer',
        prompt: 'How much more margin did the November weekend earn than October\'s 75, in dollars?',
        answers: ['53.25', '$53.25'],
        placeholder: 'A number',
      },
      {
        kind: 'orderLines',
        prompt: 'Order the steps of a safe price rise.',
        lines: ['Work out how many customers you can afford to lose', 'Test on a small group', 'Announce with notice and reasons', 'Look after regulars', 'Check margin after the switch'],
      },
    ],
  },
  reflect: {
    prompt: 'For your own price rise: how many customers could you lose and still earn the same? Is that more or fewer than you feared?',
    starters: ['I could lose...', 'I feared...'],
  },
  notes: 'Chapter 4 challenge (fictional): October 20 bags × 375 = 7,500; at 675 margin, 7,500 ÷ 675 ≈ 11.1 → 12 bags needed (can lose 8 of 20). November weekend 19 × 675 = 12,825 (+5,325, +71%); 12 hours → ~$10.69/hour.',
};

export default lesson;

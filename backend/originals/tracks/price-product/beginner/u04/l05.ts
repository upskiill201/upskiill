import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 5. Checkpoint 1: lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: 'Checkpoint: rises and deals',
  summary: 'Rising costs force rising prices, discounts come out of the margin, good deals pay for themselves, and price rises need notice, reasons and care for regulars. Quick check before the test.',
  minutes: 12,
  milestone: 'CHECKPOINT',
  outcomes: ['Do discount maths without notes', 'Plan a fair price rise'],
  learn: [
    {
      kind: 'story',
      title: 'Message drafted',
      beats: [
        { speaker: 'narrator', text: 'The price-rise message sits in Clinton\'s drafts: notice, reasons, thanks, and the new photo.' },
        { speaker: 'david', text: 'Don\'t send it yet. First we test the new prices on one hostel.' },
      ],
    },
  ],
  apply: {
    scenario: 'Checkpoint 1: rises and deals.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'A product sells for 20 with a 15 cost. A 10% discount leaves what margin, in dollars?',
        answers: ['3'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'With that discount, how many times more sales are needed to earn the same (5 ÷ 3)?',
        options: [
          { text: '1.1 times', why: '5 ÷ 3 ≈ 1.67.' },
          { text: 'About $1.67 times' },
          { text: '3 times', why: 'Divide the old margin by the new one.' },
        ],
        answer: 1,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the idea to its lesson.',
        pairs: [
          ['Aunt Bea\'s 11', 'Costs rise, price follows'],
          ['10% off 18', '$1.80 off the margin'],
          ['Bring a friend', 'A deal that pays back'],
          ['Two weeks\' notice', 'A fair rise'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'Good deal or bad deal?',
        groups: ['Good', 'Bad'],
        items: [
          { text: 'Plan at 16 for four bags', group: 0 },
          { text: '20% off for anyone who asks', group: 1 },
          { text: 'Referral: 3 off each', group: 0 },
          { text: 'Express below its cost in exam week', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'clinton',
        message: 'What do I tell friends who still want 20% off?',
        prompt: "David's best reply?",
        options: [
          { text: 'Give them 50% off.', why: 'That\'s below cost.' },
          { text: 'Stop being friends.', why: 'Offer the fair options instead.' },
          { text: 'Same deal as everyone: Saver if money\'s tight, or the Plan for a real saving. Fair to all, and it still earns.' },
        ],
        answer: 2,
      },
      {
        kind: 'fillBlank',
        prompt: 'Discounts.',
        template: 'A discount comes out of your [[1]], so thin margins need big [[2]] increases.',
        blanks: [['margin'], ['sales']],
        distractors: ['costs', 'price'],
      },
      {
        kind: 'findBug',
        prompt: 'Which part of this price-rise plan is missing?',
        lines: [
          'Notice: two weeks.',
          'Reasons: two washers, no bag turned away.',
          'Something better: collection photos.',
          'Regulars: same new price as everyone, starting tomorrow.',
        ],
        bug: 3,
        fix: 'Regulars: keep 16 until month end, or join the Plan.',
        explanation: 'Thanking regulars is one of the four parts.',
      },
      {
        kind: 'typeAnswer',
        prompt: 'A Bea bag at 18 (cost $12.25). What is the margin, in dollars?',
        answers: ['5.75', '$5.75'],
        placeholder: 'A number',
      },
      {
        kind: 'orderLines',
        prompt: 'Order these deals from most to least costly to Clinton per new customer.',
        lines: ['Free first bag ($11.25)', 'Bring a friend (6)', 'Half-price first bag ($2.25)'],
      },
      {
        kind: 'mcq',
        prompt: 'Why did the price have to rise once Aunt Bea joined?',
        options: [
          { text: 'Her bags cost more, and at 15 they barely paid' },
          { text: 'She demanded it', why: 'She set her price; Clinton set his.' },
          { text: 'It didn\'t have to', why: 'At 15, a Bea bag leaves only $2.75.' },
        ],
        answer: 0,
      },
    ],
  },
  reflect: {
    prompt: 'Which deal or discount do you offer now? Does it pay for itself?',
    starters: ['I offer...', 'It pays back by...'],
  },
  notes: 'Checkpoint for Chapter 4 lessons 1-4. 2,000/1,500: margin 500, 10% → 300, ×1.67.',
};

export default lesson;

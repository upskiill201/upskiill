import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 1. Story: day 12, $63 left. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: '$63',
  summary: 'Niko\'s first month at university. Mum sent $1,500 on the 1st. On day 12 he checks his balance: $63. He hasn\'t bought anything big. So where did it go?',
  minutes: 11,
  outcomes: [
    'Meet Niko, Max, Emma and Miracle',
    'See why "I don\'t know where it went" is the real problem',
    'Decide the first move when money runs short',
  ],
  learn: [
    {
      kind: 'story',
      title: 'Day 12',
      beats: [
        { speaker: 'narrator', text: 'Boulder, the first month of the semester. Niko Mendes, 18, first-year Biomedical Engineering at STATE, is buying loaded fries outside his hall. The seller\'s payment app prompt pops up on his phone.' },
        { speaker: 'narrator', text: 'Under it, his balance. $63.' },
        { speaker: 'kofi', text: 'Sixty-three? Mum sent $1,500 on the 1st. It\'s the 12th. I haven\'t bought anything big. Not one thing.' },
        { speaker: 'yaw', text: 'Chale, relax. Money comes, money goes. Come, I\'ll buy you a Malta.' },
        { speaker: 'narrator', text: 'Max Bergman, his roommate from Pueblo. New sneakers every other week. Buys loaded fries for the whole corridor. Still owes Niko $200 from day 3.' },
        { speaker: 'kofi', text: 'Eighteen days left. $63. That\'s... $3.50 a day.' },
        { speaker: 'narrator', text: 'His phone buzzes. A voice note from Mum, recorded at her cloth stall in Union Market, Denver. Traffic and trading in the background.' },
        { speaker: 'narrator', text: '"Niko. You are settling well? Study hard, eh. How is the money holding?"' },
        { speaker: 'tey', text: 'Right. This is a missing-money case, and you and I are the detectives. Nothing big was bought, and still $1,437 vanished in twelve days. By the end of this chapter, we\'ll know exactly where it went.' },
      ],
      choice: {
        prompt: 'What should Niko do first?',
        options: [
          { text: 'Find out exactly where the $1,437 went.', outcome: 'Yes. You can\'t fix a leak you can\'t see. Any plan he makes without this is a guess.', best: true },
          { text: 'Ask Mum for more money tonight.', outcome: 'Maybe later, but more money poured into the same leaks disappears the same way. And he still won\'t know why.' },
          { text: 'Wait for Max to pay back the $200.', outcome: 'That helps a little, if it comes. It doesn\'t explain the other $1,237.' },
        ],
      },
    },
    {
      kind: 'callout',
      tone: 'remember',
      text: 'Bring your own money to this course: an allowance, a salary, side-hustle money, whatever comes in. Every lesson ends by turning the idea onto yours.',
    },
  ],
  apply: {
    scenario: 'The case of the missing dollars.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'Mum sent $1,500. Niko has $63 left. How many dollars are missing?',
        answers: ['1437', '1,437', '$1,437', '$1437'],
        placeholder: 'A number',
        explanation: '1,500 − 63 = 1,437. That\'s the case.',
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each person to who they are.',
        pairs: [
          ['Niko', 'First-year student with $63 left'],
          ['Max', 'Generous roommate who owes $200'],
          ['Mum', 'Sends money from her stall in Union Market'],
          ['Tey', 'Your partner on the case'],
        ],
      },
      {
        kind: 'mcq',
        prompt: 'What is Niko\'s real problem right now?',
        options: [
          { text: 'He spent $1,437 on one big thing', why: 'He didn\'t buy anything big. That\'s what makes it a mystery.' },
          { text: 'He doesn\'t know where his money went' },
          { text: 'Mum didn\'t send enough', why: 'Maybe, maybe not. He can\'t tell until he knows where it went.' },
        ],
        answer: 1,
      },
      {
        kind: 'mcq',
        prompt: '$63 for 18 days is about how much a day?',
        options: [
          { text: '$10', why: '18 × 10 = 180. He has 63.' },
          { text: '$6', why: '18 × 6 = 108. Still too much.' },
          { text: '$3.50' },
        ],
        answer: 2,
        explanation: '63 ÷ 18 = 3.5. Not enough for one plate of food a day.',
      },
      {
        kind: 'sortGroups',
        prompt: 'Which of these is a fact Niko knows, and which is a guess?',
        groups: ['Fact', 'Guess'],
        items: [
          { text: '$1,500 came in on the 1st', group: 0 },
          { text: '"I didn\'t really spend much"', group: 1 },
          { text: 'Max owes him $200', group: 0 },
          { text: '"It must be the food"', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'yaw',
        message: 'Chale, money comes, money goes. Why are you stressing?',
        prompt: 'Niko\'s best reply?',
        options: [
          { text: 'Because I have $63 for 18 days and no idea where $1,437 went. I need to find out.' },
          { text: 'You\'re right, I\'ll stop thinking about it.', why: 'Ignoring it means day 12 happens again next month.' },
          { text: 'Because you owe me $200 and it\'s all your fault.', why: 'Max owes him $200, not $1,437. Blaming one person skips the real search.' },
        ],
        answer: 0,
      },
      {
        kind: 'fillBlank',
        prompt: 'The detective\'s rule.',
        template: 'You can\'t fix a [[1]] you can\'t [[2]].',
        blanks: [['leak'], ['see']],
        distractors: ['friend', 'pay'],
      },
      {
        kind: 'findBug',
        prompt: 'Niko\'s plan for next month. Which line will cause day 12 to happen again?',
        lines: [
          'Mum sends $1,500 on the 1st.',
          'I spend it the same way as this month.',
          'I check my balance only when a payment fails.',
          'I hope it lasts.',
        ],
        bug: 2,
        fix: 'Check where the money is going every week, before it runs out.',
        explanation: 'Checking only when it\'s gone means finding out on day 12 again. Spending "the same way" is a problem too, but he can\'t change it until he can see it.',
      },
      {
        kind: 'orderLines',
        prompt: 'Order the detective\'s steps for this case.',
        lines: ['Find out what came in', 'Find every payment that went out', 'Group the payments', 'Find the biggest leaks', 'Then make a plan'],
      },
      {
        kind: 'mcq',
        prompt: 'Mum asks, "How is the money holding?" Which answer is honest without panicking her?',
        options: [
          { text: '"It\'s fine, Mum."', why: 'It isn\'t, and he knows it. Small lies about money tend to grow.' },
          { text: '"Please send $1,000 more, it\'s an emergency."', why: 'He doesn\'t know what\'s going on yet, so he can\'t say what he needs.' },
          { text: '"It\'s going faster than I planned. I\'m working out why, and I\'ll tell you what I find."' },
        ],
        answer: 2,
        explanation: 'Honest, calm, and it buys him time to solve the case. Whether Niko actually says it is another story.',
      },
    ],
  },
  reflect: {
    prompt: 'Think about your last month. If someone asked you where your money went, how much of it could you explain without checking?',
    starters: ['I could explain about...', 'The part I\'m not sure about is...'],
  },
  deepen: {
    title: 'You\'re not bad with money',
    summary: 'Running out before the end of the month is one of the most common money experiences there is, at every income level. It\'s rarely about one big mistake. It\'s about not being able to see the money while it\'s moving. This course fixes the seeing first.',
  },
  notes: 'Story numbers are fictional: allowance $1,500 by mobile money on the 1st; day 12 balance $63; $1,437 spent; 18 days left = $3.50/day. Setting: KNUST, Kumasi, Ghana. Niko per CAST.md (after Study Smarter with AI); Max Boateng new course-only character (Takoradi); Mum narrated, sells cloth at Makola Market, Accra. "Chale" = Ghanaian slang for friend. Malta = popular malt drink.',
};

export default lesson;

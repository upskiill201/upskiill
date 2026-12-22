import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 4. Step-by-step: tracking a raise, before vs after. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: 'Before and after the raise',
  summary: 'Ada lays two months side by side: the month before the raise and last month. Five lines grew. One shrank. Step by step, here\'s how to find exactly where extra income went.',
  minutes: 11,
  outcomes: [
    'Compare two months of spending line by line',
    'Find the lines that grew and by how much',
    'Turn the difference into a clear list',
  ],
  learn: [
    {
      kind: 'steps',
      title: 'Find where the raise went',
      steps: [
        { title: '1. Pick two months', body: 'One before the change, one after. Ada: the month before her raise, and last month.' },
        { title: '2. Use the same categories for both', body: 'Transport, food, phone, fitness, subscriptions, clothes, savings, and so on. Same list, two columns.' },
        { title: '3. Fill each column from your history', body: 'Bank and payment app history, plus card statements. Round to the nearest $10.' },
        { title: '4. Subtract', body: 'After minus before, for every line. Ada: transport +$350, food +$250, phone +$200 (new), gym +$120 (new), subscriptions +$80, savings −$400.' },
        { title: '5. Check it adds up', body: 'The increases ($1,000) should equal the raise ($600) plus the drop in saving ($400). If they don\'t, something is missing.' },
        { title: '6. List the growers, biggest first', body: 'This is your creep list. Ada\'s: transport, food, phone, gym, subscriptions.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'tip',
      text: 'Same categories, two months, subtract. The lines that grew are where your extra money went.',
    },
  ],
  apply: {
    scenario: 'Ada\'s two columns.',
    items: [
      {
        kind: 'orderLines',
        prompt: 'Order the steps.',
        lines: ['Pick two months', 'Use the same categories', 'Fill each column', 'Subtract line by line', 'Check it adds up', 'List the growers'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'Transport: $400 before, $750 after. How much did it grow?',
        answers: ['350', '$350'],
        placeholder: 'A number',
      },
      {
        kind: 'typeAnswer',
        prompt: 'Add the growers: 350 + 250 + 200 + 120 + 80.',
        answers: ['1000', '1,000', '$1,000', '$1000'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Increases $1,000 = raise $600 + ... what?',
        options: [
          { text: 'A loan', why: 'Her numbers add up without one.' },
          { text: 'Nothing; it doesn\'t add up', why: '600 + 400 = 1,000.' },
          { text: 'The $400 drop in saving' },
        ],
        answer: 2,
      },
      {
        kind: 'sortGroups',
        prompt: 'Grew, new, or shrank?',
        groups: ['Grew', 'New', 'Shrank'],
        items: [
          { text: 'Transport', group: 0 },
          { text: 'Phone instalment', group: 1 },
          { text: 'Savings', group: 2 },
          { text: 'Gym membership', group: 1 },
          { text: 'Food', group: 0 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'Can I just compare totals? Lines take ages.',
        prompt: 'Tey\'s best reply?',
        options: [
          { text: 'Sure, totals are enough.', why: 'Totals hide which upgrade did it.' },
          { text: 'Totals tell you that it grew. Lines tell you where. You can\'t change a total; you can change a line.' },
          { text: 'Don\'t compare at all.', why: 'Then the raise stays a mystery.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'The method.',
        template: 'Same [[1]], two [[2]], subtract.',
        blanks: [['categories'], ['months']],
        distractors: ['friends', 'banks'],
      },
      {
        kind: 'findBug',
        prompt: 'Which step will give Ada the wrong answer?',
        lines: [
          'Use my real bank and payment app history.',
          'Use different categories for each month.',
          'Round to the nearest $10.',
        ],
        bug: 1,
        fix: 'Use the same categories for both months.',
        explanation: 'If the categories differ, the lines can\'t be compared.',
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each grower to how much it grew.',
        pairs: [
          ['Transport', '+$350'],
          ['Food', '+$250'],
          ['Phone', '+$200'],
          ['Gym', '+$120'],
        ],
      },
      {
        kind: 'mcq',
        prompt: 'What is the "creep list"?',
        options: [
          { text: 'A list of things to buy', why: 'It\'s where the raise went.' },
          { text: 'A list of debts', why: 'Ada doesn\'t have new debts besides the phone.' },
          { text: 'The lines that grew after the raise, biggest first' },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: 'Compare two of your months: before and after a change (a new job, a raise, moving out). Which lines grew?',
    starters: ['Before:...', 'After:...', 'Grew most:...'],
  },
  deepen: {
    title: 'The phone instalment',
    summary: 'Monthly instalments count as spending every month until they end. Ada\'s $200 phone plan runs 12 months: $2,400 in total. Always write instalments as lines, not as one past purchase.',
  },
  notes: 'Running numbers (needs-wants.ts): creep +100,000 = raise 60,000 + savings drop 40,000. Phone instalment $200 × 12 months = $2,400.',
};

export default lesson;

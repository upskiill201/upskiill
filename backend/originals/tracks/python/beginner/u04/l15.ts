import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 15 — Checkpoint 3. Reviews lessons 11–14: input(), input is text, converting, escapes. */
const lesson: OriginalLesson = {
  key: 'l15',
  title: 'Checkpoint: the tracker asks',
  summary: 'Members now type their own names and amounts into the tracker on Ada\'s phone. It cleans them, converts them and prints a two-line receipt. Quick check before the full receipt.',
  minutes: 12,
  milestone: 'CHECKPOINT',
  outcomes: ['Ask for input and convert it correctly', 'Print several lines with escapes'],
  learn: [
    {
      kind: 'story',
      title: 'Pay day queue',
      beats: [
        { speaker: 'narrator', text: 'A queue at Ada\'s desk. Each member types their name and amount. The tracker answers: "Name: Kira / Paid: 1200".' },
        { speaker: 'narrator', text: 'Timur types "1,200 " with a comma and a space. It still works. He looks almost disappointed.' },
      ],
    },
  ],
  apply: {
    scenario: 'Checkpoint 3: asking and converting.',
    items: [
      {
        kind: 'writeCode',
        prompt: 'Ask "Your name: ", clean it with .strip().title(), and print Welcome, Kira',
        starter: '',
        solution: 'name = input("Your name: ").strip().title()\nprint(f"Welcome, {name}")\n',
        hint: 'input(...).strip().title()',
        stdin: ['  KIRA '],
        checks: [{ message: 'Print Welcome, Kira', outputIncludes: 'Welcome, Kira' }],
      },
      {
        kind: 'mcq',
        prompt: 'The user types 1200. What is type(input("? "))?',
        options: [
          { text: "<class 'int'>", why: 'input() always returns text.' },
          { text: "<class 'str'>" },
          { text: "<class 'float'>", why: 'Always str.' },
        ],
        answer: 1,
      },
      {
        kind: 'writeCode',
        prompt: 'Ask "Amount: ", clean out commas, convert to int and print it plus 15',
        starter: '',
        solution: 'amount = int(input("Amount: ").replace(",", ""))\nprint(amount + 15)\n',
        hint: 'int(input(...).replace(",", ""))',
        stdin: ['1,200'],
        checks: [{ message: 'Print 1215', outputIncludes: '1215' }],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the code to the result.',
        pairs: [
          ['"A\\nB"', 'Two lines'],
          ['"30" + "0"', '"300"'],
          ['int("30") + 0', '30'],
          ['len("\\t")', '1'],
        ],
      },
      {
        kind: 'findBug',
        prompt: 'Which line still treats the answer as text?',
        language: 'python',
        lines: ['months = input("Months: ")', 'total = months * 1200', 'print(total)'],
        bug: 1,
        fix: 'total = int(months) * 1200',
        explanation: 'months is text, so * repeats it 1200 times. Convert first.',
      },
      {
        kind: 'sortGroups',
        prompt: 'int(), float() or neither?',
        groups: ['int()', 'float()', 'Leave as text'],
        items: [
          { text: 'Months paid', group: 0 },
          { text: 'An amount with cents, like 125.00', group: 1 },
          { text: 'A member\'s name', group: 2 },
          { text: 'A bank reference', group: 2 },
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Print a two-line receipt with one print: Name: Kira, then Paid: 1200',
        starter: 'name = "Kira"\npaid = 1200\n',
        solution: 'name = "Kira"\npaid = 1200\nprint(f"Name: {name}\\nPaid: {paid}")\n',
        hint: 'One f-string with \\n in the middle.',
        checks: [{ message: 'Print the two lines', outputEquals: 'Name: Kira\nPaid: 1200' }],
      },
      {
        kind: 'fillBlank',
        prompt: 'Ask, clean and convert.',
        language: 'python',
        template: 'amount = [[1]](input("Amount: ").[[2]]())',
        blanks: [['int'], ['strip']],
        distractors: ['str', 'title'],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'The user types 3. What does the second line print?',
        code: 'n = input("? ")\nprint(n + n)',
        language: 'python',
        options: [
          { text: '33' },
          { text: '6', why: 'n is text, so + joins.' },
          { text: 'An error', why: 'Joining two strings is fine.' },
        ],
        answer: 0,
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'Timur typed "1,200 " and it still worked. Which two methods saved you?',
        prompt: "Ada's answer?",
        options: [
          { text: '.title() and .upper().', why: 'Those change capitals, not spaces or commas.' },
          { text: 'Luck.', why: 'Cleaning on the way in.' },
          { text: '.strip() for the space and .replace(",", "") for the comma, before int().' },
        ],
        answer: 2,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the steps for a safe amount.',
        lines: ['Ask with input()', 'Strip the spaces', 'Remove the commas', 'Convert with int()', 'Do the maths'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'What does print("Ada\\tTimur") put between the two names?',
        answers: ['tab', 'a tab', 'a tab character'],
        placeholder: 'One word',
      },
    ],
  },
  reflect: {
    prompt: 'Timur tried to break the tracker by typing oddly. Why is it worth testing your own programs the way a cheeky user would?',
    starters: ['A cheeky user would...', 'Testing that way...'],
  },
  notes: 'Checkpoint for Chapter 4 lessons 11-14. "  KIRA ".strip().title() = "Kira"; int("30,000".replace(",", "")) + 1500 = 31500; "3" + "3" = "33".',
};

export default lesson;

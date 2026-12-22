import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 10 — Checkpoint 2. Reviews lessons 6–9: case methods, strip, replace, in. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: 'Checkpoint: one Timur',
  summary: 'For the first time, March\'s three Timurs come out as one: "Timur". Amounts like "$1,200" turn into 1200. Quick check before the tracker starts asking questions.',
  minutes: 12,
  milestone: 'CHECKPOINT',
  outcomes: ['Clean names and amounts with string methods', 'Search text with in'],
  learn: [
    {
      kind: 'story',
      title: 'Friday, cleaning day',
      beats: [
        { speaker: 'narrator', text: 'Ada runs every name through .strip().title(). "TIMUR ", "tunde" and " Timur" all come out "Timur".' },
        { speaker: 'narrator', text: 'In the group chat, Timur: "So I only paid once?" Ada: "Yes. Once."' },
      ],
    },
  ],
  apply: {
    scenario: 'Checkpoint 2: cleaning text.',
    items: [
      {
        kind: 'writeCode',
        prompt: 'Clean the name with .strip().title() and print whether it equals "Timur"',
        starter: 'raw = "  tIMUR "\n',
        solution: 'raw = "  tIMUR "\nprint(raw.strip().title() == "Timur")\n',
        hint: 'raw.strip().title() == "Timur"',
        checks: [{ message: 'Print True', outputEquals: 'True' }],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print("naomi osborne".title())',
        language: 'python',
        options: [
          { text: 'Naomi osborne', why: '.title() capitalises every word.' },
          { text: 'Naomi Osborne' },
          { text: 'NAOMI OSBORNE', why: 'That\'s .upper().' },
        ],
        answer: 1,
      },
      {
        kind: 'writeCode',
        prompt: 'Turn "$1,250" into the number 1250 and print it',
        starter: 'note = "$1,250"\n',
        solution: 'note = "$1,250"\nprint(int(note.replace("$", "").replace(",", "")))\n',
        hint: 'Two .replace() calls, then int().',
        checks: [{ message: 'Print 1250', outputEquals: '1250' }],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the job to the method.',
        pairs: [
          ['Remove spaces at the ends', '.strip()'],
          ['Swap text for other text', '.replace()'],
          ['Make every letter small', '.lower()'],
          ['Capital at each word', '.title()'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'note = "CLUB MARCH KIRA". True or False?',
        groups: ['True', 'False'],
        items: [
          { text: '"kira" in note.lower()', group: 0 },
          { text: '"kira" in note', group: 1 },
          { text: '"KIRA" in note', group: 0 },
          { text: '"april" in note.lower()', group: 1 },
        ],
      },
      {
        kind: 'findBug',
        prompt: 'Which line forgets to keep the cleaned name?',
        language: 'python',
        lines: ['name = " Beth "', 'name.strip()', 'print(len(name))'],
        bug: 1,
        fix: 'name = name.strip()',
        explanation: 'Methods return a new string; store it, or len() still sees the spaces (6).',
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print(" Ada ".strip().upper())',
        language: 'python',
        options: [
          { text: ' ADA ', why: '.strip() ran first and removed the spaces.' },
          { text: 'ADA' },
          { text: 'Ada', why: '.upper() makes all capitals.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'Clean a name for storing.',
        language: 'python',
        template: 'name = raw.[[1]]().[[2]]()',
        blanks: [['strip'], ['title']],
        distractors: ['upper', 'replace'],
      },
      {
        kind: 'writeCode',
        prompt: 'Print whether the note mentions beth, whatever the capitals',
        starter: 'note = "Pot April BETH"\n',
        solution: 'note = "Pot April BETH"\nprint("beth" in note.lower())\n',
        hint: '"beth" in note.lower()',
        checks: [{ message: 'Print True', outputEquals: 'True' }],
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'Timur asks: "So I only paid once?" How do you explain the three Timurs?',
        prompt: "Ada's best reply?",
        options: [
          { text: 'The bank kept what people typed: TIMUR, timur, Timur. Python saw three names. Cleaned, it\'s one Timur, one payment.' },
          { text: 'Python made a mistake.', why: 'Python was exact. The names needed cleaning.' },
          { text: 'You paid three times!', why: 'He paid once; the name was written three ways.' },
        ],
        answer: 0,
      },
      {
        kind: 'orderLines',
        prompt: 'Order the amount clean-up.',
        language: 'python',
        lines: ['note = "$1,200"', 'digits = note.replace("$", "")', 'digits = digits.replace(",", "")', 'amount = int(digits)', 'print(amount + 15)'],
      },
      {
        kind: 'typeAnswer',
        prompt: 'What does print("  KIRA".strip().title()) show?',
        answers: ['Kira'],
        placeholder: 'Output',
      },
    ],
  },
  reflect: {
    prompt: 'The "three Timurs" weren\'t anyone\'s fault: data just arrives messy. Where has messy data caused an argument you\'ve seen?',
    starters: ['The argument was about...', 'Cleaning would have...'],
  },
  notes: 'Checkpoint for Chapter 4 lessons 6-9. "  tIMUR ".strip().title() == "Timur"; "N25,500" -> 25500; len(" Beth ") = 6.',
};

export default lesson;

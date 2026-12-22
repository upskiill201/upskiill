import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 6 — .upper(), .lower(), .title(): consistent capitals, and methods return new strings. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: '.upper(), .lower(), .title()',
  summary: '"TIMUR", "timur" and "Timur" are one person written three ways. Ada\'s first cleaning tool: make the capitals the same before comparing.',
  minutes: 11,
  outcomes: [
    'Change capitals with .upper(), .lower() and .title()',
    'Compare names whatever their capitals',
    'Know that a method gives back a new string',
  ],
  learn: [
    {
      kind: 'compare',
      title: 'Before and after',
      before: {
        label: 'As typed',
        text: '"TIMUR", "timur", "Timur". Three different strings: == says False.',
      },
      after: {
        label: 'After .lower()',
        text: '"timur", "timur", "timur". Identical: == says True. Or use .title() for display: "Timur".',
      },
      notes: [
        'A method is a function that belongs to a value. You call it with a dot: name.lower().',
        '.upper() makes ALL CAPITALS, .lower() makes all small letters, .title() makes A Capital At The Start Of Each Word.',
        'Methods don\'t change the original: strings can\'t be changed. name.lower() gives you a new string. Store it if you want to keep it: name = name.lower().',
      ],
    },
    {
      kind: 'tryIt',
      title: 'One Timur',
      caption: 'Lowercase both, then compare.',
      code: 'from_bank = "TIMUR"\nfrom_chat = "timur"\n\nprint(from_bank == from_chat)\nprint(from_bank.lower() == from_chat.lower())\nprint(from_bank.title())\n',
      challenge: 'Try "naomi osborne".title(). What happens to the second word?',
    },
  ],
  apply: {
    scenario: 'Making the capitals agree.',
    items: [
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print("beth".upper())',
        language: 'python',
        options: [
          { text: 'BETH' },
          { text: 'Beth', why: 'That\'s .title().' },
          { text: 'beth', why: '.upper() makes every letter a capital.' },
        ],
        answer: 0,
      },
      {
        kind: 'writeCode',
        prompt: 'Print the bank\'s name as Title Case: Timur',
        starter: 'from_bank = "TIMUR"\n',
        solution: 'from_bank = "TIMUR"\nprint(from_bank.title())\n',
        hint: 'from_bank.title()',
        checks: [
          { message: 'Print Timur', outputEquals: 'Timur' },
          { message: 'Use .title()', codeIncludes: '.title()' },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the code to the result.',
        pairs: [
          ['"ada".upper()', 'ADA'],
          ['"BETH".lower()', 'beth'],
          ['"kira ade".title()', 'Kira Ade'],
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Print whether the two names match when both are lowercased',
        starter: 'a = "TIMUR"\nb = "Timur"\n',
        solution: 'a = "TIMUR"\nb = "Timur"\nprint(a.lower() == b.lower())\n',
        hint: 'a.lower() == b.lower()',
        checks: [
          { message: 'Print True', outputEquals: 'True' },
          { message: 'Use .lower()', codeIncludes: '.lower()' },
        ],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'name = "BETH"\nname.lower()\nprint(name)',
        language: 'python',
        options: [
          { text: 'beth', why: '.lower() gave back a new string, but it wasn\'t stored.' },
          { text: 'BETH' },
          { text: 'Beth', why: 'Nothing was stored, so name is unchanged.' },
        ],
        answer: 1,
      },
      {
        kind: 'findBug',
        prompt: 'Ada wants name to stay lowercase. Which line forgets to store the result?',
        language: 'python',
        lines: ['name = "TIMUR"', 'name.lower()', 'print(name)'],
        bug: 1,
        fix: 'name = name.lower()',
        explanation: 'Strings can\'t change. The method returns a new one; store it.',
      },
      {
        kind: 'sortGroups',
        prompt: 'Which method?',
        groups: ['.upper()', '.lower()', '.title()'],
        items: [
          { text: 'Shouting heading: OFFICE CLUB', group: 0 },
          { text: 'Comparing names fairly', group: 1 },
          { text: 'Showing a name nicely: Naomi Osborne', group: 2 },
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'Lowercase both names before comparing.',
        language: 'python',
        template: 'print(a.[[1]]() == b.[[2]]())',
        blanks: [['lower'], ['lower']],
        distractors: ['upper', 'title'],
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'Should I store names lowercase or in title case?',
        prompt: "Arjun's best reply?",
        options: [
          { text: 'Store them however people type them.', why: 'That\'s how the three Timurs happened.' },
          { text: 'Always uppercase.', why: 'Fine for comparing, but SHOUTY on member cards.' },
          { text: 'Pick one rule for storing and comparing, like title case, and apply it to every name that comes in.' },
        ],
        answer: 2,
      },
      {
        kind: 'typeAnswer',
        prompt: 'What does print("ada lovelace".title()) show?',
        answers: ['Ada Lovelace'],
        placeholder: 'Output',
      },
    ],
  },
  reflect: {
    prompt: 'A rule like "always store names in title case" prevents a whole class of problems. What simple rule would prevent mistakes in your work?',
    starters: ['A simple rule would be...', 'It would stop...'],
  },
  deepen: {
    title: '.casefold()',
    summary: 'For comparing text in any language, Python has .casefold(): a stronger .lower(). The German ß, for example, casefolds to "ss".',
  },
  notes: 'str.upper(), str.lower(), str.title(), str.casefold() (Python docs, String Methods). Strings are immutable; methods return new strings. "ß".casefold() == "ss".',
};

export default lesson;

import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 8 — .replace(): swap one piece of text for another, everywhere it appears. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: '.replace()',
  summary: 'Some members type amounts as "1,200" or "$1200" in the payment note. Ada needs just the digits before int() can turn them into numbers. .replace() swaps out the bits she doesn\'t want.',
  minutes: 11,
  outcomes: [
    'Swap text with .replace(old, new)',
    'Remove characters by replacing them with ""',
    'Clean an amount before int()',
  ],
  learn: [
    {
      kind: 'text',
      html: '<p><code>text.replace(old, new)</code> gives a new string with <strong>every</strong> <code>old</code> swapped for <code>new</code>.</p><p><code>"1,200".replace(",", "")</code> replaces each comma with nothing, so you get <code>"1200"</code>. Then <code>int("1200")</code> works. Without the replace, <code>int("1,200")</code> is a ValueError.</p>',
    },
    {
      kind: 'text',
      html: '<p>You can chain replaces: <code>"$1,200".replace("$", "").replace(",", "")</code> is <code>"1200"</code>. And like every string method, <code>.replace()</code> doesn\'t change the original: store the result.</p>',
    },
    {
      kind: 'tryIt',
      title: 'Cleaning an amount',
      caption: 'Text in, number out.',
      code: 'note = "$1,200"\n\ndigits = note.replace("$", "").replace(",", "")\nprint(digits)\nprint(int(digits) + 15)\n',
      challenge: 'Try int("1,200") on its own. Read the error.',
    },
  ],
  apply: {
    scenario: 'Cleaning payment notes.',
    items: [
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print("1,200".replace(",", ""))',
        language: 'python',
        options: [
          { text: '1200' },
          { text: '1,200', why: '.replace() removed the comma.' },
          { text: '30 000', why: 'It was replaced with "", nothing.' },
        ],
        answer: 0,
      },
      {
        kind: 'writeCode',
        prompt: 'Remove the comma, turn it into a number with int(), and print it',
        starter: 'amount = "1,200"\n',
        solution: 'amount = "1,200"\nprint(int(amount.replace(",", "")))\n',
        hint: 'int(amount.replace(",", ""))',
        checks: [
          { message: 'Print 1200', outputEquals: '1200' },
          { message: 'Use .replace()', codeIncludes: '.replace(' },
        ],
      },
      {
        kind: 'matchPairs',
        prompt: 'Match the code to the result.',
        pairs: [
          ['"$500".replace("$", "")', '500'],
          ['"a-b-c".replace("-", "")', 'abc'],
          ['"POT 2026".replace(" ", "-")', 'POT-2026'],
        ],
      },
      {
        kind: 'writeCode',
        prompt: 'Clean "$1,200" into the number 1200 and print it',
        starter: 'note = "$1,200"\n',
        solution: 'note = "$1,200"\nprint(int(note.replace("$", "").replace(",", "")))\n',
        hint: 'Two replaces, then int().',
        checks: [{ message: 'Print 1200', outputEquals: '1200' }],
      },
      {
        kind: 'findBug',
        prompt: 'Which line gives a ValueError?',
        language: 'python',
        lines: ['amount = "1,200"', 'print(int(amount))', 'print(int(amount.replace(",", "")))'],
        bug: 1,
        fix: 'print(int(amount.replace(",", "")))',
        explanation: 'int() can\'t read the comma. Remove it first.',
      },
      {
        kind: 'sortGroups',
        prompt: 'Will int() accept it?',
        groups: ['Yes', 'ValueError'],
        items: [
          { text: '"1200"', group: 0 },
          { text: '"1,200"', group: 1 },
          { text: '"$1200"', group: 1 },
          { text: '" 1200 "', group: 0 },
        ],
      },
      {
        kind: 'fillBlank',
        prompt: 'Remove every comma.',
        language: 'python',
        template: 'digits = amount.replace([[1]], [[2]])',
        blanks: [['","'], ['""']],
        distractors: ['" "', '"."'],
      },
      {
        kind: 'mcq',
        variant: 'predictOutput',
        prompt: 'What does this print?',
        code: 'print("Timur Timur".replace("Timur", "Beth"))',
        language: 'python',
        options: [
          { text: 'Beth Timur', why: '.replace() swaps every match, not just the first.' },
          { text: 'Beth Beth' },
          { text: 'Timur Timur', why: 'It returns the replaced string.' },
        ],
        answer: 1,
      },
      {
        kind: 'chatReply',
        from: 'arjun',
        message: 'int(" 1200 ") works but int("1,200") doesn\'t. Why?',
        prompt: "Ada's best answer?",
        options: [
          { text: 'int() hates commas.', why: 'Sort of. The point is: clean it with .replace().' },
          { text: 'It\'s random.', why: 'int() follows clear rules.' },
          { text: 'int() ignores spaces at the ends, but a comma is inside the number, so it has to be replaced first.' },
        ],
        answer: 2,
      },
      {
        kind: 'typeAnswer',
        prompt: 'What does print("2026-03".replace("-", "/")) show?',
        answers: ['2026/03'],
        placeholder: 'Output',
      },
    ],
  },
  reflect: {
    prompt: 'People write the same amount many ways ($1.2k, 1,200, $1200). What other data comes in "creative" formats?',
    starters: ['People write...', 'I\'d clean it by...'],
  },
  deepen: {
    title: 'Limit the replacements',
    summary: '.replace() takes an optional count: "a-b-c".replace("-", "", 1) only replaces the first: "ab-c".',
  },
  notes: 'str.replace(old, new[, count]) replaces all occurrences by default (Python docs, String Methods). int() accepts surrounding whitespace but not commas (Built-in Functions: int). "N" is a common plain-text stand-in for the dollar sign.',
};

export default lesson;

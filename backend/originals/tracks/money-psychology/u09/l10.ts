import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 10 (Unit Challenge) — doom and too-good stories, tested in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Story Month`,
  summary: `A crash forecast, a too-good offer and Dad's gloom at dinner. Can Maya check every story before she acts?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 9 in one month of choices`,
    `Check stories before acting on them`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's story month`,
      owner: `Maya, age 29`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4800 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1830 },
        { section: `expenses`, label: `Saving`, amount: 1470 },
        { section: `assets`, label: `Emergency cash`, amount: 16500 },
        { section: `assets`, label: `Index fund`, amount: 21000 },
      ],
      moves: [
        {
          prompt: `A famous commentator: "The biggest crash in history is coming this year. Get out now."`,
          options: [
            { text: `Sell everything`, changes: [{ section: `assets`, label: `Index fund`, amount: -21000 }, { section: `assets`, label: `Emergency cash`, amount: 21000 }], note: `Doom sounded smart. She checked nothing.` },
            { text: `Run the story check, wait 48 hours, stay invested`, changes: [], note: `She finds he's predicted the same crash every year for a decade.`, best: true },
          ],
        },
        {
          prompt: `A message: "Join our trading club: 3% a week, guaranteed. Only 10 spots left!"`,
          options: [
            { text: `Put $3,000 in before the spots go`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -3000 }, { section: `assets`, label: `Trading club`, amount: 3000 }], note: `Urgency and a huge promise did the thinking.` },
            { text: `Name the feelings, look for a checkable fact, find none, delete`, changes: [], note: `Belonging, hope and urgency, with no facts underneath.`, best: true },
          ],
        },
        {
          prompt: `At dinner, Dad says the economy is "built on sand" and she should keep everything in cash.`,
          options: [
            { text: `Agree, and stop investing`, changes: [{ section: `expenses`, label: `Saving`, amount: -735 }, { section: `assets`, label: `Emergency cash`, amount: 735 }], note: `She let gloom sound smarter than the long-run record.` },
            { text: `Keep her cash cushion and her monthly investing`, changes: [], note: `Cautious about next year, optimistic about the next 20.`, best: true },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: the story month.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Maya find when she checked the commentator?`,
        options: [
          { text: `He's always been right`, why: `He'd predicted the same crash for a decade.` },
          { text: `He's a famous investor with a great record`, why: `His crash calls kept missing.` },
          { text: `He'd predicted the same crash every year for a decade` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Which lesson does each choice use?`,
        groups: [`Seduction of pessimism`, `Appealing stories`],
        items: [
          { text: `Not selling on the crash forecast`, group: 0 },
          { text: `Deleting the trading club message`, group: 1 },
          { text: `Keeping investing despite Dad's gloom`, group: 0 },
          { text: `Noticing "only 10 spots left"`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Chapter 9 in a line.`,
        template: `Doom sounds [[1]] and hope sounds [[2]]: check both.`,
        blanks: [[`smart`, `clever`], [`true`]],
        distractors: [`silly`, `cheap`],
      },
      {
        kind: `mcq`,
        prompt: `What feelings did the trading club message press on?`,
        options: [
          { text: `Belonging, hope and urgency` },
          { text: `Boredom`, why: `The opposite.` },
          { text: `None; it was just facts`, why: `No facts at all.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `What weekly return did the trading club "guarantee"? (a number, percent)`,
        answers: [`3`, `3%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's month review. Which line breaks the chapter's ideas?`,
        lines: [`I checked the crash forecast.`, `I deleted the club message.`, `Dad sounded so wise that next time I'll follow his gloom.`],
        bug: 2,
        fix: `Dad sounded wise, but I'll check the long-run record first.`,
        explanation: `Sounding wise isn't being right.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to its picture.`,
        pairs: [
          [`Doom sounds smart`, `Sunday dinner`],
          [`Wanting it to be true`, `Sam's 40% coin`],
          [`Felt like the end`, `Nora's list of five scares`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which step of the story check would have stopped Sam's coin?`,
        options: [
          { text: `None; it was a good investment`, why: `Withdrawals were paused.` },
          { text: `Finding one checkable fact` },
          { text: `Asking how people will react`, why: `Useful, but the fact check was missing.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's story month.`,
        lines: [`A crash forecast scares her`, `She checks and waits`, `A trading club tempts her`, `She finds no facts and deletes it`, `She keeps investing despite Dad's gloom`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's balanced line.`,
        tiles: [`Optimistic`, `about`, `the`, `next`, `20`],
        distractors: [`year`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Writing what actually happened after each scare`, group: 0 },
          { text: `Believing his boom would never end`, group: 1 },
          { text: `Planning for "I don't know"`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 9?`,
        options: [
          { text: `Believe the most confident voice`, why: `Confidence isn't evidence.` },
          { text: `Trust only bad news`, why: `Bad news sounds smarter, not truer.` },
          { text: `Check every money story, gloomy or glowing, before you act` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: count how many money stories reached you this week (news, chats, ads). How many did you act on? How many would pass the check?`,
    starters: [`Stories this week:...`, `Acted on:...`, `Would pass the check:...`],
  },
  deepen: {
    title: `Next: your money mind`,
    summary: `Nine chapters, one notebook. In the last chapter, Maya finds Nora's own rules on the final pages, and writes hers.`,
  },
  notes: `Unit Challenge for Chapter 9 (whole unit).`,
};

export default lesson;

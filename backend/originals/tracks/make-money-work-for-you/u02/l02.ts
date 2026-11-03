import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 2 — the Empire State Building on a six-inch slab, and rich dad's pictures. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Skyscraper on a Slab`,
  summary: `To build the Empire State Building, you start by digging a deep hole. Most people trying to get rich are building a skyscraper on the six-inch slab you'd pour for a garden shed. Rich dad poured a deeper foundation, with pictures.`,
  minutes: 11,
  outcomes: [
    `Explain the skyscraper-on-a-slab picture`,
    `Say why rich dad taught accounting with drawings`,
    `Spot get-rich-quick plans with no foundation`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two ways to build`,
      before: {
        label: `The Leaning Tower of Suburbia`,
        text: `Leave school with no money foundation. Get a job, a house, a family, debt. One sleepless night, decide the answer is to get rich quick. The skyscraper goes up fast, on a six-inch slab, and starts to lean.`,
      },
      after: {
        label: `Mike and Robert`,
        text: `Learn the foundation first, as kids: how money moves, what an asset is, how to read the numbers. Build on it slowly, for decades. Mike runs an empire; Robert retired at 47.`,
      },
      notes: [
        `Robert says the school system, designed long ago, still believes in houses with no foundation: "Dirt floors are still the rage."`,
        `Accounting may be the most boring subject in the world. Long-term, it may also be the most important.`,
      ],
    },
    {
      kind: `reading`,
      title: `Pictures first`,
      html:
        `<p>How do you teach a boring, confusing subject to two little boys? Rich dad's answer: <strong>make it simple, and teach it in pictures.</strong></p>` +
        `<p>For years he only drew pictures and used few words. The boys learned the drawings, the words and the movement of money. Only years later did he add numbers. Mike went on to master complex accounting to run the empire. Robert's analysis stayed simpler. But both stood on the same foundation.</p>` +
        `<p>Rich dad believed in KISS: <strong>Keep It Super Simple.</strong> Adults find this hard, Robert says. They were taught by professionals, and simple definitions feel beneath them. "An intelligent adult often feels it is demeaning to pay attention to simplistic definitions." That's exactly why the simple idea gets missed.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Most people trying to get rich are building a skyscraper on a six-inch slab. Pour the foundation first.`,
    },
  ],
  apply: {
    scenario: `Foundations and pictures.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's the "six-inch slab" in Robert's picture?`,
        options: [
          { text: `A cheap house`, why: `It's about knowledge, not houses.` },
          { text: `A weak money foundation, like the one school gives you` },
          { text: `A small savings account`, why: `It's about what you understand.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's teaching rule.`,
        template: `KISS: Keep It Super [[1]].`,
        blanks: [[`simple`]],
        distractors: [`safe`, `smart`],
      },
      {
        kind: `orderLines`,
        prompt: `How rich dad taught the boys.`,
        lines: [`Simple drawings`, `A few words`, `How money moves`, `Numbers, years later`],
      },
      {
        kind: `sortGroups`,
        prompt: `Skyscraper on a slab, or proper foundation?`,
        groups: [`On a slab`, `Foundation first`],
        items: [
          { text: `Buying crypto after one video, with a credit card`, group: 0 },
          { text: `Learning to read a balance sheet before investing`, group: 1 },
          { text: `A get-rich-quick plan after a sleepless night`, group: 0 },
          { text: `Learning how money flows, then building slowly`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert called the leaning skyscraper "the Leaning Tower of ______". (one word)`,
        answers: [`suburbia`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `Why do adults often miss the simple idea, according to Robert?`,
        options: [
          { text: `They're less intelligent than children`, why: `They're often very intelligent.` },
          { text: `It's too complicated`, why: `It's simple.` },
          { text: `Simple definitions feel beneath them` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line about accounting.`,
        tiles: [`It`, `could`, `be`, `the`, `most`, `important`, `subject.`],
        distractors: [`boring`, `useless`],
      },
      {
        kind: `findBug`,
        prompt: `Priya's money plan. Which step skips the foundation?`,
        lines: [`Learn what an asset and a liability really are.`, `Put my savings into the investment my friend is excited about this week.`, `Draw my own income statement and balance sheet.`],
        bug: 1,
        fix: `Understand an investment's numbers before I put money in.`,
        explanation: `Investing before understanding the numbers is building the tower on a slab.`,
      },
      {
        kind: `mcq`,
        prompt: `Mike's accounting became far more advanced than Robert's. Why does Robert say they're still alike?`,
        options: [
          { text: `They came from the same simple foundation` },
          { text: `They went to the same school`, why: `The foundation came from rich dad, not school.` },
          { text: `They own the same businesses`, why: `Mike ran the empire; Robert built his own.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the picture to its meaning.`,
        pairs: [
          [`The Empire State Building`, `Big, lasting wealth`],
          [`A deep hole`, `A strong money education`],
          [`A six-inch slab`, `What school gives most people`],
          [`Dirt floors`, `No money foundation at all`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: be honest. On a scale of 1 to 10, how deep is your money foundation today? Write one thing you've learned so far that you didn't know before this course.`,
    starters: [`My foundation is about a... out of 10`, `Something I didn't know before:...`],
  },
  deepen: {
    title: `Why they could choose`,
    summary: `Robert retired at 47 and Mike chose to keep running the empire. Robert says both choices were only possible because they were taught to pour a strong foundation as kids. "Retirement" for him didn't mean not working. It meant his assets were deep enough to grow on their own, "like planting a tree": you water it for years, then one day it gives you shade.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: Empire State Building vs a six-inch slab, the Leaning Tower of Suburbia, dirt floors, accounting as boring but important, rich dad teaching in pictures and adding numbers later, KISS, adults finding simple definitions demeaning, Mike's sophisticated analysis vs Robert's, retirement at 47 and the tree. Retold in our own words.`,
};

export default lesson;

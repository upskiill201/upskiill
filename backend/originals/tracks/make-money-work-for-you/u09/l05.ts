import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 5 (Checkpoint) — attitude over aptitude; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Fear and Doubt`,
  summary: `Two of the five obstacles down. Robert says the road is technically easy: "It doesn't take much education." So the real test is attitude. Check yourself on the Alamo, focus, Chicken Little and the toilets.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Explain why attitude matters more than aptitude here`,
    `Bring together lessons 1 to 4`,
    `Name your own loudest fear and doubt`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Technically easy`,
      html:
        `<p>"Getting out of the Rat Race is technically easy," Robert writes. "It doesn't take much education, but those doubts are cripplers for most people."</p>` +
        `<p>He says the real world is simply waiting for you to get rich. <strong>"Only a person's doubts keep them poor."</strong></p>` +
        `<p>Stacking the asset column is a low-aptitude game, but a high-attitude one: it takes guts, patience and a great attitude toward failure. So far you've met the first two obstacles. Three more are coming, and one of them hides inside being very, very busy.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Getting out of the Rat Race is technically easy. Only your doubts make it hard.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 9 so far.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's verdict.`,
        template: `Only a person's [[1]] keep them poor.`,
        blanks: [[`doubts`]],
        distractors: [`jobs`, `taxes`],
      },
      {
        kind: `mcq`,
        prompt: `How do Texans handle the Alamo?`,
        options: [
          { text: `They turn it into a rallying cry` },
          { text: `They bury it`, why: `The opposite.` },
          { text: `They deny it happened`, why: `They shout about it.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `The five obstacles.`,
        lines: [`Fear`, `Cynicism`, `Laziness`, `Bad habits`, `Arrogance`],
      },
      {
        kind: `mcq`,
        prompt: `"If you hate risk and worry..."`,
        options: [
          { text: `"...don't invest."`, why: `He said start early.` },
          { text: `"...start early."` },
          { text: `"...go big."`, why: `That's the Texans.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each story to its lesson.`,
        pairs: [
          [`The Alamo`, `Failure inspires winners`],
          [`Richard from Boston`, `Doubt is expensive`],
          [`Fixing toilets`, `I-don't-wants hold the key`],
          [`Colonel Sanders`, `1,009 no's, then yes`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `FOCUS: Follow One Course Until ______. (one word)`,
        answers: [`successful`],
        placeholder: `One word`,
      },
      {
        kind: `sortGroups`,
        prompt: `Noise or analysis?`,
        groups: [`Noise`, `Analysis`],
        items: [
          { text: `"The sky is falling!"`, group: 0 },
          { text: `"Here are the rents and costs."`, group: 1 },
          { text: `"You'll lose everything."`, group: 0 },
          { text: `"What's the most I could lose, and how do I limit it?"`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 9 is wrong?`,
        lines: [`Everyone feels fear about money.`, `Rich people never lose money.`, `A stop can limit your losses.`],
        bug: 1,
        fix: `Robert has never met a rich person who never lost money.`,
        explanation: `Losing is part of the process.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's line.`,
        tiles: [`Cynics`, `never`, `win.`],
        distractors: [`always`],
      },
      {
        kind: `mcq`,
        prompt: `Why did Richard's neighbour's advice not count, by Robert's test?`,
        options: [
          { text: `He lived in Boston`, why: `He'd never invested.` },
          { text: `He was rude`, why: `He'd never done it.` },
          { text: `He had never invested` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Balanced or focused?`,
        groups: [`Balanced`, `Focused`],
        items: [
          { text: `A little of everything`, group: 0 },
          { text: `One course until it works`, group: 1 },
          { text: `Few eggs, many baskets`, group: 0 },
          { text: `Many eggs, few baskets`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Your friend says: "If it's such a good idea, how come someone else hasn't done it?" What's the winner's response?`,
        options: [
          { text: `"Good point, I'll drop it."`, why: `That's Chicken Little winning.` },
          { text: `"Let's check the numbers and see what others missed."` },
          { text: `"You're just jealous."`, why: `That's criticising back.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: write the loudest doubt in your head about money right now, word for word. Then write the analysis: what would you need to check to find out if it's true?`,
    starters: [`My loudest doubt:...`, `What I'd need to check:...`],
  },
  deepen: {
    title: `Listen to both`,
    summary: `On TV, Robert says, one expert will say the market will crash and another that it will boom. "If you're smart, you listen to both." Both have valid points. The trouble is that frightened people only hear Chicken Little. An open mind hears both and then analyses.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Obstacles and Getting Started: "getting out of the Rat Race is technically easy… those doubts are cripplers", "the real world is simply waiting for you to get rich; only a person's doubts keep them poor", low-aptitude game, listening to both experts; plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

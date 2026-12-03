import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 5 (Checkpoint) — step 9: choose heroes (the power of myth); reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Choose Heroes`,
  summary: `As a nine-year-old at bat, Robert wasn't Robert. He was a baseball star. He says adults lose that, and it's one of the most powerful ways to learn. Step nine, then a check on your reason, choices, friends and formula.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Explain step nine: the power of heroes`,
    `Pick a money hero who makes it look easy`,
    `Bring together lessons 1 to 4`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `"If they can do it, so can I"`,
      html:
        `<p>As a boy, Robert knew every stat of his baseball heroes. At bat, he pretended to be one of them. Kids on basketball courts still do it. <strong>"Copying or emulating heroes is true power learning."</strong> As adults, he says, we often lose our heroes.</p>` +
        `<p>His adult heroes were investors and deal-makers: he read everything about how they chose investments and put deals together, and when he negotiated or analysed a trend, he did it "as though" they were doing it. "By having heroes, we tap into a tremendous source of raw genius."</p>` +
        `<p>Heroes do more than inspire, he says. <strong>They make things look easy</strong>, and that convinces us we can do it too. "When it comes to investing, too many people make it sound hard. Instead, find heroes who make it look easy."</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Find heroes who make it look easy. "If they can do it, so can I."`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 10 so far.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert on heroes.`,
        template: `Copying or emulating heroes is true [[1]] learning.`,
        blanks: [[`power`]],
        distractors: [`slow`, `school`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say heroes do besides inspire us?`,
        options: [
          { text: `Make things look easy` },
          { text: `Give us money`, why: `They make it look easy.` },
          { text: `Make it look hard`, why: `The opposite.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `The first four steps.`,
        lines: [`A reason greater than reality`, `Make daily choices`, `Choose friends carefully`, `Master a formula`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each story to its step.`,
        pairs: [
          [`The 4 a.m. swimmer`, `A reason`],
          [`Burglars leave the books`, `Daily choices`],
          [`The 6% friend`, `Choose friends carefully`],
          [`The foreclosure class`, `Master a formula`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert's $385 seminar was in what year? (a number)`,
        answers: [`1973`],
        placeholder: `Year`,
      },
      {
        kind: `sortGroups`,
        prompt: `Good hero choice, or not?`,
        groups: [`Not helpful`, `Helpful`],
        items: [
          { text: `Someone who makes investing sound impossible`, group: 0 },
          { text: `Someone who explains their deals simply`, group: 1 },
          { text: `Someone famous for being rich, not for how`, group: 0 },
          { text: `Someone whose steps you can study and copy`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `"It's not what you know anymore that counts, it's..."`,
        options: [
          { text: `"...who you know."`, why: `He said how fast you learn.` },
          { text: `"...how fast you learn."` },
          { text: `"...how much you earn."`, why: `How fast you learn.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 10 so far is wrong?`,
        lines: [`A reason mixes wants and don't-wants.`, `Choose friends by the size of their bank balance.`, `Invest first in education.`],
        bug: 1,
        fix: `Learn from friends at every income level.`,
        explanation: `"I do not choose my friends by their financial statements."`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the hero line.`,
        tiles: [`If`, `they`, `can`, `do`, `it,`, `so`, `can`, `I.`],
        distractors: [`never`],
      },
      {
        kind: `mcq`,
        prompt: `Which saying robs you of time and learning, by Robert's list?`,
        options: [
          { text: `"How can I afford it?"`, why: `That one switches your brain on.` },
          { text: `"What's my reason?"`, why: `That's step one.` },
          { text: `"I don't have to worry, I'm still young."` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Excuse or step?`,
        groups: [`Excuse`, `Step`],
        items: [
          { text: `"My partner handles the money."`, group: 0 },
          { text: `Booking a course`, group: 1 },
          { text: `"I'll never be rich."`, group: 0 },
          { text: `Writing your wants and don't-wants`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Your hero made a fortune in property. You've never bought any. What's the Robert move?`,
        options: [
          { text: `Copy their biggest deal tomorrow`, why: `Learn the formula first.` },
          { text: `Study how they started small, learn their formula, and copy the first step` },
          { text: `Decide you're not like them`, why: `"If they can do it, so can I."` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: choose one money hero who makes it look easy. Write who, what you'll study about them, and the first thing of theirs you'll copy.`,
    starters: [`My money hero:...`, `What I'll study:...`, `What I'll copy first:...`],
  },
  deepen: {
    title: `Acting "as though"`,
    summary: `Robert says when he's negotiating, he's subconsciously acting with the bravado of one of his heroes, and when analysing a trend, looking at it as another might. It's the same trick as the nine-year-old at bat. You borrow someone's confidence until it becomes your own.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started step 9 "Choose heroes: the power of myth": baseball heroes and their stats, pretending at bat, kids on basketball courts, "copying or emulating heroes is true power learning", adult investor heroes, acting as though they were doing it, "tap into a tremendous source of raw genius", "heroes make things look easy", "if they can do it, so can I", "find heroes who make it look easy"; plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

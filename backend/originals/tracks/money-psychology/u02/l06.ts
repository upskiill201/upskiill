import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 6 — getting money and keeping money are different skills. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Getting vs Keeping`,
  summary: `Victor was brilliant at getting money. Nora was brilliant at keeping it. They're two different skills, and most people only practise one.`,
  minutes: 11,
  outcomes: [
    `Explain why getting rich and staying rich need different skills`,
    `Name the traits that help you keep money`,
    `Spot when a getting skill becomes a keeping problem`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two skills`,
      before: {
        label: `Getting money`,
        text: `Taking risks. Being optimistic. Putting yourself out there. Betting on yourself. Victor had all of these in his twenties, and they made him rich.`,
      },
      after: {
        label: `Keeping money`,
        text: `Being humble. Being a little afraid that what you've built can be taken away. Spending less than you could. Accepting that part of your success was luck. Nora had all of these.`,
      },
      notes: [
        `The skills that get you rich can lose it all if you never switch to the skills that keep you rich.`,
        `Victor kept betting like a 25-year-old when he was 44 and had $30 million.`,
        `There are a million ways to get wealthy, and plenty of books on how. There's really only one way to stay wealthy: some mix of frugality and paranoia.`,
      ],
    },
    {
      kind: `reading`,
      title: `Victor's confession`,
      html:
        `<p>"I thought being bold was the whole game," Victor tells Maya. "It got me to $30 million, so why stop? But boldness is the getting skill. I never learned the keeping skill."</p>` +
        `<p>"Nora once told me that every dollar she ever made, she assumed someone was trying to take it away: a crash, a scam, her own bad mood. She was a little bit afraid, all the time. I used to think that was sad. Now I think it was the smartest thing anyone ever said to me."</p>`,
    },
  ],
  apply: {
    scenario: `Getting money, keeping money.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Getting skill or keeping skill?`,
        groups: [`Getting`, `Keeping`],
        items: [
          { text: `Taking bold risks`, group: 0 },
          { text: `Humility about your success`, group: 1 },
          { text: `Optimism about a new venture`, group: 0 },
          { text: `Spending less than you could`, group: 1 },
          { text: `Fear that it can be taken away`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What was Victor's real problem at 44?`,
        options: [
          { text: `He wasn't bold enough`, why: `Too bold, if anything.` },
          { text: `He'd stopped working hard`, why: `He worked very hard.` },
          { text: `He used getting skills when he needed keeping skills` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The one way to stay wealthy.`,
        template: `There's really only one way to stay wealthy: some mix of [[1]] and [[2]].`,
        blanks: [[`frugality`, `thrift`], [`paranoia`, `fear`]],
        distractors: [`luck`, `boldness`],
      },
      {
        kind: `mcq`,
        prompt: `What did Nora assume about every dollar she made?`,
        options: [
          { text: `That someone or something might try to take it` },
          { text: `That it would double every year`, why: `She was far more careful than that.` },
          { text: `That she'd never need it`, why: `She saved precisely because she might.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan after his first big commission. Which line is a getting skill in the wrong place?`,
        lines: [`I'll save half of it.`, `I'll pay off my credit card.`, `I'll put the rest on one stock and go all in, like I did with sales.`],
        bug: 2,
        fix: `I'll put the rest somewhere boring and spread out.`,
        explanation: `Going all in won him the sale. With savings, it's how you lose them.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `How old was Victor when he was worth $30 million? (a number)`,
        answers: [`44`, `forty-four`],
        placeholder: `Age`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the skill they mastered.`,
        pairs: [
          [`Victor in his twenties`, `Getting money`],
          [`Nora for 40 years`, `Keeping money`],
          [`Victor at 66`, `Learning the difference`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does accepting that some of your success was luck help you keep money?`,
        options: [
          { text: `It keeps you humble, so you don't bet that your luck will last forever` },
          { text: `It means you can stop trying`, why: `Effort still matters.` },
          { text: `It doesn't help`, why: `Overconfidence is how rich people get careless.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Victor's lesson.`,
        tiles: [`Boldness`, `is`, `the`, `getting`, `skill`],
        distractors: [`keeping`],
      },
      {
        kind: `sortGroups`,
        prompt: `Which mindset is speaking?`,
        groups: [`Getting`, `Keeping`],
        items: [
          { text: `"What could take this away from me?"`, group: 1 },
          { text: `"Let's go for it!"`, group: 0 },
          { text: `"I got lucky too. Let's not push it."`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: are you mostly a getter or a keeper? Write one keeping habit you'll start this week.`,
    starters: [`I'm mostly a...`, `This week's keeping habit:...`],
  },
  deepen: {
    title: `Rich in the crash, broke soon after`,
    summary: `History has traders who made enormous fortunes by betting correctly on a crash, then lost it all within a few years by betting bigger and bigger. The same boldness that made them rich left them with nothing, because they never switched from getting to keeping. Being right once can be the most dangerous thing that happens to you.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 5 (getting money needs risk and optimism; keeping it needs humility, frugality, fear it can be taken away; a trader who won big in a crash then lost everything). Paraphrased; Teyro characters.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 6 — obstacle 3, laziness: busy people are often the most lazy. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Too Busy`,
  summary: `A man works long hours to provide for his wife and children. He brings work home at weekends. One day he comes home to an empty house. Robert says this is the most common form of laziness, and it doesn't look lazy at all.`,
  minutes: 11,
  outcomes: [
    `Explain "laziness by staying busy"`,
    `Name what your busyness might be covering`,
    `Stop using "too busy" as your answer`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `Busy people can't be lazy.`, isFact: false, explain: `"Busy people are often the most lazy." They stay busy to avoid something they don't want to face.` },
        { text: `People can be too busy to look after their wealth, just as they can be too busy for their health.`, isFact: true, explain: `Robert says the cause is the same: they're avoiding something.` },
        { text: `Deep down, busy people usually know what they're avoiding.`, isFact: true, explain: `"Nobody has to tell them. Deep down they know." Remind them and they often get angry.` },
        { text: `Only work can be a way of staying busy.`, isFact: false, explain: `If it isn't work or the kids, it's TV, fishing, golf or shopping. Anything can fill the time.` },
      ],
    },
    {
      kind: `reading`,
      title: `The empty house`,
      html:
        `<p>We've all heard the story, Robert says. A businessman works hard to be a good provider. Long hours at the office, work at weekends. One day he comes home to an empty house: his wife has left with the kids. He knew they had problems, but rather than work on the relationship, he stayed busy at work. Dismayed, his performance slips, and he loses his job.</p>` +
        `<p>Robert meets people too busy to take care of their wealth, and too busy to take care of their health. <strong>"That's the most common form of laziness: laziness by staying busy."</strong></p>` +
        `<p>You've built your statement. If you stopped updating it because you've been "so busy", now you know what to call that.</p>`,
    },
  ],
  apply: {
    scenario: `Too busy.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's line.`,
        template: `Busy people are often the most [[1]].`,
        blanks: [[`lazy`]],
        distractors: [`successful`, `tired`],
      },
      {
        kind: `sortGroups`,
        prompt: `Busy avoiding, or genuinely dealing with it?`,
        groups: [`Busy avoiding`, `Dealing with it`],
        items: [
          { text: `Watching TV instead of opening the bills`, group: 0 },
          { text: `Thirty minutes a week on your statement`, group: 1 },
          { text: `Extra shifts so you don't have to think about debt`, group: 0 },
          { text: `Booking the talk with your partner about money`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `In the story, why did the businessman stay so busy?`,
        options: [
          { text: `To avoid problems he knew were there` },
          { text: `His boss forced him to`, why: `He chose it.` },
          { text: `He loved work`, why: `He was avoiding something.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert calls it "laziness by staying ____". (one word)`,
        answers: [`busy`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `What do busy people often do if you remind them what they're avoiding?`,
        options: [
          { text: `Thank you`, why: `He says anger or irritation.` },
          { text: `Respond with anger or irritation` },
          { text: `Change straight away`, why: `Not usually.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question to ask yourself.`,
        tiles: [`What`, `am`, `I`, `staying`, `busy`, `to`, `avoid?`],
        distractors: [`earn?`],
      },
      {
        kind: `findBug`,
        prompt: `Omar on why he hasn't looked at his money. Which line is the excuse?`,
        lines: [`I earn well, but I don't know where it goes.`, `I've been far too busy to deal with it.`, `I'll sit down with my statement on Sunday.`],
        bug: 1,
        fix: `I've been avoiding it. I'll deal with it now.`,
        explanation: `"Too busy" is the most common form of laziness, Robert says.`,
      },
      {
        kind: `orderLines`,
        prompt: `The businessman's story.`,
        lines: [`Works long hours`, `Ignores problems at home`, `Comes home to an empty house`, `Performance slips`, `Loses his job`],
      },
      {
        kind: `mcq`,
        prompt: `Which of these does Robert list as ways of staying busy?`,
        options: [
          { text: `Only work`, why: `He lists many.` },
          { text: `Only hobbies`, why: `Work too.` },
          { text: `Work, the kids, TV, fishing, golf, shopping` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the avoidance to what's being avoided.`,
        pairs: [
          [`Too busy for a check-up`, `Health`],
          [`Too busy to read a statement`, `Wealth`],
          [`Too busy to talk at home`, `The relationship`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: what have you been "too busy" to deal with in your money? Book 30 minutes for it this week and write when.`,
    starters: [`I've been too busy to...`, `I've booked 30 minutes on...`],
  },
  deepen: {
    title: `What's the cure?`,
    summary: `If laziness is the disease, Robert's cure surprised people. It isn't discipline or guilt. In his words: "a little greed". That's the next lesson, and it's the opposite of what most of us were taught as children.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Laziness: "busy people are often the most lazy", the businessman who comes home to an empty house and loses his job, too busy for wealth and health, staying busy to avoid something, "deep down they know", anger when reminded, TV, fishing, golf, shopping, "laziness by staying busy". Retold in our own words.`,
};

export default lesson;

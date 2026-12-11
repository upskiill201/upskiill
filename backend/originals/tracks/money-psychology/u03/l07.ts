import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 7 — you can be wrong half the time and still do very well. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Wrong Half the Time`,
  summary: `Maya thinks good investors are right most of the time. The truth is gentler, and stranger: you can be wrong half the time and still do brilliantly.`,
  minutes: 11,
  outcomes: [
    `Explain why being wrong often is normal, even for great investors`,
    `Judge your results by the whole pile, not each pick`,
    `Feel less afraid of making mistakes`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `Great investors are right most of the time.`, isFact: false, explain: `Many great investors are wrong a lot. Their few big wins are so large they outweigh many small losses.` },
        { text: `It's normal for a lot of things to go wrong, even when you're doing well overall.`, isFact: true, explain: `In a world of tails, most individual bets are forgettable. What counts is the result of the whole pile.` },
        { text: `If a pick loses money, you should stop investing.`, isFact: false, explain: `One loser tells you very little. Judge your whole plan over years, not one pick over months.` },
        { text: `Big companies are built on lots of failed products.`, isFact: true, explain: `The few hits pay for the many misses. That's normal, not a sign something's broken.` },
      ],
    },
    {
      kind: `explore`,
      title: `Nora's notebook, 1994`,
      text: `Bought the shoe company. Wrong. Bought the airline. Wrong. Bought the drugstore people. Time will tell. Lost a bit on two, but the pile's still growing. Don't count the misses one by one. Count the pile.`,
      hotspots: [
        { phrase: `Wrong. Bought the airline. Wrong.`, note: `Two misses in a row. Normal. Nora didn't panic or quit.` },
        { phrase: `Bought the drugstore people`, note: `This became one of her three stars, though she had no idea yet.` },
        { phrase: `the pile's still growing`, note: `Judging the whole portfolio, not each pick.` },
        { phrase: `Count the pile`, note: `Her rule for not losing heart over single mistakes.` },
      ],
    },
  ],
  apply: {
    scenario: `Being wrong, a lot, and still winning.`,
    items: [
      {
        kind: `mcq`,
        prompt: `How can you be wrong half the time and still do well?`,
        options: [
          { text: `Your few big wins can outweigh many small losses` },
          { text: `By hiding your losses`, why: `Hiding them doesn't change the maths.` },
          { text: `You can't`, why: `In a world of tails, you can.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's rule.`,
        template: `Don't count the [[1]] one by one. Count the [[2]].`,
        blanks: [[`misses`, `mistakes`], [`pile`]],
        distractors: [`wins`, `fees`],
      },
      {
        kind: `sortGroups`,
        prompt: `Healthy or unhealthy reaction to a losing pick?`,
        groups: [`Healthy`, `Unhealthy`],
        items: [
          { text: `"Normal. How's my whole plan doing?"`, group: 0 },
          { text: `"I'm terrible at this, I quit."`, group: 1 },
          { text: `"One loser out of many is expected."`, group: 0 },
          { text: `"I need to win it back fast with a big bet."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `In 1994, did Nora know the drugstore chain would be a star?`,
        options: [
          { text: `Yes, she was sure`, why: `"Time will tell" says otherwise.` },
          { text: `Yes, a friend told her`, why: `No sign of that.` },
          { text: `No: "time will tell"` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many "Wrong" picks does Nora note in her 1994 entry? (a number)`,
        answers: [`2`, `two`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's reaction to a pick dropping 30%. Which line is the mistake?`,
        lines: [`That one went badly.`, `It's a small part of what I own.`, `So my whole plan is a failure.`],
        bug: 2,
        fix: `My whole plan is still on track.`,
        explanation: `One pick isn't the plan. Count the pile.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the example to the lesson.`,
        pairs: [
          [`A tech firm's many failed products`, `Hits pay for misses`],
          [`Nora's shoe and airline shares`, `Being wrong is normal`],
          [`Nora's drugstore shares`, `One win can outweigh many losses`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the healthiest way to judge your investing?`,
        options: [
          { text: `Each pick, every month`, why: `That's how you lose heart.` },
          { text: `Your whole plan, over years` },
          { text: `By what your friends made`, why: `Different games, different results.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reassurance.`,
        tiles: [`Being`, `wrong`, `is`, `normal`],
        distractors: [`rare`],
      },
      {
        kind: `sortGroups`,
        prompt: `True or false?`,
        groups: [`True`, `False`],
        items: [
          { text: `Great investors are wrong a lot`, group: 0 },
          { text: `A losing pick means you should stop`, group: 1 },
          { text: `A few big wins can carry a whole portfolio`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down one money mistake you've made. Then write how much it really mattered to your whole picture, as a percentage if you can.`,
    starters: [`My mistake:...`, `How much it mattered overall:...`],
  },
  deepen: {
    title: `The batting average myth`,
    summary: `We grow up with school tests where 90% is good and 50% is failing. Investing isn't graded that way. A portfolio where half the picks lose money can still beat almost everyone, if the winners are big enough and held long enough. Getting comfortable with that is one of the biggest mindset shifts in money.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 6 ("you can be wrong half the time and still make a fortune"; failed products; tails). Nora's 1994 entry is Teyro's.`,
};

export default lesson;

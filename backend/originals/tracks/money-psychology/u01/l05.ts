import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 5 (Checkpoint) — behaviour over intelligence, money stories, nobody's crazy, we're all new. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Nobody's Crazy`,
  summary: `Nora, Victor, Ray, Sam and Dee. Five people, five money stories. Before Maya turns the page, check you can read them all.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Explain any money choice from the inside`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Money success is mostly behaviour. Everyone's money choices make sense to them. And we're all new to this.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 1 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What separated Nora from Victor?`,
        options: [
          { text: `Patience versus greed` },
          { text: `A better education`, why: `Victor had the better education.` },
          { text: `A higher salary`, why: `Victor earned far more.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Complete the idea.`,
        template: `Knowing what to do tells you nothing about what happens in your [[1]] when you try to do it.`,
        blanks: [[`head`, `mind`]],
        distractors: [`bank`, `wallet`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the story behind their choices.`,
        pairs: [
          [`Ray keeps it all in the bank`, `Lost his job and house in 2009`],
          [`Sam buys every new coin`, `Has only seen prices go up`],
          [`Dee buys lottery tickets`, `It's her one dream all week`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `True or false?`,
        groups: [`True`, `False`],
        items: [
          { text: `Your own experience shapes most of how you see money`, group: 0 },
          { text: `Smart people always agree about money`, group: 1 },
          { text: `Saving for your own retirement is a new idea`, group: 0 },
          { text: `Bad money choices come from not thinking at all`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Sam says: "Anyone who doesn't own crypto is an idiot." Which reply fits this chapter best?`,
        options: [
          { text: `"You're right, they just don't get it."`, why: `That's judging, not understanding.` },
          { text: `"You're the idiot."`, why: `Same mistake, other direction.` },
          { text: `"They've probably lived through things you haven't."` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did Nora leave in total, in millions of dollars? (a number)`,
        answers: [`2.4`, `2.4 million`, `$2.4 million`],
        placeholder: `Millions`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's chapter summary. Which line is wrong?`,
        lines: [`Victor was smarter than Nora.`, `Nora won because she knew more about money.`, `Nora was more patient for longer.`],
        bug: 1,
        fix: `Nora won because she behaved better for longer.`,
        explanation: `She didn't know more. She behaved better.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's question.`,
        tiles: [`What`, `story`, `would`, `make`, `this`, `make`, `sense?`],
        distractors: [`money`],
      },
      {
        kind: `mcq`,
        prompt: `Researchers found people's lifelong investing choices depended mostly on...`,
        options: [
          { text: `Their intelligence`, why: `It wasn't intelligence.` },
          { text: `What markets did in their early adult years` },
          { text: `Their parents' advice`, why: `Personal experience mattered most.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order how a money choice gets made.`,
        lines: [`Something happens to you`, `It shapes your picture of how money works`, `You meet a new money choice`, `You plug it into that picture and decide`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Saves what she can, even when it's small`, group: 0 },
          { text: `Spends as if the big pay will last forever`, group: 1 },
          { text: `Waits decades without touching her shares`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick one person whose money habits annoy you. Write the story that might make their choices make sense.`,
    starters: [`Their habit:...`, `The story behind it might be...`],
  },
  notes: `Checkpoint for Chapter 1, lessons 1–4.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 5 (Checkpoint) — compounding, time, lasting returns. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: The Slow Magic`,
  summary: `Nora's last 26 years, ice ages, Victor's huge years and two snowballs. Check you can see compounding the way Nora did.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Explain compounding to a friend in one sentence`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Your returns earn returns. Time is the engine. Pretty good returns for a very long time beat great returns for a short time.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 3 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Most of Nora's $2.4 million arrived...`,
        options: [
          { text: `In her first ten years of saving`, why: `Those were the slowest years.` },
          { text: `After she turned 65` },
          { text: `From one lucky stock`, why: `Ordinary shares, held a long time.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to its picture.`,
        pairs: [
          [`Compounding`, `Snow that survives the summer`],
          [`Lasting returns`, `Nora's 65 unbroken years`],
          [`Starting early`, `Theo's snowball from 23`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Complete the rule.`,
        template: `Pretty good returns for a long [[1]] beat great returns for a short [[2]].`,
        blanks: [[`time`], [`time`]],
        distractors: [`money`, `fund`],
      },
      {
        kind: `sortGroups`,
        prompt: `True or false?`,
        groups: [`True`, `False`],
        items: [
          { text: `Compounding feels slow at first`, group: 0 },
          { text: `Doubling the years doubles the money`, group: 1 },
          { text: `Starting ten years earlier can double the result`, group: 0 },
          { text: `The highest return always wins`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What really causes an ice age?`,
        options: [
          { text: `Brutally cold winters`, why: `That's the common guess, and it's wrong.` },
          { text: `A sudden freeze`, why: `It's slow, not sudden.` },
          { text: `Summers slightly too cool to melt the snow` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `What's the biggest number in most wealth stories? (one word)`,
        answers: [`time`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's summary of the chapter. Which line is wrong?`,
        lines: [`Early years are slow.`, `Nora's returns were ordinary.`, `Victor's big years made him richer than Nora in the end.`],
        bug: 2,
        fix: `Victor's big years ended in being wiped out.`,
        explanation: `One terrible year undid them all.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build compounding in four words.`,
        tiles: [`Your`, `returns`, `earn`, `returns`],
        distractors: [`spend`],
      },
      {
        kind: `mcq`,
        prompt: `Theo: "I'll start investing when I'm earning more." What would you tell him?`,
        options: [
          { text: `"Start now, even small. The early years work hardest."` },
          { text: `"Good idea, wait."`, why: `Waiting cost him half his pot in the snowball example.` },
          { text: `"Only rich people should invest."`, why: `Nora was a caretaker.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Order how compounding feels over time.`,
        lines: [`Slow and boring`, `Starting to notice`, `Growth bigger than you ever saved`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Leaving shares alone for 26 years`, group: 0 },
          { text: `Chasing 40% years with borrowed money`, group: 1 },
          { text: `Happy with ordinary returns`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: explain compounding to someone today in one sentence, without using the word "compounding".`,
    starters: [`My one sentence:...`],
  },
  notes: `Checkpoint for Chapter 3, lessons 1–4.`,
};

export default lesson;

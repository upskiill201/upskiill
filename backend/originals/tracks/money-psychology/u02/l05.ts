import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 5 (Checkpoint) — enough, the goalpost, never-worth-it list. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Enough`,
  summary: `Victor's mansion, Maya's raise, Sam's gym deal and Nora's "never" list. Check you can hold the goalpost still.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Spot "never enough" thinking in real choices`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Never risk what you have and need for what you don't have and don't need. The hardest money skill is knowing when you have enough.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 2 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What turned Victor's painful loss in 2008 into bankruptcy?`,
        options: [
          { text: `Bad luck alone`, why: `The crash was bad luck; the debt was his choice.` },
          { text: `Paying too much tax`, why: `Not the cause.` },
          { text: `Borrowing against everything he had` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `Never risk what you have and [[1]] for what you don't have and don't [[2]].`,
        blanks: [[`need`], [`need`]],
        distractors: [`want`, `like`],
      },
      {
        kind: `sortGroups`,
        prompt: `Enough or never enough?`,
        groups: [`Enough`, `Never enough`],
        items: [
          { text: `A written stopping rule`, group: 0 },
          { text: `Upgrading your flat because a friend did`, group: 1 },
          { text: `A "never worth it" list`, group: 0 },
          { text: `Borrowing to keep up with friends`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does the comparison game have no winner?`,
        options: [
          { text: `There's always someone further up the ladder` },
          { text: `Everyone earns the same in the end`, why: `Not true.` },
          { text: `Comparing is illegal`, why: `It's just unwinnable.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the person to their lesson.`,
        pairs: [
          [`Victor`, `Had enough and didn't know it`],
          [`Maya`, `Her goalpost moved with her raise`],
          [`Nora`, `Kept a "never worth it" list`],
        ],
      },
      {
        kind: `findBug`,
        prompt: `Maya's list of "things I'd risk a little money on". Which line doesn't belong?`,
        lines: [`A new phone`, `My good name`, `A bigger TV`],
        bug: 1,
        explanation: `Your good name is never worth risking for money.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `What word fills the gap? "Enough doesn't mean too ___."`,
        answers: [`little`],
        placeholder: `One word`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's card to Victor.`,
        tiles: [`You`, `had`, `enough,`, `Victor.`],
        distractors: [`money`, `nothing`],
      },
      {
        kind: `mcq`,
        prompt: `A friend offers Maya a deal with a 90% chance of doubling $10,000, but she'd have to use her emergency fund. What should she do?`,
        options: [
          { text: `Take it: 90% is great odds`, why: `The 10% means losing what she needs.` },
          { text: `Say no: the downside risks money she needs` },
          { text: `Take it with a credit card instead`, why: `Worse: now she's risking debt too.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order how the goalpost moves.`,
        lines: [`You hit your money target`, `Your expectations rise`, `You compare yourself to someone with more`, `You set a bigger target`],
      },
      {
        kind: `sortGroups`,
        prompt: `Fine to risk, or never?`,
        groups: [`Fine to risk a little`, `Never`],
        items: [
          { text: `Your freedom`, group: 1 },
          { text: `Money for a fun weekend`, group: 0 },
          { text: `Your peace of mind`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: read your "never worth it" list and stopping rule aloud. Change one word to make each one clearer.`,
    starters: [`My clearer stopping rule:...`],
  },
  notes: `Checkpoint for Chapter 2, lessons 1–4.`,
};

export default lesson;

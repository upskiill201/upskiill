import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 5 (Checkpoint) — humility, ego, sleep, time. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Money Mind`,
  summary: `Humble up, kind down; Kayla and Hana; the sleep test; the time lever. Check you've got the habits before the last page.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Use the four habits on any money moment`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Humble when it goes well, kind when it doesn't. Less ego, more wealth. Can I sleep with this? Give it more time.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 10 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Theo has a record month. What's the "humble up" response?`,
        options: [
          { text: `Buy the $62,000 car`, why: `Ego, not humility.` },
          { text: `Borrow to invest more`, why: `Good years lead to big risks.` },
          { text: `Enjoy it, remember luck helped, and save a good chunk` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the habit to its question.`,
        pairs: [
          [`Humble up`, `Did luck help?`],
          [`Sleep test`, `Can I sleep with this?`],
          [`Time lever`, `Can I stay in longer?`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The ego rule.`,
        template: `Less [[1]], more [[2]].`,
        blanks: [[`ego`], [`wealth`]],
        distractors: [`work`, `stuff`],
      },
      {
        kind: `sortGroups`,
        prompt: `Kayla move or Hana move?`,
        groups: [`Kayla`, `Hana`],
        items: [
          { text: `New car every three years`, group: 0 },
          { text: `Ten-year-old car that works`, group: 1 },
          { text: `A flat to impress`, group: 0 },
          { text: `A year off, any time`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the strongest lever for most investors?`,
        options: [
          { text: `Time` },
          { text: `Stock tips`, why: `Weak and risky.` },
          { text: `Checking prices`, why: `Usually hurts.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much had Hana saved at 38, in dollars?`,
        answers: [`210000`, `210,000`, `$210,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's habits list. Which line is wrong?`,
        lines: [`Be kind to myself in a bad year.`, `Run the sleep test on new ideas.`, `Great investors are right almost all the time.`],
        bug: 2,
        fix: `Great investors are often wrong; time and survival carry them.`,
        explanation: `Being OK with lots going wrong is part of the plan.`,
      },
      {
        kind: `mcq`,
        prompt: `Theo lost his biggest client. What's the "kind down" response?`,
        options: [
          { text: `"I'm useless."`, why: `Too harsh.` },
          { text: `"Risk hit me. I'll spread my clients out."` },
          { text: `"Nothing could ever go wrong again."`, why: `Not realistic.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the sleep test.`,
        tiles: [`Can`, `I`, `sleep`, `with`, `this?`],
        distractors: [`buy`],
      },
      {
        kind: `orderLines`,
        prompt: `Order the four habits as taught.`,
        lines: [`Humble up, kind down`, `Less ego, more wealth`, `Sleep-well money`, `Time is your lever`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Humble about her three stars`, group: 0 },
          { text: `A 12-bedroom mansion to be seen`, group: 1 },
          { text: `A paid-off house to sleep well`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick the habit you find hardest. Write one small thing you'll do this week to practise it.`,
    starters: [`Hardest habit:...`, `This week I'll...`],
  },
  notes: `Checkpoint for Chapter 10, lessons 1–4.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 2 — be reasonable, not coldly rational: you're a person, not a spreadsheet. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Reasonable, Not Rational`,
  summary: `Nora kept more cash than any adviser would recommend and paid off her house early. "Not efficient," she wrote. "Lets me sleep."`,
  minutes: 11,
  outcomes: [
    `Tell "coldly rational" from "reasonable"`,
    `See why reasonable choices often win over decades`,
    `Make one choice that's good for you, not just for a spreadsheet`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Humans, not spreadsheets`,
      html:
        `<p>Doctors know a fever usually helps the body fight infection. Yet almost everyone with a fever reaches for medicine to bring it down, because feeling terrible is real and matters. People aren't machines optimising one number.</p>` +
        `<p>Money is the same. The "rational" choice treats you like a spreadsheet: maximise returns, minimise cash, never pay off a cheap loan early. The <strong>reasonable</strong> choice takes your feelings into account: what lets you sleep, what you'll stick with, what your family can live with.</p>` +
        `<p>Nora paid her small mortgage off ten years early, though the loan was cheap and she could have invested the money. "Not efficient," she wrote. "Lets me sleep. Worth it."</p>` +
        `<p>Reasonable choices often win in the end, precisely because you keep making them.</p>`,
    },
    {
      kind: `check`,
      question: `Why did Nora pay off her mortgage early?`,
      options: [`It earned the highest return`, `It let her sleep, and that was worth more to her`, `The bank forced her`],
      answer: 1,
      explanation: `Reasonable, not coldly rational.`,
    },
  ],
  apply: {
    scenario: `Spreadsheets and sleep.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's the difference between "rational" and "reasonable" with money?`,
        options: [
          { text: `Reasonable choices count how you'll feel and what you'll stick with` },
          { text: `There's no difference`, why: `One treats you like a spreadsheet.` },
          { text: `Reasonable means lazy`, why: `It means realistic.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's note.`,
        template: `Not [[1]]. Lets me [[2]]. Worth it.`,
        blanks: [[`efficient`], [`sleep`]],
        distractors: [`fun`, `win`],
      },
      {
        kind: `sortGroups`,
        prompt: `Coldly rational or reasonable?`,
        groups: [`Coldly rational`, `Reasonable`],
        items: [
          { text: `Zero cash: it earns too little`, group: 0 },
          { text: `Six months of cash so you sleep well`, group: 1 },
          { text: `Never pay a cheap loan off early`, group: 0 },
          { text: `Pay off a loan early because debt stresses you`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do people take medicine for a fever that's helping them?`,
        options: [
          { text: `They don't know fevers help`, why: `Many do, and still take it.` },
          { text: `Doctors force them`, why: `No.` },
          { text: `Feeling terrible is real and matters to people` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years early did Nora pay off her mortgage? (a number)`,
        answers: [`10`, `ten`],
        placeholder: `Years`,
      },
      {
        kind: `findBug`,
        prompt: `An adviser's notes on Ray. Which line ignores that Ray is a person?`,
        lines: [`Ray has $40,000 in savings.`, `Ray is scared of shares after 2009.`, `So Ray should put all $40,000 into shares tomorrow.`],
        bug: 2,
        fix: `So Ray could start with a small monthly amount he can live with.`,
        explanation: `Rational on paper, but Ray would panic and sell at the first drop.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each choice to why it's reasonable.`,
        pairs: [
          [`Extra cash`, `You sleep better`],
          [`Paying off a cheap mortgage`, `No debt stress`],
          [`A small monthly start for Ray`, `He'll actually stick with it`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do reasonable choices often win over decades?`,
        options: [
          { text: `They always earn more`, why: `Not always more on paper.` },
          { text: `You keep making them, year after year` },
          { text: `They're tax-free`, why: `Not the reason.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reminder.`,
        tiles: [`You're`, `a`, `person,`, `not`, `a`, `spreadsheet`],
        distractors: [`robot`],
      },
      {
        kind: `sortGroups`,
        prompt: `Good reason or poor reason to make a money choice?`,
        groups: [`Good reason`, `Poor reason`],
        items: [
          { text: `"I'll stick with this when it's scary."`, group: 0 },
          { text: `"It looks clever."`, group: 1 },
          { text: `"My family can live with this."`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one money choice you'd make that isn't "optimal" on paper but would let you sleep better. Is it worth it to you?`,
    starters: [`Not optimal, but I'd...`, `It's worth it because...`],
  },
  deepen: {
    title: `Sleep-well money`,
    summary: `Professional advisers often find that the best plan for a client isn't the one with the highest expected return. It's the one the client won't abandon. Paying a bit for peace of mind, through more cash, less debt or a simpler setup, is often one of the best returns there is.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 11 (fever analogy: rational vs reasonable; people aren't spreadsheets) and ch. 20 (paying off a house despite cheap mortgage, as the author's own reasonable choice, retold as Nora's). Paraphrased.`,
};

export default lesson;

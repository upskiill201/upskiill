import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 8 — Maya looks back on her year with the notebook. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Maya's Year`,
  summary: `A year ago, a lawyer's letter brought $20,000 and a green notebook. Maya sits down to see what changed, and what didn't.`,
  minutes: 12,
  outcomes: [
    `Review a year of money behaviour honestly`,
    `See which changes came from mindset, not income`,
    `Plan your own yearly look back`,
  ],
  learn: [
    {
      kind: `story`,
      title: `One year on`,
      beats: [
        { speaker: `narrator`, text: `A year ago, Maya had $2,000 in savings, a car payment and a vague plan to "sort money out later". Then the notebook arrived.` },
        { speaker: `narrator`, text: `Now: $16,500 of cash (Room to Breathe: about five months), $21,000 in a broad fund, no car loan. Her salary rose a little, from $4,400 to $4,800 a month. Her spending barely moved.` },
        { speaker: `narrator`, text: `She held through two drops, said no to Sam's coin, the trading club, the "too good to miss" house and a commentator's crash. She cancelled a course she no longer wanted. She took a Friday off each month.` },
        { speaker: `narrator`, text: `"Hardly any of it came from earning more," she writes. "It came from behaving differently."` },
        { speaker: `narrator`, text: `The people around her, too: Ray started investing $200 a month. Theo talked himself out of the $62,000 car. Sam is still Sam, but he's asking better questions.` },
      ],
      choice: {
        prompt: `What made the biggest difference to Maya's year?`,
        options: [
          { text: `Her raise`, outcome: `It helped a little. Her spending staying still helped much more.` },
          { text: `The $20,000 from Nora`, outcome: `It gave her a start. Behaviour decided what happened to it.` },
          { text: `How she behaved: saving the gap, holding through drops, saying no`, outcome: `That's it. The course's whole idea in one year: money success is mostly behaviour.`, best: true },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Your yearly look back`,
      html:
        `<p>Maya will do this every year on the day the notebook arrived. Four questions: What did I save? What did I hold through? What did I say no to? Did my money buy me more control over my time?</p>` +
        `<p>Notice none of them is "did I beat the market?". That isn't her game.</p>`,
    },
  ],
  apply: {
    scenario: `Maya's year.`,
    items: [
      {
        kind: `mcq`,
        prompt: `How much did Maya have in savings a year ago?`,
        options: [
          { text: `$16,500`, why: `That's now.` },
          { text: `$20,000`, why: `That was Nora's gift.` },
          { text: `$2,000` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Maya's line.`,
        template: `Hardly any of it came from earning more. It came from [[1]] differently.`,
        blanks: [[`behaving`]],
        distractors: [`investing`, `spending`],
      },
      {
        kind: `sortGroups`,
        prompt: `Came from behaviour, or from income?`,
        groups: [`Behaviour`, `Income`],
        items: [
          { text: `Spending barely moving`, group: 0 },
          { text: `A raise from $4,400 to $4,800`, group: 1 },
          { text: `Holding through two drops`, group: 0 },
          { text: `Saying no to the coin`, group: 0 },
        ],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their year.`,
        pairs: [
          [`Ray`, `Started investing $200 a month`],
          [`Theo`, `Didn't buy the $62,000 car`],
          [`Sam`, `Asking better questions`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which question is NOT on Maya's yearly look back?`,
        options: [
          { text: `Did I beat the market?` },
          { text: `What did I say no to?`, why: `That's on it.` },
          { text: `Did my money buy me more control over my time?`, why: `That's on it.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `About how many months is Maya's Room to Breathe now? (a number)`,
        answers: [`5`, `five`],
        placeholder: `Months`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's review. Which line gives the wrong lesson?`,
        lines: [`My spending barely moved.`, `I held through two drops.`, `The main reason I'm ahead is my raise.`],
        bug: 2,
        fix: `The main reason I'm ahead is how I behaved.`,
        explanation: `The raise was small; behaviour did most of the work.`,
      },
      {
        kind: `mcq`,
        prompt: `What does Maya now do one Friday a month?`,
        options: [
          { text: `Trade shares`, why: `Not her game.` },
          { text: `Take it off: money buying time` },
          { text: `Work overtime`, why: `The opposite.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the course in four words.`,
        tiles: [`Money`, `is`, `mostly`, `behaviour`],
        distractors: [`maths`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's yearly questions.`,
        lines: [`What did I save?`, `What did I hold through?`, `What did I say no to?`, `Did my money buy me time?`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick a date for your own yearly look back. Answer Maya's four questions for the past year, as honestly as you can.`,
    starters: [`My date:...`, `Saved:...`, `Held through:...`, `Said no to:...`, `Time bought:...`],
  },
  deepen: {
    title: `Behaviour compounds too`,
    summary: `A single good money decision is nice. A habit of good decisions compounds like money does: each year's choices make next year's easier, and the gap between people with good habits and people without grows wider every decade.`,
  },
  notes: `Course recap lesson. Running numbers: cash $16,500 (about 5 months of $3,400 costs), fund $21,000 (as at Ch9 UC start).`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 5 (Checkpoint) — reasonable plans, loved holdings, short runs. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Reasonable Wins`,
  summary: `Sam's perfect plan, Nora's early mortgage, the 14-fund mix and the short runs. Check you can pick the plan you'll keep.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Judge any plan by whether you'll stick with it`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `A reasonable plan you keep beats a perfect plan you quit. Own what you understand. Make every short run survivable.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 6 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's the most important test of any money plan?`,
        options: [
          { text: `Its maximum possible return`, why: `Useless if you abandon it.` },
          { text: `How clever it sounds`, why: `Clever isn't the point.` },
          { text: `Whether you'll stick with it when things get scary` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Reasonable or coldly rational?`,
        groups: [`Reasonable`, `Coldly rational`],
        items: [
          { text: `Paying off a cheap mortgage to sleep well`, group: 0 },
          { text: `Borrowing to invest double`, group: 1 },
          { text: `Owning things you can explain`, group: 0 },
          { text: `Holding zero cash`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Complete the line.`,
        template: `The long run is just a lot of [[1]] runs.`,
        blanks: [[`short`]],
        distractors: [`good`, `long`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the person to the lesson.`,
        pairs: [
          [`Sam`, `A perfect plan he couldn't hold`],
          [`Nora`, `"Not efficient. Lets me sleep."`],
          [`Maya`, `A boring plan she kept`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did Nora hold her drugstore shares in a drop?`,
        options: [
          { text: `She understood the business and trusted it` },
          { text: `She forgot she owned them`, why: `She tracked everything.` },
          { text: `She couldn't sell`, why: `She could; she chose not to.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Sam borrowed $20,000 and had $20,000 of his own. How much did he invest in total, in dollars?`,
        answers: [`40000`, `40,000`, `$40,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's summary. Which line is wrong?`,
        lines: [`A plan has to survive a big drop.`, `People aren't spreadsheets.`, `The perfect plan is always the best plan.`],
        bug: 2,
        fix: `The plan you'll stick with is usually the best plan.`,
        explanation: `Perfect on paper isn't perfect if you quit it.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's title.`,
        tiles: [`Reasonable`, `beats`, `perfect`],
        distractors: [`rational`],
      },
      {
        kind: `mcq`,
        prompt: `Ray is scared of shares. What's a reasonable first step?`,
        options: [
          { text: `All his savings into shares tomorrow`, why: `He'd panic at the first drop.` },
          { text: `A small monthly amount he can live with` },
          { text: `Never invest at all`, why: `He'd miss decades of growth.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Helps you survive the short run?`,
        groups: [`Helps`, `Hurts`],
        items: [
          { text: `Checking prices once a quarter`, group: 0 },
          { text: `Price alerts on your phone`, group: 1 },
          { text: `Low debt`, group: 0 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Order Sam's story.`,
        lines: [`Reads about an optimal plan`, `Borrows to invest double`, `Market falls 35%`, `Sells at the bottom`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your money plan in three sentences. Then ask: would I keep this through a 35% drop? Change one thing if not.`,
    starters: [`My plan:...`, `Would I keep it? ...`],
  },
  notes: `Checkpoint for Chapter 6, lessons 1–4.`,
};

export default lesson;

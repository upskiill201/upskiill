import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 7 — the events that matter most are the ones nobody predicted. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Nobody Saw It`,
  summary: `The biggest money events of the last hundred years have one thing in common: almost nobody saw them coming. That's not bad luck. It's how the world works.`,
  minutes: 11,
  outcomes: [
    `Explain why the biggest events are the hardest to predict`,
    `Stop trusting confident forecasts`,
    `Prepare for surprises instead of predicting them`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The surprises that shape everything`,
      html:
        `<p>Think of the events that changed money most in the last century: a great depression, a world war, the attacks of September 2001, the 2008 crash, a global pandemic. Almost no one predicted any of them in advance.</p>` +
        `<p>This isn't because experts are stupid. It's because the biggest events are, by their nature, the ones that had never happened before. If they'd been predictable, people would have prepared, and they wouldn't have been so big.</p>` +
        `<p>Things that have never happened before happen all the time. So the smart move isn't to get better at predicting. It's to <strong>prepare for being surprised</strong>: cash, low debt, a plan that bends.</p>`,
    },
    {
      kind: `check`,
      question: `Why are the biggest events so hard to predict?`,
      options: [`Experts don't try`, `They're usually things that had never happened before`, `They're random noise`],
      answer: 1,
      explanation: `If people had seen them coming, they'd have prepared, and they wouldn't have been so big.`,
    },
  ],
  apply: {
    scenario: `The surprises nobody saw.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Widely predicted in advance, or a surprise?`,
        groups: [`Surprise`, `Widely predicted`],
        items: [
          { text: `The 2008 crash`, group: 0 },
          { text: `A global pandemic in 2020`, group: 0 },
          { text: `The sun rising tomorrow`, group: 1 },
          { text: `The attacks of September 2001`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why aren't the biggest events predicted?`,
        options: [
          { text: `If they were predictable, people would prepare and they wouldn't be so big` },
          { text: `Experts hide them`, why: `No.` },
          { text: `They're too small to notice`, why: `They're the biggest events.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `The line to remember.`,
        template: `Things that have never happened [[1]] happen all the [[2]].`,
        blanks: [[`before`], [`time`]],
        distractors: [`again`, `rarely`],
      },
      {
        kind: `mcq`,
        prompt: `Given this, what's the smart move?`,
        options: [
          { text: `Find a better forecaster`, why: `Nobody reliably predicts these.` },
          { text: `Stay out of markets forever`, why: `That costs decades of growth.` },
          { text: `Prepare to be surprised: cash, low debt, a plan that bends` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `A TV forecaster's claim. Which line should make you most suspicious?`,
        lines: [`The economy has some risks.`, `I am certain a crash will start next March.`, `Nobody knows exactly what's next.`],
        bug: 1,
        fix: `Nobody can know when the next crash will start.`,
        explanation: `Confident timing of big events is the least trustworthy kind of forecast.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the protection to the surprise it handles.`,
        pairs: [
          [`Cash`, `Sudden job loss`],
          [`Low debt`, `A crash in what you own`],
          [`A plan that bends`, `Anything nobody saw coming`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `One word: what should you prepare for, instead of trying to predict?`,
        answers: [`surprise`, `surprises`, `being surprised`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `Does this mean experts are stupid?`,
        options: [
          { text: `Yes`, why: `They're often very smart.` },
          { text: `No: the biggest events are just inherently hard to see` },
          { text: `Only economists are`, why: `It's not about intelligence.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the smart move.`,
        tiles: [`Prepare`, `to`, `be`, `surprised`],
        distractors: [`predict`],
      },
      {
        kind: `sortGroups`,
        prompt: `Predicting or preparing?`,
        groups: [`Predicting`, `Preparing`],
        items: [
          { text: `"Sell before the crash in March."`, group: 0 },
          { text: `"Keep six months of cash, whatever happens."`, group: 1 },
          { text: `"Avoid debt that could sink me in any crisis."`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one surprise that would hurt you most (job loss, illness, a crash). What's one thing you could do this month to be more prepared for it, without predicting when?`,
    starters: [`The surprise that would hurt most:...`, `To prepare, I'll...`],
  },
  deepen: {
    title: `Why forecasts feel convincing`,
    summary: `Forecasts sell. Viewers want to know what's next, and confident people get airtime. But when researchers check, the track record of predicting recessions and crashes is poor. The useful question isn't "what will happen?" It's "am I OK whatever happens?"`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 12 (the most important events were unprecedented; "things that have never happened before happen all the time"; prepare rather than predict). Paraphrased.`,
};

export default lesson;

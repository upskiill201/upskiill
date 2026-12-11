import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 2 — progress is slow and invisible; setbacks are fast and loud. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Slow Progress, Fast Setbacks`,
  summary: `Maya's fund grew for nine years and nobody noticed. It fell for one month and it was all anyone talked about. Growth is slow; losses are loud.`,
  minutes: 11,
  outcomes: [
    `Explain why progress is easy to miss and setbacks are easy to see`,
    `Notice how this tilts the news towards gloom`,
    `Keep long-term progress in view`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two kinds of change`,
      before: {
        label: `Setbacks: fast and loud`,
        text: `A crash can take 30% off in a month. A factory closes in a day. A scandal breaks overnight. Each one is a headline.`,
      },
      after: {
        label: `Progress: slow and quiet`,
        text: `Maya's fund grew a little most months for nine years. Medicines improve year by year. Incomes creep up. None of it is a headline on any given day.`,
      },
      notes: [
        `Growth comes from compounding, which takes time. Destruction comes from single events, which take moments.`,
        `So the news is mostly setbacks, even in decades when life is mostly getting better.`,
      ],
    },
    {
      kind: `reading`,
      title: `Keep the long view in sight`,
      html:
        `<p>Nora kept one page in her notebook just for slow progress: her total every ten years, and a few notes on life getting easier. "So I remember the quiet part," she wrote.</p>` +
        `<p>Maya starts the same page. Without it, the loud setbacks drown out the slow gains.</p>`,
    },
  ],
  apply: {
    scenario: `Slow gains, loud losses.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why is progress easy to miss?`,
        options: [
          { text: `It doesn't really happen`, why: `It happens slowly.` },
          { text: `It's slow and compounding, so no single day is news` },
          { text: `It's kept secret`, why: `No.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Fast and loud, or slow and quiet?`,
        groups: [`Fast and loud`, `Slow and quiet`],
        items: [
          { text: `A 30% crash in a month`, group: 0 },
          { text: `Nine years of steady fund growth`, group: 1 },
          { text: `A factory closing overnight`, group: 0 },
          { text: `Medicines improving each year`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The pattern.`,
        template: `Growth comes from [[1]], which takes time. Destruction comes from single [[2]].`,
        blanks: [[`compounding`], [`events`]],
        distractors: [`luck`, `years`],
      },
      {
        kind: `mcq`,
        prompt: `What does this do to the news?`,
        options: [
          { text: `Makes it mostly good news`, why: `The opposite.` },
          { text: `Nothing`, why: `It tilts it.` },
          { text: `Tilts it towards setbacks, even when life is mostly improving` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `For how many years did Maya's fund grow quietly? (a number)`,
        answers: [`9`, `nine`],
        placeholder: `Years`,
      },
      {
        kind: `findBug`,
        prompt: `Ray's reasoning. Which line falls for the loud setback?`,
        lines: [`The fund grew for nine years.`, `This month it dropped.`, `So investing has been a disaster.`],
        bug: 2,
        fix: `One loud month doesn't cancel nine quiet years.`,
        explanation: `The setback is louder, not bigger.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each change to its speed.`,
        pairs: [
          [`A crash`, `A month`],
          [`Compounding`, `Decades`],
          [`A scandal`, `Overnight`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did Nora keep a page for slow progress?`,
        options: [
          { text: `So she'd remember the quiet part` },
          { text: `To show off`, why: `It was private.` },
          { text: `Her accountant asked`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the pattern.`,
        tiles: [`Progress`, `is`, `slow,`, `setbacks`, `are`, `fast`],
        distractors: [`loud`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Nora's progress page totals.`,
        lines: [`$38,000 at 40`, `$95,000 at 50`, `About $250,000 at 65`, `About $590,000 at 75`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: start your own slow-progress page. Write where your money stood a year ago and where it stands now.`,
    starters: [`A year ago:...`, `Now:...`],
  },
  deepen: {
    title: `A building takes a year; a fire takes an hour`,
    summary: `It's a simple truth: building takes time and destroying doesn't. That's why the world's progress is quietly enormous while its setbacks fill the news. Long-term investors who know this can read the news without letting it run their plans.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 17 (growth driven by compounding is slow; destruction from single points of failure is fast; news focuses on setbacks). Teyro characters.`,
};

export default lesson;

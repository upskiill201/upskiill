import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 2 — compounding fools our intuition (the ice-age analogy). */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Why Growth Fools Us`,
  summary: `Ice ages weren't caused by brutal winters. They were caused by summers that were a little too cool. Compounding works the same way, and our brains can't see it.`,
  minutes: 11,
  outcomes: [
    `Explain why compounding feels wrong to our brains`,
    `Use the ice-age picture to remember it`,
    `Stop underestimating small, steady habits`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Snow that never melts`,
      html:
        `<p>Scientists once assumed ice ages needed terribly cold winters. They were wrong. What mattered were summers that were just slightly too cool to melt the previous winter's snow.</p>` +
        `<p>A little snow survives one summer. The next winter adds more. The white surface reflects more sunlight, which makes the next summer cooler still, so more snow survives. Small and boring, repeated for long enough, covers continents.</p>` +
        `<p>Money works the same way. Our brains think in straight lines: save a bit more, get a bit more. Compounding curves upward, so we underestimate it badly. Ask someone what 8 doubled ten times is and most guess a few hundred. It's over 8,000.</p>` +
        `<p>That's why people give up on good habits too early, and why small, steady choices are so powerful. <strong>You don't need tremendous force to create tremendous results.</strong></p>`,
    },
    {
      kind: `check`,
      question: `What really caused ice ages?`,
      options: [`Brutal winters`, `Summers slightly too cool to melt the snow`, `Volcanoes`],
      answer: 1,
      explanation: `Small leftovers, building year after year. That's compounding.`,
    },
  ],
  apply: {
    scenario: `How compounding tricks us.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why do our brains underestimate compounding?`,
        options: [
          { text: `We think in straight lines, but compounding curves upward` },
          { text: `Compounding is a myth`, why: `It's very real.` },
          { text: `It only works for the rich`, why: `Nora proves otherwise.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Order how an ice age builds.`,
        lines: [`A cool summer leaves some snow`, `Next winter adds more`, `White snow reflects more sun`, `Next summer is cooler, more snow survives`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Double 8 three times (8 → 16 → ...). What do you get?`,
        answers: [`64`, `sixty-four`],
        placeholder: `Number`,
      },
      {
        kind: `fillBlank`,
        prompt: `The idea to remember.`,
        template: `You don't need tremendous [[1]] to create tremendous [[2]].`,
        blanks: [[`force`, `effort`], [`results`]],
        distractors: [`luck`, `debt`],
      },
      {
        kind: `mcq`,
        prompt: `Maya has saved $100 a month for a year and "it barely shows". What's the compounding view?`,
        options: [
          { text: `Stop; it's not working`, why: `Early compounding always looks small.` },
          { text: `Save in bigger bursts instead`, why: `Steady is what compounds.` },
          { text: `It's the cool summer. Keep going` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Straight-line thinking or compounding thinking?`,
        groups: [`Straight line`, `Compounding`],
        items: [
          { text: `"Double the years, double the money."`, group: 0 },
          { text: `"The later years will do far more than the early ones."`, group: 1 },
          { text: `"Small amounts don't matter."`, group: 0 },
          { text: `"Each year's growth starts growing too."`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Theo's reasoning. Which line is straight-line thinking?`,
        lines: [`I'll invest $200 a month.`, `In 40 years that's only $96,000, so why bother?`, `I'll leave it alone.`],
        bug: 1,
        fix: `In 40 years, with growth, it could be several times what I put in.`,
        explanation: `$96,000 is just what he'd put in. Growth on growth could make it many times that.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the ice age to money.`,
        pairs: [
          [`A little snow surviving summer`, `A little money saved and kept`],
          [`More sunlight reflected`, `Returns earning returns`],
          [`Ice across continents`, `A fortune after decades`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do people quit good money habits too early?`,
        options: [
          { text: `Early results look tiny, so they assume it isn't working` },
          { text: `Good habits stop working after a year`, why: `They get stronger over time.` },
          { text: `Banks make them`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the warning.`,
        tiles: [`Don't`, `quit`, `in`, `the`, `cool`, `summer`],
        distractors: [`winter`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick one small money habit you gave up because "it wasn't doing anything". Restart it today, smaller if needed.`,
    starters: [`The habit I'm restarting:...`, `How small I'll start:...`],
  },
  deepen: {
    title: `Ten doublings`,
    summary: `A favourite puzzle: fold a sheet of paper in half 42 times and how thick is it? Most people guess a few metres. In theory it would reach the Moon. Doubling is easy to say and almost impossible to feel. That's exactly why patient savers keep surprising everyone, including themselves.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 4 (ice ages from cool summers, not cold winters; compounding counterintuitive; "you don't need tremendous force to create tremendous results"; 8 doubled puzzle style). Paper-folding illustration is a well-known puzzle.`,
};

export default lesson;

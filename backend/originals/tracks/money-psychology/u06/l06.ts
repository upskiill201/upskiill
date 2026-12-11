import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 6 — history is the study of change; using it as a forecast map misleads. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `The Crash That Wasn't Coming`,
  summary: `Ray spent ten years waiting for the next 2009, and kept his money in cash. When the next crash came, it looked nothing like 2009.`,
  minutes: 12,
  outcomes: [
    `Explain why the past is a poor map of the future`,
    `See how waiting for the "last" crisis can cost you`,
    `Use history for lessons, not forecasts`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Ray's ten-year wait`,
      beats: [
        { speaker: `narrator`, text: `After 2009, Ray made a rule: "When I see banks wobble and house prices crack, I'll know it's coming again. Until then, I'm in cash."` },
        { speaker: `narrator`, text: `For ten years, he watched for wobbling banks. They didn't wobble. Shares roughly tripled. His cash sat still.` },
        { speaker: `narrator`, text: `Then, in 2020, the next crash came. Not from banks or houses, but from a virus that shut down the world in weeks. Nothing in Ray's 2009 checklist had warned him.` },
        { speaker: `narrator`, text: `And then the strangest part: within months, shares were higher than before the crash.` },
        { speaker: `narrator`, text: `"I prepared for the last war," Ray says quietly. "Not the next one."` },
      ],
      choice: {
        prompt: `What was Ray's mistake?`,
        options: [
          { text: `Being afraid of crashes`, outcome: `A little fear is healthy. The trouble was using one past crash as a map.` },
          { text: `Expecting the next crisis to look like the last one`, outcome: `That's it. History rarely repeats in detail. The next big event usually looks nothing like the last.`, best: true },
          { text: `Not reading the news enough`, outcome: `He read it constantly. No headline predicted 2020.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `History is the study of change`,
      html:
        `<p>History is useful. But it's the study of <strong>change</strong>, and that's exactly why it's a dangerous map. The biggest money events are often ones that had never happened before, so the past gave no warning.</p>` +
        `<p>Ray learned a true lesson from 2009: debt and panic are dangerous. Then he turned it into a false forecast: "the next crash will look like this one." The lesson was worth keeping. The forecast cost him ten years of growth.</p>`,
    },
  ],
  apply: {
    scenario: `Ray's ten-year wait.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What was Ray waiting for?`,
        options: [
          { text: `A virus`, why: `He didn't see that coming.` },
          { text: `Wobbling banks and cracking house prices, like 2009` },
          { text: `A big raise`, why: `Not the story.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Ray's realisation.`,
        template: `I prepared for the [[1]] war, not the [[2]] one.`,
        blanks: [[`last`], [`next`]],
        distractors: [`big`, `cold`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Ray's decade.`,
        lines: [`2009: loses job and house`, `Makes a rule: cash until banks wobble`, `Shares roughly triple`, `2020: a virus crash nobody predicted`, `Shares recover within months`],
      },
      {
        kind: `sortGroups`,
        prompt: `A lesson from history, or a forecast from history?`,
        groups: [`Lesson (keep it)`, `Forecast (careful)`],
        items: [
          { text: `"Too much debt is dangerous."`, group: 0 },
          { text: `"The next crash will start in banks."`, group: 1 },
          { text: `"People panic in crashes."`, group: 0 },
          { text: `"Shares will drop exactly 50% again."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is history a dangerous map?`,
        options: [
          { text: `Historians make mistakes`, why: `Not the main problem.` },
          { text: `The past never matters`, why: `It matters for lessons.` },
          { text: `The biggest events are often ones that had never happened before` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `For how many years did Ray stay in cash waiting? (a number)`,
        answers: [`10`, `ten`],
        placeholder: `Years`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's prediction. Which line repeats Ray's mistake?`,
        lines: [`Crashes happen; I'll keep cash.`, `The next crash will be exactly like 2020, so I'll watch for viruses.`, `I'll keep investing monthly.`],
        bug: 1,
        fix: `The next crash will probably look different; I'll be ready for any kind.`,
        explanation: `Expecting the last crisis to repeat is the trap.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each crisis to what started it.`,
        pairs: [
          [`2009`, `Banks and houses`],
          [`2020`, `A virus`],
          [`The next one`, `Probably something new`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did Ray's ten-year wait cost him?`,
        options: [
          { text: `A decade of growth while shares roughly tripled` },
          { text: `Nothing; cash is safe`, why: `Safe, but it missed a lot.` },
          { text: `His house`, why: `That was 2009.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the idea.`,
        tiles: [`History`, `is`, `the`, `study`, `of`, `change`],
        distractors: [`repeats`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one money rule you hold because of something that happened before. Is it a lesson (keep it) or a forecast (question it)?`,
    starters: [`My rule:...`, `Lesson or forecast? ...`],
  },
  deepen: {
    title: `Generals and the last war`,
    summary: `There's an old saying that generals always prepare to fight the last war. Investors do it too: after a housing crash, they watch housing; after a tech crash, they avoid tech. Meanwhile the next surprise grows somewhere nobody is looking. The fix isn't better forecasting. It's being prepared for things you can't name.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 12 (history as the study of change; investors relying on the past as a map; generals fighting the last war). Ray's decade is Teyro's.`,
};

export default lesson;

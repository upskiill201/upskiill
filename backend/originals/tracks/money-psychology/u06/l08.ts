import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 8 — use history for what never changes: how people behave with greed and fear. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `What Never Changes`,
  summary: `The details of every crisis are new. The people in them are not. Greed, fear and the hunger for a good story never change. That's what history is good for.`,
  minutes: 12,
  outcomes: [
    `Separate what changes from what never changes in money`,
    `Use history to understand behaviour`,
    `Build rules on human nature, not on old details`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Reading history the right way`,
      steps: [
        { title: `1. Ignore the details`, body: `Which industry crashed, which country, which year: those change every time. Don't build a plan on them.` },
        { title: `2. Look for the people`, body: `In every boom: people got greedy and borrowed too much. In every crash: people panicked and sold at the bottom. That repeats.` },
        { title: `3. Notice the incentives`, body: `People do what they're rewarded for, even when it's harmful. Bankers rewarded for loans make loans. That repeats too.` },
        { title: `4. Build your rules on the repeating parts`, body: `"I won't borrow to chase a boom." "I won't sell in a panic." Rules about people work in any crisis.` },
      ],
    },
    {
      kind: `compare`,
      title: `Ray's old rule vs his new one`,
      before: {
        label: `Built on details`,
        text: `"When banks wobble and house prices crack, get out."`,
      },
      after: {
        label: `Built on people`,
        text: `"When everyone around me is greedy, borrow less. When everyone is scared, don't sell."`,
      },
      notes: [
        `The first rule only works if the next crisis looks like 2009. The second works for any crisis.`,
      ],
    },
  ],
  apply: {
    scenario: `What history is good for.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Changes every time, or never changes?`,
        groups: [`Changes`, `Never changes`],
        items: [
          { text: `Which industry crashes`, group: 0 },
          { text: `Greed in a boom`, group: 1 },
          { text: `The year it happens`, group: 0 },
          { text: `Panic in a crash`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What is history most useful for, with money?`,
        options: [
          { text: `Predicting exact dates`, why: `It's poor at that.` },
          { text: `Understanding how people behave` },
          { text: `Picking the next hot industry`, why: `The details change.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order the steps for reading history.`,
        lines: [`Ignore the details`, `Look for the people`, `Notice the incentives`, `Build your rules on the repeating parts`],
      },
      {
        kind: `fillBlank`,
        prompt: `Ray's new rule.`,
        template: `When everyone is greedy, [[1]] less. When everyone is scared, don't [[2]].`,
        blanks: [[`borrow`], [`sell`]],
        distractors: [`save`, `buy`],
      },
      {
        kind: `mcq`,
        prompt: `Why does Ray's new rule work better?`,
        options: [
          { text: `It's based on human behaviour, which repeats in any crisis` },
          { text: `It's more detailed`, why: `It's less detailed, on purpose.` },
          { text: `It predicts the date`, why: `It doesn't try to.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Sam's history lesson. Which line is built on details, not people?`,
        lines: [`People always get greedy in booms.`, `Tech stocks will crash in exactly the same way as last time.`, `People panic in crashes.`],
        bug: 1,
        fix: `Something will crash someday, probably differently.`,
        explanation: `The details change every time; the people don't.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the repeating behaviour to the rule it suggests.`,
        pairs: [
          [`Greed in booms`, `Don't borrow to chase it`],
          [`Panic in crashes`, `Don't sell at the bottom`],
          [`People follow incentives`, `Ask who's paid to sell you this`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Name one emotion that shows up in every crash. (one word)`,
        answers: [`fear`, `panic`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `What do people tend to do, according to step 3?`,
        options: [
          { text: `Whatever is best for everyone`, why: `Not always.` },
          { text: `Whatever history tells them`, why: `They mostly don't read it.` },
          { text: `What they're rewarded for, even when it's harmful` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the principle.`,
        tiles: [`The`, `details`, `change,`, `people`, `don't`],
        distractors: [`never`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: rewrite one of your money rules so it's about people (greed, fear, incentives) instead of a specific past event.`,
    starters: [`My old rule:...`, `My new rule:...`],
  },
  deepen: {
    title: `The one thing history can't change`,
    summary: `Markets, technologies and laws change constantly. Human nature changes almost not at all. People got greedy in railway booms, in tech booms and in housing booms, and panicked in every bust. If you understand that, you've learned the most useful thing history has to teach about money.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 12 (use history for things that don't change: greed, fear, response to incentives, not specific trends). Ray's rules are Teyro's.`,
};

export default lesson;

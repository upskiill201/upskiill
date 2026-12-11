import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 9 — write your own short money rules. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Write Your Rules`,
  summary: `Maya opens a new notebook. First page: her own money rules. Short enough to remember, specific enough to use.`,
  minutes: 13,
  outcomes: [
    `Write a short set of personal money rules`,
    `Make each rule specific and usable`,
    `Keep rules about behaviour, not predictions`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `How Maya writes her rules`,
      steps: [
        { title: `1. One rule for saving`, body: `"I save the gap between my income and my steady spending. When pay rises, spending doesn't."` },
        { title: `2. One rule for safety`, body: `"Six months of cash. No borrowing to invest. Ever."` },
        { title: `3. One rule for investing`, body: `"Same broad fund, every month. Drops are the ticket. I don't sell in a panic."` },
        { title: `4. One rule for stories`, body: `"Strong feeling? 48 hours and one checkable fact."` },
        { title: `5. One rule for what it's all for`, body: `"Money is for time: Fridays now, freedom later. Enough is a number I've written down."` },
      ],
    },
    {
      kind: `compare`,
      title: `A weak rule vs a strong one`,
      before: {
        label: `Weak`,
        text: `"Be smart with money." "Don't spend too much." "Invest when the time is right."`,
      },
      after: {
        label: `Strong`,
        text: `"Six months of cash." "Same fund, every month." "48 hours before any money decision that excites or scares me."`,
      },
      notes: [`Strong rules are specific, about behaviour, and need no prediction.`],
    },
  ],
  apply: {
    scenario: `Maya's rules.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order Maya's five rule areas.`,
        lines: [`Saving`, `Safety`, `Investing`, `Stories`, `What it's all for`],
      },
      {
        kind: `sortGroups`,
        prompt: `Strong rule or weak rule?`,
        groups: [`Strong`, `Weak`],
        items: [
          { text: `"Six months of cash."`, group: 0 },
          { text: `"Be smart with money."`, group: 1 },
          { text: `"Same fund, every month."`, group: 0 },
          { text: `"Invest when the time is right."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What makes a money rule strong?`,
        options: [
          { text: `It's long and detailed`, why: `Short is better.` },
          { text: `It predicts the market`, why: `Strong rules need no prediction.` },
          { text: `It's specific, about behaviour, and needs no prediction` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Maya's saving rule.`,
        template: `When pay [[1]], spending [[2]].`,
        blanks: [[`rises`], [`doesn't`]],
        distractors: [`falls`, `doubles`],
      },
      {
        kind: `mcq`,
        prompt: `Why is "invest when the time is right" weak?`,
        options: [
          { text: `It needs you to predict the right time, which nobody can` },
          { text: `It's too short`, why: `Short is fine.` },
          { text: `It's about investing`, why: `Investing rules are fine; this one needs prediction.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many rule areas does Maya write? (a number)`,
        answers: [`5`, `five`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's draft rules. Which one is weak?`,
        lines: [`Three months of cash before anything else.`, `$200 a month into a broad fund.`, `Buy shares before the next boom.`],
        bug: 2,
        fix: `Keep investing monthly, boom or not.`,
        explanation: `It depends on predicting the next boom.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each rule to the chapter behind it.`,
        pairs: [
          [`Six months of cash`, `Room for Error`],
          [`Drops are the ticket`, `The Price of Admission`],
          [`48 hours and one fact`, `Stories We Believe`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Maya's last rule say money is for?`,
        options: [
          { text: `Showing others she's doing well`, why: `That's ego.` },
          { text: `Time: Fridays now, freedom later` },
          { text: `The biggest number possible`, why: `She has an "enough" number.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the test for a rule.`,
        tiles: [`Specific,`, `about`, `behaviour,`, `no`, `prediction`],
        distractors: [`complex`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your five rules (saving, safety, investing, stories, what it's all for). Keep each one sentence.`,
    starters: [`Saving:...`, `Safety:...`, `Investing:...`, `Stories:...`, `What it's for:...`],
  },
  deepen: {
    title: `Rules beat willpower`,
    summary: `Willpower runs out, especially when you're scared or excited. Rules decided in calm moments work in stormy ones, because you don't have to decide again. That's why the most consistent savers and investors tend to have a few simple, fixed rules.`,
  },
  notes: `Synthesis lesson for the whole course; draws on ch. 19 (summary of lessons). Rules are Teyro's wording.`,
};

export default lesson;

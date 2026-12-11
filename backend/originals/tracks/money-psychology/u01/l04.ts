import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 4 — saving and investing for retirement are new ideas; we're all newcomers. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `New at This`,
  summary: `Money is thousands of years old. Saving for your own retirement is barely two generations old. No wonder most of us are winging it.`,
  minutes: 11,
  outcomes: [
    `Explain how new modern saving and investing really are`,
    `Go easier on yourself and others for money mistakes`,
    `Name the money tools that are younger than your parents`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `How new is all this?`,
      steps: [
        { title: `Money: about 2,600 years old`, body: `The first official coins are thought to date from around 600 BC.` },
        { title: `Retirement: about two generations old`, body: `Before the 1940s, more than half of American men over 65 were still working. Most people worked until they couldn't.` },
        { title: `Saving for it yourself: since the 1980s`, body: `The idea that everyone deserves a dignified retirement, paid for by their own saving and investing, only took hold in the 1980s.` },
        { title: `The tools: younger than your parents`, body: `The 401(k) appeared in 1978. Index funds are around 50 years old. Credit cards, car loans and mortgages for everyone only spread after World War II.` },
      ],
    },
    {
      kind: `reading`,
      title: `We're all newcomers`,
      html:
        `<p>Dogs were tamed thousands of years ago and still act a bit like wolves. We've had a few decades with today's money system and expect to have mastered it.</p>` +
        `<p>Maya's dad, Ray, never had a pension. His grandfather worked until 70. Nobody in the family had ever invested before Nora. "Nobody taught me any of this," Ray says. He's not making excuses. It's true.</p>` +
        `<p>We do crazy things with money partly because we're all new to this. That's not a reason to give up. It's a reason to be patient with yourself while you learn.</p>`,
    },
  ],
  apply: {
    scenario: `How new is the money game we're all playing?`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Put these in order, oldest first.`,
        lines: [`First official coins`, `Social security pension cheques begin`, `The 401(k) appears`, `You start your first job`],
      },
      {
        kind: `mcq`,
        prompt: `Before the 1940s, what did most older men in America do?`,
        options: [
          { text: `Retired at 55 on a pension`, why: `Pensions were rare.` },
          { text: `Lived off their investments`, why: `Very few people invested.` },
          { text: `Kept working` },
        ],
        answer: 2,
        explanation: `More than half of men over 65 were still working. Retirement as we know it is new.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `In which year did the 401(k) appear?`,
        answers: [`1978`],
        placeholder: `Year`,
      },
      {
        kind: `fillBlank`,
        prompt: `The main idea.`,
        template: `We're not crazy with money. We're all just [[1]].`,
        blanks: [[`newcomers`, `beginners`, `new`, `newbies`]],
        distractors: [`experts`, `lazy`],
      },
      {
        kind: `sortGroups`,
        prompt: `Old idea or new idea?`,
        groups: [`Thousands of years old`, `A few decades old`],
        items: [
          { text: `Coins`, group: 0 },
          { text: `Index funds`, group: 1 },
          { text: `Saving for your own retirement`, group: 1 },
          { text: `Trading goods at a market`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `How should Maya treat her dad's money mistakes, given all this?`,
        options: [
          { text: `With patience: nobody taught him, and the system is new` },
          { text: `With anger: he should have known`, why: `He was never taught, and the tools barely existed.` },
          { text: `Ignore them`, why: `She can learn from them, kindly.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Which line is a myth?`,
        lines: [`Credit cards for everyone spread after World War II.`, `In the old days, everyone had a good pension.`, `Index funds are around 50 years old.`],
        bug: 1,
        fix: `Pensions were rare; only about a quarter of older people had one in 1975.`,
        explanation: `The "everyone had a pension" story is greatly exaggerated.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the tool to roughly how old it is.`,
        pairs: [
          [`Coins`, `About 2,600 years`],
          [`Index funds`, `About 50 years`],
          [`The 401(k)`, `Since 1978`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the most useful takeaway from "we're all newcomers"?`,
        options: [
          { text: `Money is too new to learn, so don't bother`, why: `The opposite: it's learnable, it just hasn't been taught.` },
          { text: `Be patient with yourself while you learn` },
          { text: `Only experts should invest`, why: `Nora wasn't an expert.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build what Ray says.`,
        tiles: [`Nobody`, `taught`, `me`, `any`, `of`, `this`],
        distractors: [`wanted`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list one money thing nobody ever taught you. Write the first small step you'll take this week to learn it.`,
    starters: [`Nobody ever taught me...`, `This week I'll...`],
  },
  deepen: {
    title: `Winging it with student loans`,
    summary: `In 1940 fewer than 1 in 20 American adults had a university degree; by 2015 it was 1 in 4, and tuition had risen more than fourfold after inflation. Something that big arriving that fast meant nobody had decades of experience to learn from. It helps explain why so many people made painful choices with student loans. They weren't foolish. They were first.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 1 (first coins c. 600 BC; retirement two generations old; >50% of men 65+ working before the 1940s; pensions exaggerated; 401(k) 1978; index funds <50 years; consumer debt after WWII; college share and tuition; "we're all newbies"; dogs analogy).`,
};

export default lesson;

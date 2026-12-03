import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 2 — start early and stay focused: $24 for Manhattan; balanced vs focused; F.O.C.U.S. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Start Early, Stay Focused`,
  summary: `Rich dad had a little rhyme for people terrified of losing money. And Robert has a claim that upsets financial planners: if you have little money and want to be rich, don't be balanced. Be focused.`,
  minutes: 12,
  outcomes: [
    `Use rich dad's rhyme for people who hate risk`,
    `Explain the $24 Manhattan example`,
    `Tell balanced from focused, and know which you're choosing`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two honest choices`,
      before: {
        label: `If you hate risk: start early`,
        text: `"If you hate risk and worry, start early." Keep your day job, buy balanced, safe investments, and start young, because it takes time. Robert says Manhattan's $24 in trinkets, invested at 8% a year, would have grown to over $28 trillion by 1995.`,
      },
      after: {
        label: `If you want to get rich from little: focus`,
        text: `"If you have little money and you want to be rich, you must first be focused, not balanced." Put a lot of your eggs in a few baskets. F.O.C.U.S.: Follow One Course Until Successful.`,
      },
      notes: [
        `Robert: balanced people stay in one spot. To walk forward, you first have to go off-balance.`,
        `Edison, Gates and Patton's tanks, he says, were focused. The French went wide with the Maginot Line.`,
        `"The first question to ask yourself is, 'How do I respond to failure?'" If it makes you weak, play it safe, and start early.`,
      ],
    },
    {
      kind: `reading`,
      title: `Playing not to lose`,
      html:
        `<p>Most people, Robert says, buy a safe, sensible, balanced portfolio: cash, low-yield bonds, a few funds. It's better than most people have. "But it is not a winning portfolio. It is a portfolio of someone playing not to lose."</p>` +
        `<p>Stacking the asset column is easy, he says: "It's really a low-aptitude game. Fifth-grade math will do." What it takes is <strong>guts, patience and a great attitude toward failure.</strong></p>`,
    },
  ],
  apply: {
    scenario: `Early and focused.`,
    items: [
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's rhyme.`,
        tiles: [`If`, `you`, `hate`, `risk`, `and`, `worry,`, `start`, `early.`],
        distractors: [`late.`],
      },
      {
        kind: `fillBlank`,
        prompt: `What FOCUS stands for.`,
        template: `Follow One [[1]] Until [[2]].`,
        blanks: [[`Course`], [`Successful`]],
        distractors: [`Plan`, `Rich`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many dollars was Manhattan said to have been bought for? (a number)`,
        answers: [`24`, `$24`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Balanced or focused?`,
        groups: [`Balanced`, `Focused`],
        items: [
          { text: `A few eggs in many baskets`, group: 0 },
          { text: `Many eggs in a few baskets`, group: 1 },
          { text: `A bit of everything, a broker's mix`, group: 0 },
          { text: `One course, followed until it works`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert call the typical safe, balanced portfolio?`,
        options: [
          { text: `A portfolio of someone playing not to lose` },
          { text: `A winning portfolio`, why: `He said it isn't.` },
          { text: `A scam`, why: `He says it's better than most people have.` },
        ],
        answer: 0,
      },
      {
        kind: `mcq`,
        prompt: `What question should you ask yourself before going for it?`,
        options: [
          { text: `"How much can I borrow?"`, why: `He said how do you respond to failure.` },
          { text: `"How do I respond to failure?"` },
          { text: `"What's everyone else doing?"`, why: `That's the crowd.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Sam, 24, terrified of risk, plans. Which line ignores the rhyme?`,
        lines: [`I'll keep my job.`, `I'll wait till I'm 45 to start investing, when I feel ready.`, `I'll put a little in safe investments every month from now.`],
        bug: 1,
        fix: `I'll start now, while time is on my side.`,
        explanation: `"If you hate risk and worry, start early." Time is what makes safe investments work.`,
      },
      {
        kind: `mcq`,
        prompt: `How does Robert use walking to explain focus?`,
        options: [
          { text: `Walking is slow, so run`, why: `It's about balance.` },
          { text: `Walk daily for health`, why: `It's a picture.` },
          { text: `To move forward, you first have to go off-balance` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Choosing your path.`,
        lines: [`Ask how you respond to failure`, `If it weakens you, play it safe and start early`, `If it inspires you, focus`, `Follow one course until successful`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each example to its side.`,
        pairs: [
          [`Patton's tanks`, `Focused through weak spots`],
          [`The Maginot Line`, `Spread wide`],
          [`Manhattan's $24 at 8%`, `The power of starting early`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: be honest. How do you respond to failure? Based on that, choose: "start early and play it safe", or "focus on one course". Write your choice and your first step.`,
    starters: [`When I fail, I usually...`, `So my path is...`, `My first step:...`],
  },
  deepen: {
    title: `A staggering difference`,
    summary: `Robert says there's a staggering difference between someone who starts investing at 20 and someone who starts at 30. If you're over 25 and terrified of risk, he says, don't change: play it safe, but start accumulating your nest egg early, because it will take time.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Fear: "if you hate risk and worry, start early", starting at 20 vs 30, Manhattan's $24 at 8% worth over $28 trillion by 1995, playing not to lose, the balanced portfolio, "if you have little money and you want to be rich, you must first be focused, not balanced", walking, Edison, Gates, Patton, the Maginot Line, FOCUS (Follow One Course Until Successful), "how do I respond to failure?", low-aptitude game, fifth-grade math, guts, patience and attitude toward failure. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 4 — never risk ruin; leverage turns ordinary risks into ruin. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Never Bet It All`,
  summary: `Five chances in six of winning sounds great, until you learn what's in the sixth. Some risks are worth taking. Ruin never is.`,
  minutes: 11,
  outcomes: [
    `Tell an ordinary risk from a risk of ruin`,
    `Explain how borrowing turns one into the other`,
    `Refuse any bet that could wipe you out`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `A risk vs a risk of ruin`,
      before: {
        label: `Ordinary risk`,
        text: `Maya's fund drops 30%. Painful. She keeps her job, her cash and her flat. In a few years it recovers. She's still in the game.`,
      },
      after: {
        label: `Risk of ruin`,
        text: `Victor's investments drop 50%, but he'd borrowed against everything. The lenders take it all. He's out of the game, and the recovery happens without him.`,
      },
      notes: [
        `The same drop. One was survivable, one was ruin. The difference was borrowing.`,
        `Borrowing turns ordinary risks into the kind that wipe you out.`,
        `A bet with five chances in six of winning is still a terrible bet if the sixth ends the game.`,
      ],
    },
    {
      kind: `reading`,
      title: `Ruin is permanent`,
      html:
        `<p>You can recover from almost any loss, except one that knocks you out completely. That's why ruin is different from risk. Risk you can take. Ruin you avoid, whatever the odds.</p>` +
        `<p>Victor's words: "I took bets where I'd win most of the time. I did win most of the time. Then I lost once, and once was enough."</p>`,
    },
  ],
  apply: {
    scenario: `Risk and ruin.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Maya and Victor both saw big drops. What made Victor's ruin?`,
        options: [
          { text: `He'd borrowed against everything` },
          { text: `His drop was in a different year`, why: `The timing wasn't the difference.` },
          { text: `He owned shares`, why: `So did Maya.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `Risk you can take. [[1]] you avoid, whatever the [[2]].`,
        blanks: [[`Ruin`, `ruin`], [`odds`]],
        distractors: [`Debt`, `news`],
      },
      {
        kind: `sortGroups`,
        prompt: `Ordinary risk or risk of ruin?`,
        groups: [`Ordinary risk`, `Risk of ruin`],
        items: [
          { text: `A fund falling 30% with cash kept aside`, group: 0 },
          { text: `Borrowing against your home to buy shares`, group: 1 },
          { text: `A side project that might not work`, group: 0 },
          { text: `Putting all savings into one friend's business, plus a loan`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `A bet wins five times in six. The sixth time you lose everything. Should you take it?`,
        options: [
          { text: `Yes, the odds are great`, why: `The sixth outcome is permanent.` },
          { text: `Yes, but only once`, why: `Once is all it takes.` },
          { text: `No: the downside is ruin, so the odds don't matter` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did Maya's fund drop in the example, in percent? (a number)`,
        answers: [`30`, `30%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's new idea. Which line risks ruin?`,
        lines: [`I'll invest $200 a month.`, `I'll take a loan against my car to buy a hot coin.`, `I'll keep three months of cash.`],
        bug: 1,
        fix: `I'll only invest money that's mine and that I won't need.`,
        explanation: `If the coin crashes, he loses the money and still owes the loan, on the car he needs.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the story to the lesson.`,
        pairs: [
          [`Maya's 30% drop`, `Survivable risk`],
          [`Victor's borrowed drop`, `Ruin`],
          [`Five in six odds`, `Still a bad bet if the sixth is ruin`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did Victor say about his bets?`,
        options: [
          { text: `"I lost most of the time."`, why: `He won most of the time.` },
          { text: `"I won most of the time. Then I lost once, and once was enough."` },
          { text: `"I never took risks."`, why: `He took huge ones.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the rule.`,
        tiles: [`Never`, `risk`, `ruin`],
        distractors: [`money`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `No borrowing to invest`, group: 0 },
          { text: `Winning bets with everything on the line`, group: 1 },
          { text: `Taking risks she could survive`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: check whether any of your money is borrowed against something you need (home, car, savings). If so, write one step to reduce that risk.`,
    starters: [`Borrowed against something I need? ...`, `One step to reduce it:...`],
  },
  deepen: {
    title: `Survivable bets only`,
    summary: `Professional risk-takers often follow one rule above all: never take a bet you can't survive losing, however good the odds. They don't avoid risk. They size it. A loss that hurts is part of the game; a loss that ends it is not.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 13 (leverage pushes routine risk into ruin; ruin is permanent; Russian roulette framing paraphrased as a 5-in-6 bet). Teyro characters.`,
};

export default lesson;

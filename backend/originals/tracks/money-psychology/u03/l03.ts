import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 3 — good returns for a long time beat great returns for a short time. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Good for a Long Time`,
  summary: `Victor's fund once made 40% in a year. Nora never made more than an ordinary return. Guess who ended up with more.`,
  minutes: 11,
  outcomes: [
    `Explain why lasting returns beat the highest returns`,
    `Spot the trade-off between big returns and staying power`,
    `Pick the plan you can keep for decades`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Spectacular vs steady`,
      before: {
        label: `Victor's way`,
        text: `Huge years: +40%, +35%, +28%. Borrowed to boost them. Then one terrible year took him to zero, and he had to start again at 51 with nothing.`,
      },
      after: {
        label: `Nora's way`,
        text: `Never more than an ordinary year. Some years down 20% or more. But never knocked out, so 65 years in a row of compounding.`,
      },
      notes: [
        `Good investing isn't about getting the highest returns. It's about getting pretty good returns that you can stick with for the longest time.`,
        `Big returns often come with big risks that end the game early.`,
      ],
    },
    {
      kind: `reading`,
      title: `The question to ask`,
      html:
        `<p>Most people ask: "How can I get the highest return?" The better question is: <strong>"What's the best return I can keep getting for 40 years?"</strong></p>` +
        `<p>Victor tells Maya: "I knew managers who made 60% a year for a while. Most of them aren't rich now. A few big years mean nothing if the next one wipes you out."</p>`,
    },
  ],
  apply: {
    scenario: `Spectacular returns vs lasting returns.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What ended Victor's run of huge years?`,
        options: [
          { text: `He got bored`, why: `He loved it.` },
          { text: `One terrible year, made worse by borrowing` },
          { text: `He retired early`, why: `He went bankrupt.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `Good investing is getting pretty good returns that you can stick with for the [[1]] time.`,
        blanks: [[`longest`]],
        distractors: [`shortest`, `best`],
      },
      {
        kind: `sortGroups`,
        prompt: `Built to last, or built to burn?`,
        groups: [`Built to last`, `Built to burn`],
        items: [
          { text: `A broad fund held for 30 years`, group: 0 },
          { text: `Borrowing to double your bets`, group: 1 },
          { text: `Chasing whatever went up most last month`, group: 1 },
          { text: `Investing a steady amount every month`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the better question to ask about any investment plan?`,
        options: [
          { text: `"How fast can I double my money?"`, why: `Fast usually means fragile.` },
          { text: `"What did it make last year?"`, why: `Last year says little about the next 40.` },
          { text: `"What's the best return I can keep getting for 40 years?"` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `At what age did Victor have to start again with nothing? (a number)`,
        answers: [`51`, `fifty-one`],
        placeholder: `Age`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's investing plan. Which line trades staying power for a big return?`,
        lines: [`I'll invest monthly for decades.`, `I'll keep three months of cash.`, `I'll use borrowed money to aim for 50% a year.`],
        bug: 2,
        fix: `I'll aim for steady returns I can keep for decades.`,
        explanation: `Borrowed money aiming for 50% can end the game in one bad year.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each investor to their result.`,
        pairs: [
          [`Huge returns, then wiped out`, `Starts again from zero`],
          [`Ordinary returns, never wiped out`, `Decades of compounding`],
          [`60% a year for a while`, `Usually not rich now`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why can a "worse" return end up making more money?`,
        options: [
          { text: `Because it can be kept up for far longer` },
          { text: `Because worse returns pay less tax`, why: `Not the reason.` },
          { text: `It can't`, why: `Nora vs Victor says it can.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Victor's warning.`,
        tiles: [`A`, `few`, `big`, `years`, `mean`, `nothing`],
        distractors: [`everything`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Happy with an ordinary year`, group: 0 },
          { text: `Borrowing to boost returns`, group: 1 },
          { text: `Thinking in decades`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: look at how you invest (or plan to). Write whether it's built to last 40 years. If not, write one change that would make it last.`,
    starters: [`My plan is built to last because...`, `One change to make it last:...`],
  },
  deepen: {
    title: `The best record that wasn't the richest`,
    summary: `One of the most successful investment funds in history made around 66% a year for three decades, far better than the most famous long-term investor ever managed. Yet its founder ended up with much less personal wealth, because he started investing seriously in his fifties. Returns matter. Time matters more.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 4 ("good investing is not about earning the highest returns... it's about earning pretty good returns that you can stick with and which can be repeated for the longest period of time"; a quant fund's extraordinary returns vs a later start). Paraphrased.`,
};

export default lesson;

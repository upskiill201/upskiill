import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 10 (Unit Challenge) — Maya's first month with the notebook. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: Whose Fault Was It?`,
  summary: `Maya's first month with Nora's $20,000. A crash headline, Theo's tip, Dad's fear and Sam's new coin. Every idea from Chapter 1, tested at once.`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 1 in one month of choices`,
    `Separate behaviour, experience, luck and risk in real situations`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's month with Nora's gift`,
      owner: `Maya, age 28`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4400 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1700 },
        { section: `assets`, label: `Nora's gift (cash)`, amount: 20000 },
      ],
      moves: [
        {
          prompt: `Theo texts: "Put the 20k in this coin. My colleague made 10x." What do you do?`,
          options: [
            { text: `Put it all in`, changes: [{ section: `assets`, label: `Nora's gift (cash)`, amount: -20000 }, { section: `assets`, label: `Tipped coin`, amount: 20000 }], note: `One tip, one coin, all of it. If it goes to zero, Nora's gift is gone.` },
            { text: `Keep the cash and think`, changes: [], note: `A tip that worked once is an outlier, not a pattern. You can always decide later.`, best: true },
          ],
        },
        {
          prompt: `You decide to keep $8,000 as cash for emergencies and invest $12,000 for the long run. Where?`,
          options: [
            { text: `A broad index fund you won't touch for 10+ years`, changes: [{ section: `assets`, label: `Nora's gift (cash)`, amount: -12000 }, { section: `assets`, label: `Index fund`, amount: 12000 }], note: `Spread wide, held long, emergency cash kept. A decision that survives bad luck.`, best: true },
            { text: `Sam's favourite new coin`, changes: [{ section: `assets`, label: `Nora's gift (cash)`, amount: -12000 }, { section: `assets`, label: `New coin`, amount: 12000 }], note: `Sam's lived a boom; you're borrowing his story, and his risk.` },
          ],
        },
        {
          prompt: `Two weeks later, the market dips 8%. Your fund is down about $960. Dad calls: "Get out before it's gone!"`,
          options: [
            { text: `Sell to stop the pain`, changes: [{ section: `assets`, label: `Index fund`, amount: -12000 }, { section: `assets`, label: `Nora's gift (cash)`, amount: 11040 }], note: `You locked in the loss. Dad's fear comes from 2009. It's real, but it's his story, not your plan.` },
            { text: `Hold: you planned for 10+ years`, changes: [{ section: `assets`, label: `Index fund`, amount: -960 }], note: `A dip is a result, not proof of a bad decision. Your cash is untouched.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Behaviour beats intelligence. Everyone's story makes sense to them. Luck and risk are twins. Judge the decision, not just the result.`,
    },
  ],
  apply: {
    scenario: `Unit Challenge: Maya's first month with the notebook.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Theo's colleague made 10 times his money on a coin. What is that, mostly?`,
        options: [
          { text: `An outlier: lots of luck, hard to repeat` },
          { text: `Proof the coin is a good investment`, why: `One result proves little.` },
          { text: `A broad pattern worth copying`, why: `It's one person, one time.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Sort what happened in Maya's month.`,
        groups: [`Her decision`, `Luck or risk`],
        items: [
          { text: `Keeping $8,000 of cash`, group: 0 },
          { text: `The market dipping 8%`, group: 1 },
          { text: `Choosing a broad index fund`, group: 0 },
          { text: `Nora leaving her $20,000`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does Dad shout "get out" during the dip?`,
        options: [
          { text: `He's lived through a crash that cost him his house` },
          { text: `He knows the market will crash further`, why: `Nobody knows that.` },
          { text: `He wants Maya to fail`, why: `He's scared for her.` },
        ],
        answer: 0,
        explanation: `Nobody's crazy. His fear is a lived lesson, not a forecast.`,
      },
      {
        kind: `fillBlank`,
        prompt: `How to talk to Dad kindly.`,
        template: `I see why you're [[1]], Dad. But my plan is for ten [[2]], not ten days.`,
        blanks: [[`scared`, `worried`, `afraid`], [`years`]],
        distractors: [`happy`, `weeks`],
      },
      {
        kind: `findBug`,
        prompt: `Maya's journal after the dip. Which line breaks the chapter's lessons?`,
        lines: [`I knew dips were possible when I invested.`, `I kept my emergency cash, so I'm safe.`, `I'm down $960, so it was a stupid decision.`],
        bug: 2,
        fix: `I'm down $960, but the decision was sound.`,
        explanation: `A bad result isn't the same as a bad decision.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `Maya keeps $8,000 in cash from $20,000. How much does she invest, in dollars?`,
        answers: [`12000`, `12,000`, `$12,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each voice to the idea behind it.`,
        pairs: [
          [`"Put it all in this coin!"`, `Copying an outlier`],
          [`"Get out before it's gone!"`, `A lived experience of a crash`],
          [`"Would I make this decision again?"`, `Judging the decision, not the result`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Sam's coin rises 40% in the month. Was Maya wrong not to buy it?`,
        options: [
          { text: `Yes, she missed out`, why: `Judging by one month's result again.` },
          { text: `No. Her decision fitted her plan; his result says little about the risk` },
          { text: `Yes, Sam is smarter`, why: `This isn't about who's smarter.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's first line again.`,
        tiles: [`That`, `was`, `never`, `the`, `point.`],
        distractors: [`always`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Holding through a dip you planned for`, group: 0 },
          { text: `Betting a gift on a tip`, group: 1 },
          { text: `Keeping cash for emergencies`, group: 0 },
          { text: `Assuming a win means you're a genius`, group: 1 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's month.`,
        lines: [`Nora's gift arrives`, `Theo's coin tip`, `Maya splits cash and index fund`, `The market dips`, `Maya holds`],
      },
      {
        kind: `mcq`,
        prompt: `Which sentence best sums up Chapter 1?`,
        options: [
          { text: `Smart people win with money`, why: `Victor was smart.` },
          { text: `It's all luck, so nothing matters`, why: `Behaviour matters a lot.` },
          { text: `Behave well, judge kindly, and respect luck and risk` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own one-line money story (where your beliefs come from) and one decision rule you'll use from now on.`,
    starters: [`My money story in one line:...`, `My new decision rule:...`],
  },
  deepen: {
    title: `Next: Victor's mansion`,
    summary: `Victor had more money than he could ever spend. So why did he borrow millions more and lose it all? Chapter 2 opens the hardest question in the notebook: when is enough, enough?`,
  },
  notes: `Unit Challenge for Chapter 1 (whole unit). Statement card uses Maya's month.`,
};

export default lesson;

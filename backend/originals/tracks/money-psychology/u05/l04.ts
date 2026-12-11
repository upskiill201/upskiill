import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 4 — your saving rate matters more than your income or your returns. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Your Saving Rate Wins`,
  summary: `You can't control the market. You can only partly control your income. You can control how much of it you keep. That's the lever that builds wealth.`,
  minutes: 12,
  outcomes: [
    `Explain why your saving rate beats your income or returns`,
    `Work out your own saving rate`,
    `Raise it by cutting ego spending, not joy`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya raises her saving rate`,
      owner: `Maya, age 28`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4400 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Groceries and bills`, amount: 900 },
        { section: `expenses`, label: `Eating out`, amount: 450 },
        { section: `expenses`, label: `Clothes and shopping`, amount: 350 },
        { section: `expenses`, label: `Subscriptions`, amount: 120 },
        { section: `expenses`, label: `Transport`, amount: 280 },
        { section: `expenses`, label: `Saving`, amount: 600 },
      ],
      moves: [
        {
          prompt: `Look at the shopping line. How much of it is for her, and how much for show?`,
          options: [
            { text: `Cut the show part: $350 → $150`, changes: [{ section: `expenses`, label: `Clothes and shopping`, amount: -200 }, { section: `expenses`, label: `Saving`, amount: 200 }], note: `Quiet money kept, show money cut. Saving up to $800.`, best: true },
            { text: `Leave it; I deserve it`, changes: [], note: `Fine, but this line is mostly for an audience.` },
          ],
        },
        {
          prompt: `Subscriptions: five streaming services. She watches two.`,
          options: [
            { text: `Cancel three`, changes: [{ section: `expenses`, label: `Subscriptions`, amount: -70 }, { section: `expenses`, label: `Saving`, amount: 70 }], note: `Nothing lost, $70 kept.`, best: true },
            { text: `Keep all five`, changes: [], note: `$70 a month for nothing she uses.` },
          ],
        },
        {
          prompt: `Eating out: she loves Friday dinners with friends ($200). The rest is tired takeaways ($250).`,
          options: [
            { text: `Keep Fridays, batch-cook for weeknights`, changes: [{ section: `expenses`, label: `Eating out`, amount: -200 }, { section: `expenses`, label: `Saving`, amount: 200 }], note: `Joy kept, waste cut. Her saving rate is now about 24%.`, best: true },
            { text: `Cut everything, including Fridays`, changes: [{ section: `expenses`, label: `Eating out`, amount: -450 }, { section: `expenses`, label: `Saving`, amount: 450 }], note: `More saved, but she'll probably give up. Cut ego and waste, not joy.` },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `The lever you control`,
      html:
        `<p>Building wealth has little to do with your income or your investment returns, and a lot to do with your <strong>saving rate</strong>: the share of what you earn that you keep.</p>` +
        `<p>Returns are up to the market. Income is partly up to your boss. But how much you keep is mostly up to you. Think of energy: the world got far more from using energy efficiently than from finding new oil. Using what you earn more efficiently works the same way.</p>` +
        `<p>Maya went from saving 14% to about 24% without losing anything she loved. On the same salary, she's now building wealth almost twice as fast.</p>`,
    },
  ],
  apply: {
    scenario: `Maya's saving rate.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Which money lever do you control the most?`,
        options: [
          { text: `Investment returns`, why: `Those are up to the market.` },
          { text: `Your salary`, why: `Partly up to your employer.` },
          { text: `How much of your pay you keep` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Maya saves $600 of $4,400. What's her saving rate, to the nearest whole percent? (a number)`,
        answers: [`14`, `14%`],
        placeholder: `Percent`,
      },
      {
        kind: `sortGroups`,
        prompt: `Cut it, or keep it?`,
        groups: [`Cut (waste or show)`, `Keep (joy)`],
        items: [
          { text: `Three unused streaming services`, group: 0 },
          { text: `Friday dinner with friends`, group: 1 },
          { text: `Clothes bought to impress`, group: 0 },
          { text: `A climbing gym she goes to weekly`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `Building wealth has little to do with income or returns and a lot to do with your [[1]] rate.`,
        blanks: [[`saving`, `savings`]],
        distractors: [`interest`, `tax`],
      },
      {
        kind: `mcq`,
        prompt: `Why didn't Maya cut her Friday dinners?`,
        options: [
          { text: `They're genuine joy, and cutting joy makes people give up` },
          { text: `They're free`, why: `They cost $200.` },
          { text: `Her friends would be angry`, why: `It's about her joy.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan to save more. Which line will probably make him quit?`,
        lines: [`Cancel the gym I never go to.`, `Stop all fun, forever, starting today.`, `Cook on weeknights.`],
        bug: 1,
        fix: `Cut waste and show, keep what I love.`,
        explanation: `Cutting all joy rarely lasts. Cut waste and ego first.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the analogy.`,
        pairs: [
          [`Finding new oil`, `Earning more`],
          [`Using energy efficiently`, `Saving more of what you earn`],
          [`Oil prices`, `Market returns you can't control`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Maya's saving rose from about 14% to about 24%. What changed in her salary?`,
        options: [
          { text: `It rose 50%`, why: `Same salary.` },
          { text: `Nothing` },
          { text: `It fell`, why: `Same salary.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the cutting rule.`,
        tiles: [`Cut`, `waste`, `and`, `show,`, `not`, `joy`],
        distractors: [`everything`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's cuts, smallest saving first.`,
        lines: [`Subscriptions: $70`, `Shopping: $200`, `Weeknight takeaways: $200`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: work out your saving rate (what you keep ÷ what you take home). Then find one cut of waste or show, not joy, and move it to saving.`,
    starters: [`My saving rate:...%`, `One cut:... ($...)`],
  },
  deepen: {
    title: `Same pay, different lives`,
    summary: `Two people earning the same salary can end up decades apart in wealth purely because of how much they keep. Someone saving 25% of their pay builds up a year of living costs in about three years; someone saving 5% takes nearly twenty. The salary was never the difference.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 10 (savings rate matters more than income or returns; energy efficiency analogy; you control spending more than returns). Maya's budget is Teyro's.`,
};

export default lesson;

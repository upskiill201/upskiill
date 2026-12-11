import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 8 — what you do during the rare panic matters most. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `What You Do in a Panic`,
  summary: `Two coworkers saved the same amount for 30 years. One kept going in every crash. One stopped. The few panic months decided almost everything.`,
  minutes: 12,
  outcomes: [
    `Explain why a few rare moments decide most of your results`,
    `Plan now for what you'll do when everyone panics`,
    `Do the ordinary thing when everyone else goes crazy`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Ruth and Gary`,
      before: {
        label: `Gary`,
        text: `Nora's coworker Gary invested $100 a month for 30 years, just like Nora. But in every crash he stopped and sold some "until things settle". Things settled after prices had recovered. He bought back higher.`,
      },
      after: {
        label: `Ruth`,
        text: `Ruth, who worked in the school kitchen, did the same $100 a month and simply never stopped, even in the scariest months. She ended up with roughly double Gary's money.`,
      },
      notes: [
        `They behaved the same in about 95% of months. The difference came from the few panic months.`,
        `Ruth's results came from doing the ordinary thing when everyone around her was going crazy.`,
      ],
    },
    {
      kind: `reading`,
      title: `The average thing, at the right time`,
      html:
        `<p>Most months of investing don't matter much. A handful do: the crashes and panics, when everyone is scared and the headlines say it's different this time.</p>` +
        `<p>There's an old saying about military leaders: the genius is the one who can do the average thing when everyone around them is going crazy. In money, the average thing is usually boring: keep investing, don't sell, stick to the plan.</p>` +
        `<p>Nora's note: "In a panic I do exactly what I did last month. That's the whole trick."</p>`,
    },
  ],
  apply: {
    scenario: `Ruth, Gary and the panic months.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Ruth and Gary behaved the same most of the time. What made the difference?`,
        options: [
          { text: `Ruth invested more each month`, why: `Same $100.` },
          { text: `What each did during the few panic months` },
          { text: `Ruth picked better shares`, why: `Same kind of investing.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The saying.`,
        template: `The genius is the one who can do the [[1]] thing when everyone around them is going [[2]].`,
        blanks: [[`average`, `ordinary`], [`crazy`]],
        distractors: [`brilliant`, `home`],
      },
      {
        kind: `sortGroups`,
        prompt: `Ruth move or Gary move?`,
        groups: [`Ruth move`, `Gary move`],
        items: [
          { text: `Keep investing in a crash`, group: 0 },
          { text: `Sell "until things settle"`, group: 1 },
          { text: `Buy back after prices recover`, group: 1 },
          { text: `Do exactly what you did last month`, group: 0 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did Ruth invest each month, in dollars?`,
        answers: [`100`, `$100`],
        placeholder: `Dollars`,
      },
      {
        kind: `mcq`,
        prompt: `What's the "average thing" during a crash, for a long-term investor?`,
        options: [
          { text: `Sell everything`, why: `That's the panic move.` },
          { text: `Try to guess the bottom`, why: `Nobody can do that reliably.` },
          { text: `Keep investing and stick to the plan` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order what happened to Gary in each crash.`,
        lines: [`Prices fall`, `Gary sells "until things settle"`, `Prices recover`, `Gary buys back higher`],
      },
      {
        kind: `findBug`,
        prompt: `Sam's crash plan. Which line is the costly one?`,
        lines: [`I'll keep my monthly investment going.`, `I'll pause until the news is good again.`, `I won't look at my account every day.`],
        bug: 1,
        fix: `I'll keep going whatever the news says.`,
        explanation: `By the time the news is good, prices have usually recovered.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the month to how much it matters.`,
        pairs: [
          [`A normal month`, `Barely matters`],
          [`A panic month`, `Can decide your results`],
          [`Your plan, written calmly`, `What guides you in the panic`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What was Nora's whole trick in a panic?`,
        options: [
          { text: `Do exactly what she did last month` },
          { text: `Sell and wait`, why: `The opposite.` },
          { text: `Double her bets with a loan`, why: `She never borrowed to invest.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's panic rule.`,
        tiles: [`Do`, `what`, `you`, `did`, `last`, `month`],
        distractors: [`sell`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write a one-line "panic plan" now, while you're calm. What will you do the next time the market drops 30%?`,
    starters: [`When the market drops 30%, I will...`],
  },
  deepen: {
    title: `Half your results in a few moments`,
    summary: `Over a 40-year investing life, there might be a few dozen genuinely scary months. Studies of ordinary savers show that what people did in those months, keep going or bail out, explains a huge part of the gap between them. Most of investing is boring. The rest is a test of nerve you can prepare for in advance.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 6 (a steady investor whose results came from what she did during the few recessions; Napoleon's definition of military genius, paraphrased). Ruth and Gary are Teyro characters.`,
};

export default lesson;

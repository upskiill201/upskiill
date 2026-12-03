import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 5 (Checkpoint) — words and numbers: illiteracy in either is the root of money struggle; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Read the Rule`,
  summary: `Rich dad said if people struggle with money, there's something they don't understand, in words or in numbers. Check yourself on both before you meet the three money patterns of the poor, the middle class and the rich.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Explain why both words and numbers matter for money`,
    `Apply Rule #1 to new examples`,
    `Read the arrows on the two pages`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Words and numbers`,
      html:
        `<p>"Illiteracy, both in words and numbers, is the foundation of financial struggle," Robert writes. If someone is struggling with money, there's something they don't understand, either in words or in numbers.</p>` +
        `<p>The rich are rich because they're more literate in different areas than people who struggle. To get rich and stay rich, you need both: the words (asset, liability, cash flow) and the numbers (what's actually flowing where).</p>` +
        `<p>"If you want to be rich, simply spend your life buying assets. If you want to be poor or middle class, spend your life buying liabilities."</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `If you struggle with money, there's something you don't understand yet, in words or in numbers. That's good news: both can be learned.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 2 so far.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Rule #1.`,
        template: `Know the difference between an asset and a [[1]], and buy [[2]].`,
        blanks: [[`liability`], [`assets`]],
        distractors: [`house`, `shares`],
      },
      {
        kind: `sortGroups`,
        prompt: `Asset or liability?`,
        groups: [`Asset`, `Liability`],
        items: [
          { text: `A vending machine that earns more than it costs`, group: 0 },
          { text: `A furniture loan`, group: 1 },
          { text: `A patent that pays royalties`, group: 0 },
          { text: `A gym membership you pay every month`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happened to most of the men at the 1923 meeting?`,
        options: [
          { text: `They became even richer`, why: `Almost none did.` },
          { text: `They ended broke, ruined or worse` },
          { text: `They retired quietly`, why: `Several ended in disaster.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the line.`,
        tiles: [`It's`, `not`, `how`, `much`, `you`, `make.`, `It's`, `how`, `much`, `you`, `keep.`],
      },
      {
        kind: `mcq`,
        prompt: `Which page shows assets and liabilities?`,
        options: [
          { text: `The balance sheet` },
          { text: `The income statement`, why: `That's income and expenses.` },
          { text: `A bank statement`, why: `Rich dad's drawing has two pages: this is the lower one.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `KISS stands for Keep It Super ______. (one word)`,
        answers: [`simple`],
        placeholder: `One word`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the story to the lesson.`,
        pairs: [
          [`The six-inch slab`, `No money foundation`],
          [`Lottery winners`, `Making isn't keeping`],
          [`Rich dad's drawings`, `Teach it simply, in pictures`],
          [`The dictionary`, `Words confuse; numbers decide`],
        ],
      },
      {
        kind: `findBug`,
        prompt: `Ella's notes on Rule #1. Which line is wrong?`,
        lines: [`An asset puts money in my pocket.`, `A thing is an asset if it's worth a lot.`, `A liability takes money out of my pocket.`],
        bug: 1,
        fix: `A thing is an asset if it puts money in my pocket.`,
        explanation: `Value on paper isn't the test. The arrow is.`,
      },
      {
        kind: `sortGroups`,
        prompt: `Arrow into income, or into expenses?`,
        groups: [`Income`, `Expenses`],
        items: [
          { text: `Royalties from a book`, group: 0 },
          { text: `Car payment`, group: 1 },
          { text: `Rent from a tenant`, group: 0 },
          { text: `Credit card interest`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad teach with drawings?`,
        options: [
          { text: `He couldn't do the maths`, why: `He ran a large business.` },
          { text: `Accountants told him to`, why: `It was his own method.` },
          { text: `To make a confusing subject simple for kids` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Rich dad's teaching, in order.`,
        lines: [`Pictures`, `Words`, `The movement of money`, `Numbers`],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A flat earns $1,000 rent and costs $1,000 a month. One day the tenant leaves. What is it now?`,
        options: [
          { text: `Still an asset: it's property`, why: `Follow the money: now it only costs.` },
          { text: `A liability, until a tenant pays again` },
          { text: `Worth more`, why: `The question is the arrow, not the price.` },
        ],
        answer: 1,
        explanation: `Rich dad's rule doesn't care what a thing is called. It cares which way the money moves this month.`,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: write one money word you used to use wrongly (asset, investment, savings...) and what it means to you now.`,
    starters: [`I used to think ... meant...`, `Now I know it means...`],
  },
  deepen: {
    title: `Why simple is hard`,
    summary: `Rich dad took only a few minutes to explain assets and liabilities to two boys. Robert says he struggles to explain it to adults, because adults have to unlearn what professionals taught them and "become children again". If the idea feels too simple, that's the sign you're close.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: "illiteracy, both in words and numbers, is the foundation of financial struggle", "the rich are more literate in different areas", "simply spend your life buying assets", adults needing to unlearn, plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

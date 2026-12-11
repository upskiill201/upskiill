import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 2 — every good thing has a price; most aren't on a label. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Every Good Thing Has a Price`,
  summary: `Theo wants the big commission, the fit body and the good friendships. Each has a price that isn't written anywhere. Spotting it is half the battle.`,
  minutes: 11,
  outcomes: [
    `Find the hidden price of things you want`,
    `See why unlabelled prices feel unfair`,
    `Decide which prices are worth paying`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The prices without labels`,
      html:
        `<p>A car has a price on the window. A good career doesn't. Its price is long hours, rejection and risk. A fit body costs early mornings and sore legs. Friendship costs time and showing up when it's inconvenient.</p>` +
        `<p>Because these prices aren't written down, they feel unfair when we pay them. Theo, after a week of 190 rejections: "Why is this so hard?" Maya: "Because the commission is worth having. That's the price of it."</p>` +
        `<p>Investing is the same. The long-term return is on offer to everyone. The price is sitting through drops without running. People who don't see that price feel cheated by it. People who see it can decide to pay it.</p>`,
    },
    {
      kind: `check`,
      question: `Why do unlabelled prices feel unfair?`,
      options: [`They're more expensive`, `Nobody told us we'd have to pay them`, `They're illegal`],
      answer: 1,
      explanation: `When you know the price in advance, paying it feels like a choice, not a punishment.`,
    },
  ],
  apply: {
    scenario: `Hidden prices.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each good thing to its hidden price.`,
        pairs: [
          [`A good career`, `Rejection and long hours`],
          [`A fit body`, `Early mornings`],
          [`Long-term investing returns`, `Sitting through drops`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did Maya tell Theo after his week of rejections?`,
        options: [
          { text: `"Quit, it's not worth it."`, why: `She told him it's the price.` },
          { text: `"You must be doing it wrong."`, why: `Rejection is normal in sales.` },
          { text: `"The commission is worth having. That's the price of it."` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The idea.`,
        template: `Every good thing has a [[1]], even if it isn't on a [[2]].`,
        blanks: [[`price`], [`label`]],
        distractors: [`reward`, `website`],
      },
      {
        kind: `sortGroups`,
        prompt: `Labelled price or hidden price?`,
        groups: [`Labelled`, `Hidden`],
        items: [
          { text: `A $30,000 car`, group: 0 },
          { text: `Fear during a market drop`, group: 1 },
          { text: `A $12 movie ticket`, group: 0 },
          { text: `Time spent keeping friendships`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `How many rejections did Theo get that week?`,
        options: [
          { text: `190` },
          { text: `19`, why: `More.` },
          { text: `2`, why: `That's the number of big clients he landed.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Sam wants an investment. Which wish has no price?`,
        lines: [`I want long-term growth.`, `I'll accept some drops.`, `I want high returns and zero drops ever.`],
        bug: 2,
        fix: `I want good long-term returns and I'll pay the price in drops.`,
        explanation: `High returns with no drops is exactly what scams promise.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `One word: what's the hidden price of long-term investing returns? (sitting through ...)`,
        answers: [`drops`, `volatility`, `fear`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `What changes when you know the price in advance?`,
        options: [
          { text: `It gets cheaper`, why: `The price stays the same.` },
          { text: `Paying it feels like a choice, not a punishment` },
          { text: `You never have to pay it`, why: `You still pay it.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question to ask.`,
        tiles: [`What's`, `the`, `real`, `price?`],
        distractors: [`free`],
      },
      {
        kind: `sortGroups`,
        prompt: `Worth paying for Maya, or not?`,
        groups: [`Worth it`, `Not worth it`],
        items: [
          { text: `Fear in drops, for decades of growth`, group: 0 },
          { text: `A big loan, for a car to impress strangers`, group: 1 },
          { text: `Time with Dad, for a good relationship`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick one thing you want (a promotion, savings, a skill). Write its hidden price honestly. Are you willing to pay it?`,
    starters: [`I want...`, `Its hidden price is...`, `Willing? ...`],
  },
  deepen: {
    title: `When the price is missing, look harder`,
    summary: `When someone offers you something good with no visible price, the price is usually hidden somewhere worse: high fees, lock-ins, risk you can't see, or a story that's too good to check. Part of being good with money is always asking where the price is.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 15 (nothing's free; the price of most things is not on a sticker; people try to get returns without paying the price). Teyro characters.`,
};

export default lesson;

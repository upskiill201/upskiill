import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 6 — raise the money: tying up the $1.2 million apartment building without a penny in the bank. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Raise the Money`,
  summary: `"The bank won't lend me money." "I don't have the money to buy it." Robert says that's the wall that stops most people. He once tied up a $1.2 million apartment building with no money in the bank, and walked away three days later with $50,000.`,
  minutes: 13,
  outcomes: [
    `Explain skill two: raising money without the bank`,
    `Walk through the $1.2 million deal`,
    `Say why the skill matters more than any one property`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Three days, $50,000`,
      steps: [
        { title: `1. Spot the value`, body: `An apartment building is for sale at $1.2 million. Robert knows it's worth $2 million.` },
        { title: `2. Tie it up`, body: `He signs a written contract between seller and buyer: "tying it up". He has no money in the bank for it.` },
        { title: `3. Raise the deposit`, body: `He raises a $100,000 deposit from an investor. That buys him 90 days to raise the rest.` },
        { title: `4. Hand it on`, body: `He never raises the rest. The person who put up the $100,000 pays Robert $50,000 for finding the deal, takes over his position, and Robert walks away.` },
        { title: `5. The lesson`, body: `Total working time: three days. "Again, it's what you know more than what you buy." His money wasn't in it. His knowledge was.` },
      ],
    },
    {
      kind: `reading`,
      title: `The skill that stops most people`,
      html:
        `<p>"The average person only goes to the bank," Robert writes. A type-2 investor needs to know how to raise capital, and there are many ways that don't need a bank.</p>` +
        `<p>To get started, he learned how to buy houses without a bank. <strong>"It was the learned skill of raising money, more than the houses themselves, that was priceless."</strong></p>` +
        `<p>Most people let a lack of money stop them from making a deal. "If you can avoid that obstacle, you will be millions ahead of those who don't learn those skills." He says he's bought houses, stocks and apartment buildings without a penny in the bank.</p>`,
    },
  ],
  apply: {
    scenario: `Raising money.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The $1.2 million deal, in order.`,
        lines: [`Spot a building worth more than its price`, `Tie it up with a contract`, `Raise a $100,000 deposit`, `Get paid $50,000 to hand the deal on`],
      },
      {
        kind: `mcq`,
        prompt: `How much did Robert know the building was really worth?`,
        options: [
          { text: `$1.2 million`, why: `That was the price.` },
          { text: `$2 million` },
          { text: `$500,000`, why: `He knew it was worth more than the price.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many days did the $100,000 deposit buy Robert to raise the rest? (a number)`,
        answers: [`90`, `ninety`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on the skill.`,
        template: `It was the learned skill of raising [[1]], more than the houses themselves, that was [[2]].`,
        blanks: [[`money`], [`priceless`]],
        distractors: [`houses`, `risky`],
      },
      {
        kind: `mcq`,
        prompt: `What does "tying it up" mean in the story?`,
        options: [
          { text: `A written contract between seller and buyer that secures the deal` },
          { text: `Paying the full price in cash`, why: `He had no money in the bank.` },
          { text: `Asking the seller to wait`, why: `It was a written contract.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Wall, or way around it?`,
        groups: [`Wall`, `Way around`],
        items: [
          { text: `"The bank won't lend me money."`, group: 0 },
          { text: `"Could an investor put up the deposit?"`, group: 1 },
          { text: `"I don't have the money to buy it."`, group: 0 },
          { text: `"Could I be paid for finding the deal?"`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's lesson.`,
        tiles: [`It's`, `what`, `you`, `know`, `more`, `than`, `what`, `you`, `buy.`],
        distractors: [`own.`],
      },
      {
        kind: `findBug`,
        prompt: `Nadia found a great deal but has no cash. Which thought is the wall?`,
        lines: [`Who else might want to fund this with me?`, `No money, no deal. Forget it.`, `Could the seller finance part of it?`],
        bug: 1,
        fix: `No money yet, so how could this be funded?`,
        explanation: `"Most people let their lack of money stop them from making a deal."`,
      },
      {
        kind: `mcq`,
        prompt: `How long did the $1.2 million deal take Robert?`,
        options: [
          { text: `Three months`, why: `Three days.` },
          { text: `A year`, why: `Three days.` },
          { text: `Three days` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each number to the deal.`,
        pairs: [
          [`$1.2 million`, `The asking price`],
          [`$100,000`, `The deposit raised`],
          [`$50,000`, `Robert's finder's payment`],
          [`Three days`, `Total working time`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list five ways someone could fund a deal without a bank loan (think about who has money, and who needs what you've found). Circle the one you could try first.`,
    starters: [`1...`, `2...`, `3...`, `4...`, `5...`, `The one I'd try first:...`],
  },
  deepen: {
    title: `It still takes knowing`,
    summary: `Robert's deal only worked because he knew the building was worth $2 million. Without that, tying it up would have been a gamble. Skill one (seeing what others miss) and skill two (raising money) lean on each other. Skill three, organising smart people, is next.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: skill two, raise money ("the average person only goes to the bank", learning to buy houses without a bank, "it was the learned skill of raising money, more than the houses themselves, that was priceless", "the bank won't lend me money", "I don't have the money to buy it", millions ahead), the $1.2 million apartment house tied up with a written contract, $100,000 deposit buying 90 days, knowing it was worth $2 million, never raising the money, $50,000 for finding the deal, three days, "it's what you know more than what you buy". Retold in our own words.`,
};

export default lesson;

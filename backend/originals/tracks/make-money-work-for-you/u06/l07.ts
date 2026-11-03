import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 7 — money is an agreement: "What is money if it isn't real?" "What we agree it is." */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Money Is an Agreement`,
  summary: `Rich dad kept telling the boys that money isn't real. They'd ask what it was, then. His answer was four words long. Understand it, Robert says, and you'll grow richer faster.`,
  minutes: 12,
  outcomes: [
    `Explain what rich dad meant by "money is not real"`,
    `Say why your mind is your most powerful asset`,
    `Show how money can be made through agreements`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `"What we agree it is"`,
      html:
        `<p>Rich dad reminded the boys how close they'd come to the secret of money with their lead nickels. "The poor and middle class work for money," he'd say. "The rich make money. <strong>The more real you think money is, the harder you will work for it.</strong> If you can grasp the idea that money is not real, you will grow richer faster."</p>` +
        `<p>"What is money if it's not real?" the boys asked. <strong>"What we agree it is,"</strong> was all he'd say.</p>` +
        `<p>"The single most powerful asset we all have is our mind," Robert writes. "If it is trained well, it can create enormous wealth seemingly instantaneously. An untrained mind can also create extreme poverty that can crush a family for generations."</p>` +
        `<p>Traders see it every day, he says: millions made from nothing but agreements. A hand signal in a trading pit. A blip on a screen. A call to a broker to buy, and a moment later to sell. <strong>Money didn't change hands. Agreements did.</strong></p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Your mind is your most powerful asset. Money is what people agree it is.`,
    },
  ],
  apply: {
    scenario: `Money as an agreement.`,
    items: [
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's answer.`,
        tiles: [`What`, `we`, `agree`, `it`, `is.`],
        distractors: [`earn`],
      },
      {
        kind: `mcq`,
        prompt: `What did rich dad say happens the more real you think money is?`,
        options: [
          { text: `The more you save`, why: `He said the harder you work for it.` },
          { text: `The harder you'll work for it` },
          { text: `The richer you'll be`, why: `The opposite.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on the mind.`,
        template: `The single most powerful [[1]] we all have is our [[2]].`,
        blanks: [[`asset`], [`mind`]],
        distractors: [`house`, `job`],
      },
      {
        kind: `mcq`,
        prompt: `In a trade done by phone or screen, what changes hands, according to Robert?`,
        options: [
          { text: `Agreements` },
          { text: `Gold`, why: `He said agreements.` },
          { text: `Cash in envelopes`, why: `No money changed hands.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Working for money, or making money with your mind?`,
        groups: [`Working for money`, `Making money with your mind`],
        items: [
          { text: `Hours for a wage`, group: 0 },
          { text: `Arranging a deal where both sides win`, group: 1 },
          { text: `Overtime`, group: 0 },
          { text: `A written agreement that pays you interest`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `What did the boys cast that rich dad said came close to the secret of money? (two words: "lead ______")`,
        answers: [`nickels`, `nickel`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `What can an untrained mind create, according to Robert?`,
        options: [
          { text: `Nothing at all`, why: `He said it can create poverty.` },
          { text: `Slow, steady wealth`, why: `He said extreme poverty.` },
          { text: `Extreme poverty that can crush a family for generations` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Which line misreads "money is not real"?`,
        lines: [`Money is an agreement people trust.`, `So money doesn't matter at all.`, `So a trained mind can create money through agreements.`],
        bug: 1,
        fix: `So learn how agreements create money.`,
        explanation: `Rich dad didn't say money doesn't matter. He said understand what it really is.`,
      },
      {
        kind: `orderLines`,
        prompt: `Rich dad's idea, step by step.`,
        lines: [`Money is an agreement`, `A trained mind can make agreements`, `Good agreements create money`, `So train your mind`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each idea to its meaning.`,
        pairs: [
          [`The rich make money`, `They create it through agreements`],
          [`The poor work for money`, `They trade hours for it`],
          [`Your mind is an asset`, `It can create wealth`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: think of one agreement you could make that would put money in your pocket without more hours (renting something you own, a referral deal, a partnership). Write it down.`,
    starters: [`An agreement I could make:...`, `Who it would be with:...`],
  },
  deepen: {
    title: `A house of cards`,
    summary: `As a boy, Robert heard rich dad worry about the dollar losing its link to gold. Money, he said, is held together by confidence and by billions of people believing it's real. "If that happens, boys, all hell will break loose." Next chapter, Robert shows how he invented $40,000 in five hours, using nothing but an agreement.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lessons 1 and 5: "money is not real", the lead nickels as close to the secret, "the poor and middle class work for money; the rich make money", "the more real you think money is, the harder you will work for it", "what we agree it is", "the single most powerful asset we all have is our mind", an untrained mind creating poverty for generations, millions made via agreements (hand signals, blips on a screen, a call to a broker), "money did not change hands, agreements did", the gold standard worry. Retold in our own words.`,
};

export default lesson;

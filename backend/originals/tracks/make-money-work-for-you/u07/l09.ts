import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 9 — make offers: six apartment buildings at half price, escape clauses, buy the pie, think big. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Make Offers`,
  summary: `A friend wanted to learn to buy apartment buildings. They looked at six in a day. Four were dogs. Robert told her to offer half price on all six. She and her agent nearly had heart attacks. Here's why he'd do it again.`,
  minutes: 13,
  outcomes: [
    `Explain why Robert makes lots of offers`,
    `Describe "buy the pie and cut it into pieces"`,
    `Think big, even when you're small`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Six buildings`,
      beats: [
        { speaker: `narrator`, text: `One Saturday, Robert, a friend and her estate agent looked at six apartment buildings. Four were dogs. Two were good.` },
        { speaker: `narrator`, text: `"Write offers on all six," Robert said. "Offer half of what the owners are asking." His friend and the agent were horrified: it would be rude, it would offend the sellers. Robert suspected the agent just didn't want the work.` },
      ],
      choice: {
        prompt: `They make no offers. What happens?`,
        options: [
          { text: `A better deal comes along the next week`, outcome: `Not according to Robert. Years later, she was still looking for the right deal at the right price.` },
          { text: `She's still looking, years later`, outcome: `That's how Robert tells it. "You don't know what the right price is until you have a second party who wants to deal." Most sellers ask too much.`, best: true },
          { text: `A seller calls and accepts half price anyway`, outcome: `Without an offer, nobody had anything to accept.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Offers, pies and thinking big`,
      html:
        `<p><strong>Make offers.</strong> People who've never sold anything don't know how welcome any offer feels. Robert once had a property he'd have been happy to get ten pigs for, "not at the offer, but just because someone was interested". He always includes escape clauses, such as "subject to the approval of a business partner". He never names the partner. "Most people don't know that my partner is my cat."</p>` +
        `<p><strong>Find the buyer first.</strong> A friend wanted a piece of land but had no time to look. Robert found a bigger piece, tied it up with an option, sold his friend the part he wanted, then bought the land. He kept the rest for free. "Buy the pie, and cut it into pieces." Most people look for what they can afford, so they look too small, and pay more for less.</p>` +
        `<p><strong>Think big.</strong> When his company needed computers, he rounded up friends who needed them too and negotiated a volume discount. "Small people remain small because they think small, act alone, or don't act at all."</p>`,
    },
  ],
  apply: {
    scenario: `Making offers.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why does Robert say you should make offers, even low ones?`,
        options: [
          { text: `You don't know the right price until someone wants to deal` },
          { text: `Sellers always accept half`, why: `Not always. But you don't know until you offer.` },
          { text: `It's polite`, why: `His friend thought it was rude.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `In Robert's joke, who is the "business partner" in his escape clauses? (two words: "my ______")`,
        answers: [`cat`, `my cat`],
        placeholder: `One word`,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's land deal.`,
        template: `Buy the [[1]], and cut it into [[2]].`,
        blanks: [[`pie`], [`pieces`]],
        distractors: [`cake`, `halves`],
      },
      {
        kind: `orderLines`,
        prompt: `The land deal, in order.`,
        lines: [`Find a buyer who wants part of some land`, `Tie up a bigger piece with an option`, `Sell the buyer their part`, `Buy the land`, `Keep the rest for free`],
      },
      {
        kind: `sortGroups`,
        prompt: `Thinking small, or thinking big?`,
        groups: [`Thinking small`, `Thinking big`],
        items: [
          { text: `Only look at what I can afford alone`, group: 0 },
          { text: `Team up with friends for a volume discount`, group: 1 },
          { text: `Wait for the perfect deal before offering anything`, group: 0 },
          { text: `Offer on several and see who wants to deal`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did Robert compare finding a good deal to?`,
        options: [
          { text: `Fishing`, why: `He said dating.` },
          { text: `Dating` },
          { text: `Gardening`, why: `That was planting seeds.` },
        ],
        answer: 1,
        explanation: `"You must go to the market and talk to a lot of people, make a lot of offers, counteroffers, negotiate, reject, and accept."`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the moral.`,
        tiles: [`Make`, `offers.`, `Someone`, `might`, `say`, `yes.`],
        distractors: [`never`],
      },
      {
        kind: `findBug`,
        prompt: `Jo wants her first rental. Which habit is the friend's mistake?`,
        lines: [`I'll look at lots of properties.`, `I'll only offer once I find the perfect one at the perfect price.`, `I'll put escape clauses in my offers.`],
        bug: 1,
        fix: `I'll make offers and let the sellers tell me the price.`,
        explanation: `Waiting for perfect means no offers, and years of looking.`,
      },
      {
        kind: `mcq`,
        prompt: `Why do small people stay small, according to Robert?`,
        options: [
          { text: `They have no money`, why: `He said how they think and act.` },
          { text: `The rich keep them down`, why: `He said how they think.` },
          { text: `They think small, act alone, or don't act at all` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each move to its idea.`,
        pairs: [
          [`Offers on all six buildings`, `You learn the price by offering`],
          [`"Subject to my partner's approval"`, `Escape clauses`],
          [`Selling the friend a piece of land`, `Buy the pie`],
          [`Group computer order`, `Think big`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: practise making an offer this week, on anything (a second-hand item, a service, a rent renewal). Offer less than the asking price, politely. Write what you offered and what happened.`,
    starters: [`What I made an offer on:...`, `I offered $... (asked $...)`, `What happened:...`],
  },
  deepen: {
    title: `Action beats inaction`,
    summary: `Robert's to-do list ends with a line that sums up this whole chapter: "Action always beats inaction." All the big companies on the stock exchange started small, he says. Colonel Sanders didn't get rich until after he lost everything in his sixties. "You must take action before you can receive the financial rewards. Act now!"`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, "Still Want More? Here Are Some To Do's": make lots of offers (six apartment houses, offer half on all six, the agent not wanting the work, still looking years later, "you don't know what the right price is until you have a second party who wants to deal", ten pigs, escape clauses and "my partner is my cat"), finding a deal is like dating, look for people who want to buy first (the land tied up with an option, "buy the pie, and cut it in pieces"), think big (volume discount on computers, "small people remain small…"), learn from history (Colonel Sanders), "action always beats inaction". Retold in our own words.`,
};

export default lesson;

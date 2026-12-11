import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 1 — volatility is a fee, not a fine. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `The Fee, Not the Fine`,
  summary: `Maya's fund is down 18% and she feels punished. Nora's notebook has a different word for it: "ticket".`,
  minutes: 12,
  outcomes: [
    `Explain the difference between a fee and a fine`,
    `See market drops as the price of long-term returns`,
    `Stop feeling punished by normal volatility`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The ticket`,
      beats: [
        { speaker: `narrator`, text: `Maya's index fund is down 18% in two months. She tells Theo she feels like she's being punished for doing something wrong.` },
        { speaker: `narrator`, text: `That night, in the notebook, under the 2001 crash, Nora had written: "Down 30%. Not a fine. A ticket. You pay to get in."` },
        { speaker: `narrator`, text: `Further down: "Disneyland costs $150 a day. Nobody calls the ticket a punishment. They pay it because the day is worth it. Shares charge their ticket in fear, not dollars."` },
        { speaker: `narrator`, text: `Maya reads it twice. A fine is for doing something wrong. A fee is the price of getting something good.` },
      ],
      choice: {
        prompt: `How should Maya see her 18% drop?`,
        options: [
          { text: `As a fine: she made a mistake`, outcome: `She did nothing wrong. Drops happen to everyone who owns shares.` },
          { text: `As a fee: the price of the long-term returns she wants`, outcome: `That's it. The drop is the admission ticket. Paying it is how you get in.`, best: true },
          { text: `As a sign to get out`, outcome: `Leaving means you paid the fee and skipped the ride.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Why the price is fear`,
      html:
        `<p>Shares have paid much more than cash over long periods. That's not free money. The price is uncertainty, fear and drops that come without warning. If there were no drops, everyone would pile in and the extra return would vanish.</p>` +
        `<p>So when the market falls, nothing has gone wrong. The bill has arrived. People who treat it as a <strong>fine</strong> try to dodge it and usually end up paying more. People who treat it as a <strong>fee</strong> pay it, stay, and collect what they paid for.</p>`,
    },
  ],
  apply: {
    scenario: `The ticket.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's the difference between a fine and a fee?`,
        options: [
          { text: `There's no difference`, why: `They feel very different, and lead to different choices.` },
          { text: `A fine is cheaper`, why: `Not the point.` },
          { text: `A fine punishes something wrong; a fee is the price of something good` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's note.`,
        template: `Not a [[1]]. A [[2]]. You pay to get in.`,
        blanks: [[`fine`], [`ticket`]],
        distractors: [`gift`, `loss`],
      },
      {
        kind: `sortGroups`,
        prompt: `Fee thinking or fine thinking?`,
        groups: [`Fee thinking`, `Fine thinking`],
        items: [
          { text: `"Drops are the price of the returns."`, group: 0 },
          { text: `"I'm being punished for investing."`, group: 1 },
          { text: `"I'll pay it and stay for the ride."`, group: 0 },
          { text: `"I must have done something wrong."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What currency do shares charge their ticket in?`,
        options: [
          { text: `Fear and uncertainty` },
          { text: `Dollars at the door`, why: `There's no entrance fee in dollars.` },
          { text: `Time only`, why: `Mostly fear.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much was Maya's fund down, in percent? (a number)`,
        answers: [`18`, `18%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's text to Maya. Which line is fine thinking?`,
        lines: [`Markets drop sometimes.`, `This drop means investing was a mistake.`, `Long-term returns come with bumps.`],
        bug: 1,
        fix: `This drop is the fee for the long-term returns.`,
        explanation: `A drop isn't proof of a mistake. It's the bill.`,
      },
      {
        kind: `mcq`,
        prompt: `Why would the extra return vanish if shares never dropped?`,
        options: [
          { text: `Governments would ban it`, why: `No.` },
          { text: `Everyone would pile in and bid it away` },
          { text: `Companies would stop growing`, why: `Not the reason.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the ticket to what it buys.`,
        pairs: [
          [`$150 park ticket`, `A day at the park`],
          [`Market drops`, `Long-term returns`],
          [`Gym membership`, `Fitness`],
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reframe.`,
        tiles: [`A`, `fee,`, `not`, `a`, `fine`],
        distractors: [`gift`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how fee thinking works in a drop.`,
        lines: [`The market falls`, `You remember it's the ticket`, `You pay it by staying calm`, `You collect the long-term return`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down the biggest drop your investments could have this year (try 30%). Write it as a ticket: "I'll pay $... in fear for ...".`,
    starters: [`My ticket could be about $...`, `I'm paying it for...`],
  },
  deepen: {
    title: `No free lunches`,
    summary: `Almost everything valuable has a price. In investing, the price isn't on a label. It's the stomach-churning drops along the way. People who look for investments with high returns and no drops are usually looking for something that doesn't exist, which is exactly what scam artists sell.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 15 (volatility is a fee, not a fine; the price of market returns is uncertainty; theme-park ticket analogy is Teyro's paraphrase). Maya's drop is Teyro's.`,
};

export default lesson;

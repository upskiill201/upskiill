import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 4 — criticise or analyse: I-don't-wants, toilets, and Colonel Sanders' 1,009 no's. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Criticise or Analyse`,
  summary: `Mention real estate and someone always says "I don't want to fix toilets." Robert wants to fire back: "What makes you think I want to?" Rich dad said your I-don't-wants hold the key to your success. Here's how.`,
  minutes: 12,
  outcomes: [
    `Tell criticising from analysing`,
    `Turn an I-don't-want into a plan`,
    `Say what Colonel Sanders did to his little chicken`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `"I don't want to fix toilets"`,
      text: `Cynics criticise, and winners analyse. When someone says "I don't want to fix toilets", they're saying a toilet is more important than what they want. I don't want to fix toilets either, so I shop hard for a great property manager. In the stock market, people say "I don't want to lose money." What makes them think I do? A stop can sell automatically if the price begins to drop.`,
      hotspots: [
        { phrase: `Cynics criticise, and winners analyse`, note: `Rich dad's saying. Criticism blinds you; analysis opens your eyes. And finding what others miss is the key to any success.` },
        { phrase: `a toilet is more important than what they want`, note: `Robert talks about freedom from the Rat Race, and they focus on toilets. That thought pattern, he says, keeps most people poor.` },
        { phrase: `a great property manager`, note: `Finding one is more important to Robert than the property: cash flow goes up, he can buy more, and managers often hear of deals first.` },
        { phrase: `A stop`, note: `An instruction that sells your stock automatically if the price falls, limiting losses. "A great tool for those who are terrified of losing."` },
      ],
    },
    {
      kind: `story`,
      title: `Fry it`,
      beats: [
        { speaker: `narrator`, text: `At 66, Harlan Sanders lost his business and was living on his Social Security cheque. It wasn't enough. He went around the country selling his fried chicken recipe.` },
        { speaker: `narrator`, text: `He was turned down 1,009 times before someone said yes. He became a multimillionaire at an age when most people are quitting.` },
        { speaker: `narrator`, text: `So when you're in doubt and feeling a little afraid, rich dad said, do what Colonel Sanders did to his little chicken. He fried it.` },
      ],
    },
  ],
  apply: {
    scenario: `Criticise or analyse.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Rich dad's saying.`,
        template: `Cynics [[1]], and winners [[2]].`,
        blanks: [[`criticize`, `criticise`], [`analyze`, `analyse`]],
        distractors: [`complain`, `guess`],
      },
      {
        kind: `sortGroups`,
        prompt: `Criticising or analysing?`,
        groups: [`Criticising`, `Analysing`],
        items: [
          { text: `"Tenants are a nightmare."`, group: 0 },
          { text: `"What would a manager cost, and what's left?"`, group: 1 },
          { text: `"Shares are for gamblers."`, group: 0 },
          { text: `"How could I limit my loss on this?"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `How did Robert solve his own "I don't want to fix toilets"?`,
        options: [
          { text: `He shopped hard for a great property manager` },
          { text: `He stopped buying property`, why: `He bought more.` },
          { text: `He learned plumbing`, why: `He didn't want to fix toilets either.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many times was Colonel Sanders turned down? (a number)`,
        answers: [`1009`, `1,009`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `What is a "stop" in stock investing?`,
        options: [
          { text: `A rule that stops you buying`, why: `It sells.` },
          { text: `A command that sells your stock automatically if the price drops` },
          { text: `A pause in trading`, why: `It's your own instruction.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's line.`,
        tiles: [`I-don't-wants`, `hold`, `the`, `key`, `to`, `your`, `success.`],
        distractors: [`failure.`],
      },
      {
        kind: `findBug`,
        prompt: `Three I-don't-wants. Which one closes the door instead of opening one?`,
        lines: [`I don't want to chase rent, so I'll hire a manager.`, `I don't want to lose money, so I'll never invest.`, `I don't want big losses, so I'll set a stop.`],
        bug: 1,
        fix: `I don't want big losses, so I'll learn to limit them.`,
        explanation: `The middle line lets the I-don't-want close the door. The others use it to open one.`,
      },
      {
        kind: `mcq`,
        prompt: `How old was Colonel Sanders when he lost his business?`,
        options: [
          { text: `26`, why: `Much older.` },
          { text: `46`, why: `Older still.` },
          { text: `66` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Turning an I-don't-want into a plan.`,
        lines: [`Name what you don't want`, `Ask what you do want`, `Find who or what can handle the don't-want`, `Go after the want`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each I-don't-want to its solution.`,
        pairs: [
          [`I don't want to fix toilets`, `A great property manager`],
          [`I don't want big losses`, `A stop`],
          [`I don't want to hear no`, `Colonel Sanders: 1,009 times`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your top three money I-don't-wants. For each, write who or what could handle it so you can still get what you want.`,
    starters: [`I don't want to... so I could...`, `I don't want to... so I could...`, `I don't want to... so I could...`],
  },
  deepen: {
    title: `The friend at the gas station`,
    summary: `A worrying friend showed Robert stats on why oil prices would rise. He complained; Robert looked for an undervalued oil company and bought 15,000 shares at 65 cents. Within months they hit over $3, while the friend was still complaining at the pump. Same information. One criticised, one analysed.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Cynicism: "cynics never win", "cynics criticize, and winners analyze", "I don't want to fix toilets", "I-don't-wants hold the key to your success", a great property manager, "I don't want to lose money", stops, the friend at the gas station and 15,000 oil shares at 65 cents reaching over $3, Colonel Sanders at 66 turned down 1,009 times, "he fried it". Retold in our own words.`,
};

export default lesson;

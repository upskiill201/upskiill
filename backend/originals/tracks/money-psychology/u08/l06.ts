import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 6 — people play different money games with different time horizons. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Different Games`,
  summary: `Sam's friend Jordan bought a share at a crazy price and was right to. Maya would be crazy to copy him. Same share, different games.`,
  minutes: 12,
  outcomes: [
    `Explain how one price can be sensible for one person and crazy for another`,
    `Name the game you're playing`,
    `Stop judging your moves by other people's games`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Same share, different games`,
      beats: [
        { speaker: `narrator`, text: `A delivery company's share has tripled in a month. Sam's colleague Jordan bought it at the top. Maya thinks he's mad.` },
        { speaker: `narrator`, text: `Jordan explains over lunch: "I'm a day trader. I'll own it for about four hours. All I care about is whether it goes up a bit before this afternoon. It might."` },
        { speaker: `narrator`, text: `For Jordan's game, the price makes sense. Momentum often lasts a few more hours. For Maya, who'd hold it for 30 years, the same price is wildly expensive.` },
        { speaker: `narrator`, text: `"The danger isn't Jordan," Maya realises. "It's me seeing him buy and thinking he knows something about the next 30 years."` },
      ],
      choice: {
        prompt: `Was Jordan wrong to buy at that price?`,
        options: [
          { text: `Yes, the price was crazy`, outcome: `Crazy for a 30-year owner. Maybe fine for a four-hour one.` },
          { text: `Not for his game. But Maya would be wrong to copy him`, outcome: `That's it. A price can be sensible for one game and terrible for another.`, best: true },
          { text: `It doesn't matter what game you play`, outcome: `It's the thing that matters most.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Time horizons`,
      html:
        `<p>Investors have very different <strong>time horizons</strong>: some own a share for hours, some for decades. What's a sensible price depends completely on how long you'll own it.</p>` +
        `<p>Trouble starts when long-term people take cues from short-term people. Prices pushed up by traders playing a fast game look like a signal to everyone else. They aren't. They're a different game.</p>`,
    },
  ],
  apply: {
    scenario: `Jordan and Maya.`,
    items: [
      {
        kind: `mcq`,
        prompt: `How long did Jordan plan to own the share?`,
        options: [
          { text: `30 years`, why: `That's Maya's horizon.` },
          { text: `About four hours` },
          { text: `A year`, why: `Much shorter.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Maya's realisation.`,
        template: `The danger isn't Jordan. It's me thinking he knows something about the next [[1]] years.`,
        blanks: [[`30`, `thirty`]],
        distractors: [`2`, `5`],
      },
      {
        kind: `sortGroups`,
        prompt: `Short-term game or long-term game?`,
        groups: [`Short-term`, `Long-term`],
        items: [
          { text: `Owning a share for four hours`, group: 0 },
          { text: `A broad fund for retirement`, group: 1 },
          { text: `Buying because it rose this morning`, group: 0 },
          { text: `Investing monthly for decades`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What decides whether a price is sensible?`,
        options: [
          { text: `What everyone else paid`, why: `They may be playing a different game.` },
          { text: `The news`, why: `Not the main thing.` },
          { text: `How long you'll own it: your time horizon` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Two words: how long you plan to own something is your time ...?`,
        answers: [`horizon`, `time horizon`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's thoughts. Which line takes cues from the wrong game?`,
        lines: [`I invest for 30 years.`, `Jordan bought at the top, so it must be worth it for me too.`, `I'll stick to my broad fund.`],
        bug: 1,
        fix: `Jordan's price fits his four-hour game, not mine.`,
        explanation: `Different games, different sensible prices.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the player to the game.`,
        pairs: [
          [`Jordan`, `Hours`],
          [`Maya`, `Decades`],
          [`Nora`, `65 years`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why can traders' buying mislead long-term investors?`,
        options: [
          { text: `It pushes prices up, which looks like a signal but is a different game` },
          { text: `Traders lie on purpose`, why: `They're just playing their own game.` },
          { text: `It doesn't`, why: `It often does.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question.`,
        tiles: [`What`, `game`, `am`, `I`, `playing?`],
        distractors: [`winning`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how the confusion happens.`,
        lines: [`Traders push a price up fast`, `Long-term investors notice`, `They think it's a signal`, `They buy at a price only traders should pay`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your time horizon for each pot of money you have (cash, investments, retirement). That's your game.`,
    starters: [`Cash: ... months`, `Investments: ... years`],
  },
  deepen: {
    title: `How bubbles grow`,
    summary: `Bubbles often form when short-term players pile into something that's rising, pushing it higher for reasons that only make sense over days. Long-term investors see the rising price, assume it reflects lasting value, and join in. When the short-term game ends, the long-term people are left holding prices built for a game they weren't playing.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 16 (investors play different games with different time horizons; a high price can be rational for a day trader and irrational for a long-term investor; bubbles form when long-term investors take cues from short-term traders). Jordan is Teyro's.`,
};

export default lesson;

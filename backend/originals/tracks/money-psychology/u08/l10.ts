import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 10 (Unit Challenge) — paying the fee and playing your own game, tested in Maya's month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Unit Challenge: The Bubble Month`,
  summary: `A drop in her fund, a hot share everyone's buying and a product with "no drops ever". Can Maya pay the ticket and stay in her own game?`,
  minutes: 14,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every idea from Chapter 8 in one month of choices`,
    `Stay in your own game under pressure`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's bubble month`,
      owner: `Maya, age 29`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4800 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1830 },
        { section: `expenses`, label: `Saving`, amount: 1470 },
        { section: `assets`, label: `Emergency cash`, amount: 15000 },
        { section: `assets`, label: `Index fund`, amount: 19000 },
      ],
      moves: [
        {
          prompt: `Her index fund drops 15% in a month.`,
          options: [
            { text: `Pay the ticket: keep investing as usual`, changes: [{ section: `assets`, label: `Index fund`, amount: -2115 }], note: `Down $2,850, plus her $735 this month bought cheap shares. The fee, paid gladly.`, best: true },
            { text: `Sell and wait for calm`, changes: [{ section: `assets`, label: `Index fund`, amount: -19000 }, { section: `assets`, label: `Emergency cash`, amount: 16150 }], note: `She paid the fear and skipped the ride.` },
          ],
        },
        {
          prompt: `The delivery share has tripled. Sam: "Everyone's in, get in!"`,
          options: [
            { text: `Put $5,000 of cash in`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -5000 }, { section: `assets`, label: `Delivery shares`, amount: 5000 }], note: `A price set by four-hour traders, bought for her 30-year game.` },
            { text: `Check her game sentence and pass`, changes: [], note: `Not her game, not her cue.`, best: true },
          ],
        },
        {
          prompt: `A salesperson offers "guaranteed 1.5% a month, never goes down".`,
          options: [
            { text: `Ask where the price is hiding, then walk away`, changes: [], note: `No ticket means the price is hidden somewhere worse.`, best: true },
            { text: `Move $8,000 in`, changes: [{ section: `assets`, label: `Emergency cash`, amount: -8000 }, { section: `assets`, label: `"Guaranteed" product`, amount: 8000 }], note: `The ride without the ticket. Some of these are scams.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Unit Challenge: the bubble month.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Maya's fund drops 15%. How does this chapter want her to see it?`,
        options: [
          { text: `As a fine for investing`, why: `She did nothing wrong.` },
          { text: `As a reason to sell`, why: `That's dodging.` },
          { text: `As the ticket for long-term returns` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Which lesson does each choice use?`,
        groups: [`Pay the fee`, `Play your own game`],
        items: [
          { text: `Investing as usual in the drop`, group: 0 },
          { text: `Passing on the tripled share`, group: 1 },
          { text: `Walking away from "never goes down"`, group: 0 },
          { text: `Checking her one-sentence game`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Chapter 8 in a line.`,
        template: `Pay the [[1]] gladly, and play your own [[2]].`,
        blanks: [[`fee`, `ticket`], [`game`]],
        distractors: [`fine`, `odds`],
      },
      {
        kind: `mcq`,
        prompt: `Who set the price of the tripled delivery share?`,
        options: [
          { text: `Short-term traders playing a game of hours` },
          { text: `Long-term investors like Maya`, why: `Mostly faster players.` },
          { text: `The delivery company`, why: `Buyers and sellers set it.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `What percent a month did the salesperson "guarantee"? (a number)`,
        answers: [`1.5`, `1.5%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's month review. Which line breaks the chapter's ideas?`,
        lines: [`I kept investing in the drop.`, `I passed on the delivery share.`, `Next month I'll try to sell before the next drop.`],
        bug: 2,
        fix: `Next month I'll pay the fee again if it comes.`,
        explanation: `Selling before drops is dodging the fee.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to its picture.`,
        pairs: [
          [`Fee, not fine`, `The park ticket`],
          [`Different games`, `Jordan's four-hour trade`],
          [`Bubble party`, `Gary in 1999`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is "never goes down" a warning sign?`,
        options: [
          { text: `It's too boring`, why: `The problem is the hidden price.` },
          { text: `No ticket means the price is hidden somewhere worse` },
          { text: `It isn't`, why: `It should always make you ask questions.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's bubble month.`,
        lines: [`Her fund drops 15%`, `She keeps investing`, `A tripled share tempts her`, `She checks her game and passes`, `She walks away from a "guaranteed" product`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Maya's filter question.`,
        tiles: [`Does`, `it`, `fit`, `my`, `game?`],
        distractors: [`price`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `"Not a fine. A ticket."`, group: 0 },
          { text: `Chasing whatever's rising fastest`, group: 1 },
          { text: `One-sentence game, kept for 65 years`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which sums up Chapter 8?`,
        options: [
          { text: `Avoid every drop and follow the crowd`, why: `The opposite.` },
          { text: `Never invest; drops are too scary`, why: `That skips the ride.` },
          { text: `Drops are the price of returns; pay it, and ignore cues from other games` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your one-sentence game again from memory. Did this month's pressure change it? It shouldn't have.`,
    starters: [`My game:...`],
  },
  deepen: {
    title: `Next: the stories we believe`,
    summary: `Ray thinks the world is getting worse. Sam thinks his coin will make him rich. Both believe a story. Chapter 9 is about why bad news sounds smarter than good news, and why we believe what we want to be true.`,
  },
  notes: `Unit Challenge for Chapter 8 (whole unit). Fund move: -15% of 19,000 (-2,850) + 735 monthly = -2,115.`,
};

export default lesson;

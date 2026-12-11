import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 7 — know your game: write it down so you can't drift into someone else's. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Know Your Game`,
  summary: `Nora's notebook opens with one line, written at 27: "My game: own a little of everything, forever, and never need to sell." Maya writes hers.`,
  minutes: 11,
  outcomes: [
    `Write your own money game in one sentence`,
    `Use it to filter tips, news and other people's moves`,
    `Notice when you drift into someone else's game`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Writing your game`,
      steps: [
        { title: `1. Name your horizon`, body: `How long will this money stay invested? Maya: "Until I'm at least 60."` },
        { title: `2. Name your aim`, body: `What's it for? Maya: "Freedom: the choice to work less in my fifties."` },
        { title: `3. Name your method`, body: `How will you get there? Maya: "A broad fund, every month, plus six months of cash."` },
        { title: `4. Write it as one sentence`, body: `"I own the whole market for 30-plus years, add every month, and never need to sell." Put it where you'll see it.` },
        { title: `5. Filter everything through it`, body: `A tip, a headline, a friend's trade: does it fit my game? If not, it isn't for me, however exciting.` },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `If you can't say your game in one sentence, someone else's game will choose for you.`,
    },
  ],
  apply: {
    scenario: `Writing Maya's game.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order the steps for writing your game.`,
        lines: [`Name your horizon`, `Name your aim`, `Name your method`, `Write it as one sentence`, `Filter everything through it`],
      },
      {
        kind: `mcq`,
        prompt: `What's Maya's aim?`,
        options: [
          { text: `Beating Sam`, why: `Not her game.` },
          { text: `The fanciest flat`, why: `No.` },
          { text: `Freedom: the choice to work less in her fifties` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's game, written at 27.`,
        template: `Own a little of [[1]], forever, and never need to [[2]].`,
        blanks: [[`everything`], [`sell`]],
        distractors: [`nothing`, `borrow`],
      },
      {
        kind: `sortGroups`,
        prompt: `Fits Maya's game, or not?`,
        groups: [`Fits`, `Doesn't fit`],
        items: [
          { text: `Adding to her broad fund this month`, group: 0 },
          { text: `Jordan's four-hour trade`, group: 1 },
          { text: `Topping up cash to six months`, group: 0 },
          { text: `A coin Sam says will 10x this week`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How old was Nora when she wrote down her game? (a number)`,
        answers: [`27`, `twenty-seven`],
        placeholder: `Age`,
      },
      {
        kind: `mcq`,
        prompt: `A headline screams "Sell now!". What does Maya's game say?`,
        options: [
          { text: `It doesn't fit a 30-year game that never needs to sell` },
          { text: `Sell immediately`, why: `Her game says never need to sell.` },
          { text: `Ask Jordan`, why: `He plays a different game.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Theo's game sentence. Which part belongs to someone else's game?`,
        lines: [`I'll invest for 35 years.`, `I'll add $200 a month.`, `I'll trade whatever's trending on my lunch break.`],
        bug: 2,
        fix: `I'll ignore trends and keep adding to my fund.`,
        explanation: `Lunch-break trading is a short-term game.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match Maya's step to her answer.`,
        pairs: [
          [`Horizon`, `Until at least 60`],
          [`Aim`, `Freedom in her fifties`],
          [`Method`, `Broad fund monthly, plus cash`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happens if you can't say your game in one sentence?`,
        options: [
          { text: `Nothing`, why: `You drift.` },
          { text: `Someone else's game chooses for you` },
          { text: `You'll earn more`, why: `Usually less.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the filter question.`,
        tiles: [`Does`, `it`, `fit`, `my`, `game?`],
        distractors: [`their`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your money game in one sentence (horizon, aim, method). Put it somewhere you'll see it.`,
    starters: [`My game: I...`],
  },
  deepen: {
    title: `Written goals hold steadier`,
    summary: `Many professional investment firms write an "investment policy statement" for each client: a short document saying what the money is for, how long it's invested and what it will and won't do. Its main job isn't to pick investments. It's to stop panic and fashion from changing the plan.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 16 (identify the game you're playing; the author's own one-line philosophy, retold as Nora's). Steps are Teyro's.`,
};

export default lesson;

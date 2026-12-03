import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 4 — step 4: master a formula, then learn a new one (the power of learning quickly). */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Master a Formula`,
  summary: `Every baker follows a recipe, even if it's only in their head. Robert says making money works the same way, and most people only know one recipe, learned at school. Here's how he swapped it, at 26, with one weekend class.`,
  minutes: 12,
  outcomes: [
    `Explain "you become what you study"`,
    `Follow Robert's path from one formula to the next`,
    `Choose your first formula to master`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `From one formula to the next`,
      steps: [
        { title: `The default formula`, body: `Most people learned one recipe at school: get up, go to work, earn money, pay bills, balance the books, buy a few funds, go back to work. "Working hard for money is an old formula born in the day of cavemen."` },
        { title: `A weekend class`, body: `At 26, Robert took a weekend class called "How to Buy Real Estate Foreclosures". He learned a formula.` },
        { title: `The discipline to use it`, body: `"The next trick was to have the discipline to actually put into action what I had learned. That is where most people stop." For three years, while working at Xerox, he spent his spare time mastering it.` },
        { title: `Mastery pays`, body: `He says he made several million dollars from that one formula.` },
        { title: `Then a new one`, body: `He went looking for others: classes for derivative traders, commodity options traders, even chaos theory. He was out of his league, and still learned a lot that improved his investing.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `"It's not so much what you know anymore that counts, because often what you know is old. It is how fast you learn."`,
    },
  ],
  apply: {
    scenario: `Mastering formulas.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's twist on "you are what you eat".`,
        template: `You become what you [[1]].`,
        blanks: [[`study`]],
        distractors: [`earn`, `buy`],
      },
      {
        kind: `mcq`,
        prompt: `What was the weekend class Robert took at 26?`,
        options: [
          { text: `How to Buy Real Estate Foreclosures` },
          { text: `Stock Trading for Beginners`, why: `It was foreclosures.` },
          { text: `Starting a Business`, why: `Foreclosures.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years did Robert spend mastering the foreclosure formula in his spare time? (a number)`,
        answers: [`3`, `three`],
        placeholder: `A number`,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's formula path.`,
        lines: [`Learn a formula`, `Have the discipline to use it`, `Master it`, `Look for a new one`],
      },
      {
        kind: `mcq`,
        prompt: `Where does Robert say most people stop?`,
        options: [
          { text: `Before finding a class`, why: `After learning it.` },
          { text: `At putting what they learned into action` },
          { text: `After mastering it`, why: `Before using it at all.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Old formula, or new formula?`,
        groups: [`Old formula`, `New formula`],
        items: [
          { text: `Work, earn, pay bills, repeat`, group: 0 },
          { text: `Buy foreclosures below value`, group: 1 },
          { text: `Save a little and hope`, group: 0 },
          { text: `Create notes that pay interest`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`It`, `is`, `how`, `fast`, `you`, `learn.`],
        distractors: [`much`],
      },
      {
        kind: `findBug`,
        prompt: `Bea took a course on renting out parking spaces. Which step is where most people stop?`,
        lines: [`I learned the formula at the weekend.`, `I'll file my notes and get round to it one day.`, `I'll make offers on three spaces this month.`],
        bug: 1,
        fix: `I'll put it into action this week.`,
        explanation: `"The next trick was to have the discipline to actually put into action what I had learned."`,
      },
      {
        kind: `mcq`,
        prompt: `How does Robert describe "working hard for money"?`,
        options: [
          { text: `The fastest formula`, why: `The oldest.` },
          { text: `A modern formula`, why: `He called it old.` },
          { text: `An old formula born in the days of cavemen` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the baker to the investor.`,
        pairs: [
          [`A recipe`, `A money formula`],
          [`Practising the bake`, `Mastering the formula`],
          [`A new recipe`, `The next formula`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick one money formula to master in the next 90 days (renting something out, buying shares that pay dividends, a side business). Write the formula, where you'll learn it, and your first action.`,
    starters: [`The formula:...`, `Where I'll learn it:...`, `My first action:...`],
  },
  deepen: {
    title: `Stop doing what's not working`,
    summary: `Robert's to-do list starts with "Stop doing what you're doing." Take a break and assess what's working and what isn't. "The definition of insanity is doing the same thing over and over and expecting a different result." Then look for new ideas: he goes to bookstores and buys how-to books on formulas he knows nothing about.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started step 4 "Master a formula and then learn a new one: the power of learning quickly": recipes, "you become what you study", the masses' formula, the weekend foreclosure class at 26, the discipline to act, three years while at Xerox, several million dollars, classes for derivative traders, commodity options traders and chaologists, "it is how fast you learn", working for money as an old formula; deepen from the to-do list (stop doing what you're doing, the definition of insanity, new ideas from bookstores). Retold in our own words.`,
};

export default lesson;

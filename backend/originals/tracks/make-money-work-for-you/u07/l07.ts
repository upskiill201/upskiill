import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 7 — organise smart people: pay brokers well, interview advisers, take an expert to lunch. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Organise Smart People`,
  summary: `Rich dad left school at 13, yet bankers, lawyers and accountants came when he called. His secret was skill three: hire people smarter than you, pay them well, and choose them carefully. Robert adds one question he asks every adviser before hiring them.`,
  minutes: 12,
  outcomes: [
    `Explain why rich dad paid professionals well`,
    `Ask Robert's question before hiring an adviser`,
    `Learn a formula fast from someone who's done it`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Robert's advisers`,
      text: `I have expensive attorneys, accountants, real estate brokers and stockbrokers. A good broker is my eyes and ears in the market. People happily tip waiters 15 to 20 percent, then complain about paying a broker three to seven. Before I hire anyone, I ask how much property or stock they own, and what percentage they pay in tax. You should have a board of directors too.`,
      hotspots: [
        { phrase: `expensive attorneys, accountants`, note: `Rich dad's policy: if they're real professionals, their services should make you money. "The more money they make, the more money I make."` },
        { phrase: `my eyes and ears in the market`, note: `A good broker is there every day, so you don't have to be, and often hears about deals first.` },
        { phrase: `tip waiters 15 to 20 percent`, note: `Robert's point: people are generous in the expense column and stingy in the asset column. "That is not financially intelligent."` },
        { phrase: `how much property or stock they own`, note: `Most brokers are only salespeople who own little themselves. Robert wants advisers who mind their own business, like his accountant, whose business is real estate.` },
        { phrase: `a board of directors`, note: `The real skill is managing and rewarding people smarter than you in some area. That's why companies have a board, and why you should too.` },
      ],
    },
    {
      kind: `reading`,
      title: `Take them to lunch`,
      html:
        `<p>From Robert's to-do list: <strong>find someone who has done what you want to do, take them to lunch, and ask for tips.</strong></p>` +
        `<p>He read a book about earning 16% interest on tax-lien certificates. He went to the county tax office, found the employee who worked there, and learned she invested in them too. He invited her to lunch. She spent the afternoon showing him how. The next day he found two properties that have paid 16% ever since.</p>` +
        `<p>"A day to read the book, a day to take action, an hour for lunch, and a day to acquire two great deals." His neighbour told him why 16% wouldn't work. "I did not listen to him because he's never done it."</p>`,
    },
  ],
  apply: {
    scenario: `Organising smart people.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why did rich dad pay professionals well?`,
        options: [
          { text: `If they're real professionals, they make you more money than they cost` },
          { text: `To show off`, why: `It was about return.` },
          { text: `Because the law requires it`, why: `It was his policy.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's question for every adviser.`,
        template: `How much [[1]] or stock do you own, and what percentage do you pay in [[2]]?`,
        blanks: [[`property`, `real estate`], [`tax`, `taxes`]],
        distractors: [`salary`, `fees`],
      },
      {
        kind: `sortGroups`,
        prompt: `Financially intelligent, or not?`,
        groups: [`Not intelligent`, `Intelligent`],
        items: [
          { text: `Tipping 20% for bad service, haggling a broker down to nothing`, group: 0 },
          { text: `Paying a broker who brings you good deals`, group: 1 },
          { text: `Taking advice from someone who's never done it`, group: 0 },
          { text: `Taking an experienced investor to lunch`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `What interest rate did Robert's tax-lien certificates pay? (a number, percent)`,
        answers: [`16`, `16%`, `sixteen`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say a good broker is?`,
        options: [
          { text: `An expense to cut`, why: `He called them an asset.` },
          { text: `Your eyes and ears in the market` },
          { text: `A salesperson to avoid`, why: `He avoids brokers who own nothing, not all brokers.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's tax-lien week, in order.`,
        lines: [`Read the book`, `Go to the county tax office`, `Take the employee to lunch`, `Find two properties`],
      },
      {
        kind: `findBug`,
        prompt: `Tom chooses an adviser. Which step breaks Robert's rule?`,
        lines: [`I'll ask what investments she owns herself.`, `I'll pick the cheapest one, whatever they know.`, `I'll look for someone whose business matches mine.`],
        bug: 1,
        fix: `I'll pick the one who makes me the most money.`,
        explanation: `"If all you can think about is cutting their commissions, why should they want to help you?"`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's to-do.`,
        tiles: [`Find`, `someone`, `who`, `has`, `done`, `it`, `and`, `take`, `them`, `to`, `lunch.`],
        distractors: [`never`],
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert ignore his neighbour's warning about 16%?`,
        options: [
          { text: `The neighbour was rude`, why: `It was about experience.` },
          { text: `He'd already bought`, why: `It was about experience.` },
          { text: `The neighbour had never done it` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each adviser to what Robert wants from them.`,
        pairs: [
          [`Broker`, `Information and deals`],
          [`Accountant`, `Owns real estate too`],
          [`Board of directors`, `Smarter people in each area`],
          [`The tax-office clerk`, `Know-how from doing it`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: name one person who has done something with money you want to do. Write how you'll ask them to lunch (or coffee, or a call) this month, and three questions you'll ask.`,
    starters: [`Who:...`, `How I'll ask:...`, `My three questions:...`],
  },
  deepen: {
    title: `The vacant land`,
    summary: `A good broker saves time as well as making money, Robert says: like when he bought vacant land for $9,000 and sold it straight away for over $25,000, so he could buy his Porsche sooner. "A broker is my eyes and ears in the market. They're there every day so I do not have to be. I'd rather play golf."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2 (rich dad hiring smarter people), Lesson 5 (skill three: organize smart people), Getting Started step 6 (pay your brokers well: expensive professionals, information, eyes and ears, tipping 15–20% vs 3–7% commissions, most brokers are only salespeople, asking how much property or stock they own and what percentage they pay in tax, the accountant whose business is real estate, a board of directors, the $9,000 land sold for $25,000) and the to-do list (find someone who has done it and take them to lunch; The 16 Percent Solution, the county tax office employee, two properties at 16%, the neighbour who'd never done it). Retold in our own words.`,
};

export default lesson;

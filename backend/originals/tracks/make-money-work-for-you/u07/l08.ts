import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 8 — profits are made in the buying: sales, bargains plus change, and ten minutes a month. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Profit Is in the Buying`,
  summary: `When the supermarket has a sale on toilet paper, people rush in. When the property or stock market has a sale, the same people run away. Robert says that one habit is why consumers stay poor, and that profit is made when you buy, not when you sell.`,
  minutes: 12,
  outcomes: [
    `Explain "profits are made in the buying"`,
    `Name the two things every profitable deal needs`,
    `Use Robert's ten-minutes-a-month habit`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `You make your profit when you sell.`, isFact: false, explain: `Robert: "Profits are made in the buying, not in the selling." His neighbour paid $100,000 for a condo; Robert bought the identical one next door for $50,000.` },
        { text: `A market crash is a sale.`, isFact: true, explain: `Consumers stock up when the supermarket has a sale, and run away when markets do. Robert does the opposite.` },
        { text: `A bargain alone is enough to make money.`, isFact: false, explain: `There are lots of bargains. Robert says a profitable deal needs a bargain AND change: something improving that turns the bargain into an opportunity.` },
        { text: `If a great deal is on the front page, it's usually too late.`, isFact: true, explain: `The crowd that shows up late is the one that gets hurt. "There is always another wave."` },
      ],
    },
    {
      kind: `reading`,
      title: `Ten minutes a month`,
      html:
        `<p>Robert picks a neighbourhood he might invest in and jogs, walks or drives it for about ten minutes a month, sometimes for a year. <strong>It's the repetition that makes him notice small changes.</strong></p>` +
        `<p>He looks for For Sale signs that have been up a long time (the seller may deal). He watches moving trucks and talks to the drivers. He talks to postal workers, who know an area well. He finds an area the news has scared everyone away from, and waits for signs of it changing for the better. He asks new shops why they're moving in.</p>` +
        `<p>And he looks in the right places: his neighbour bought from an agent who owned no property herself. Robert bought at a foreclosure auction, after a $500 class. The neighbour said he couldn't afford the class, or the time. He's still waiting for the price to go up.</p>`,
    },
  ],
  apply: {
    scenario: `Buying right.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's rule.`,
        template: `Profits are made in the [[1]], not in the [[2]].`,
        blanks: [[`buying`], [`selling`]],
        distractors: [`waiting`, `saving`],
      },
      {
        kind: `mcq`,
        prompt: `What two things does Robert say a profitable deal needs?`,
        options: [
          { text: `A bargain and change` },
          { text: `A loan and luck`, why: `He said a bargain and change.` },
          { text: `A broker and a lawyer`, why: `They help, but the deal needs a bargain and change.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Consumer habit, or investor habit?`,
        groups: [`Consumer`, `Investor`],
        items: [
          { text: `Stocking up when toilet paper is on sale`, group: 0 },
          { text: `Buying when the property market crashes`, group: 1 },
          { text: `Rushing in when prices are rising`, group: 0 },
          { text: `Looking where the news scared everyone away`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many minutes a month does Robert spend watching a neighbourhood? (a number)`,
        answers: [`10`, `ten`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `Robert's neighbour paid $100,000 for a condo. What did Robert pay for the identical one next door?`,
        options: [
          { text: `$100,000`, why: `Half that.` },
          { text: `$50,000` },
          { text: `$75,000`, why: `$50,000, at a foreclosure auction.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which habit would Robert say keeps consumers poor?`,
        lines: [`Watch an area for signs of change.`, `Wait for prices to rise, then rush in.`, `Shop where the bargains are, like auctions.`],
        bug: 1,
        fix: `Buy when it's on sale, not when everyone's excited.`,
        explanation: `When markets raise prices, consumers rush in. When they "sale", consumers run away.`,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's neighbourhood habit.`,
        lines: [`Pick an area`, `Walk it ten minutes a month`, `Notice signs, trucks and new shops`, `Talk to people who know it`, `Act when bargain meets change`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's surfing line.`,
        tiles: [`There`, `is`, `always`, `another`, `wave.`],
        distractors: [`never`],
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert pay $500 for a class his neighbour wouldn't?`,
        options: [
          { text: `He had more money`, why: `He saw it as an investment.` },
          { text: `It was required by law`, why: `It was his choice.` },
          { text: `It taught him where to find the bargains` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each sign to what it might mean.`,
        pairs: [
          [`A For Sale sign up for a year`, `A seller ready to deal`],
          [`New shops moving in`, `Change for the better`],
          [`Moving trucks`, `People coming or going`],
          [`A scary news story`, `Prices pushed down`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: choose one neighbourhood (or one market you follow). Plan your ten minutes a month: when, where, and the three signs you'll look for.`,
    starters: [`My neighbourhood or market:...`, `When I'll check it:...`, `The three signs I'll watch for:...`],
  },
  deepen: {
    title: `Like a surfer`,
    summary: `Smart investors don't time the markets, Robert says. Like surfers, they get in position for the next swell. Buying what isn't popular is frightening, so timid investors follow the crowd, or let greed pull them in after the wise money has left. "Wise investors buy an investment when it's not popular. They know their profits are made when they buy."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started step 3 and the to-do list: "profits are made in the buying, not in the selling", the toilet-paper sale vs market crashes, a bargain plus change, jogging an area ten minutes a month (long-standing signs, moving trucks, postal carriers, scary-news areas, new retailers), the neighbour's $100,000 condo vs Robert's $50,000 at a foreclosure auction after a $500 class, front-page deals being too late, "there is always another wave", not timing the market. Retold in our own words.`,
};

export default lesson;

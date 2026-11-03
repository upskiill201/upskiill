import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 3 — know a little about a lot: Robert's career path, chosen for learning. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Know a Little About a Lot`,
  summary: `Robert quit a well-paid job with five months' holiday a year to join the Marines. Then he quit flying, which he loved, to sell copiers. His educated dad was devastated. His rich dad congratulated him. Every move was chosen for what it would teach.`,
  minutes: 13,
  outcomes: [
    `Explain "know a little about a lot"`,
    `Trace the skills Robert collected and why`,
    `Plan a career move for learning, not just pay`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Robert's learning path`,
      steps: [
        { title: `Rich dad's companies`, body: `As a teenager he worked in accounting, as a busboy, on construction, in sales, reservations and marketing, and sat in on meetings with bankers, lawyers and brokers. "You want to know a little about a lot."` },
        { title: `Merchant marine: international trade`, body: `Poor dad thought he was training to be a ship's officer. Rich dad knew he was studying international trade, and told him to sail the Pacific, where the emerging nations were.` },
        { title: `Standard Oil: quit after six months`, body: `Third mate on an oil tanker, about $42,000 a year with overtime, for seven months' work. He resigned to join the Marine Corps.` },
        { title: `Marines: leadership`, body: `He said he wanted to learn to fly. Really he wanted to learn to lead people. Rich dad: "If you're not a good leader, you'll get shot in the back, just like they do in business."` },
        { title: `Xerox: selling`, body: `He was shy, and selling terrified him. Xerox had one of the best sales-training programmes in America. He stayed four years, until he was consistently in the top five, then resigned again.` },
        { title: `His own company`, body: `In 1977 he started a company making nylon-and-Velcro wallets. Rich dad thought it best to go broke before 30: "You still have time to recover."` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Job security meant everything to Robert's educated dad. Learning meant everything to his rich dad.`,
    },
  ],
  apply: {
    scenario: `Know a little about a lot.`,
    items: [
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's advice.`,
        tiles: [`Know`, `a`, `little`, `about`, `a`, `lot.`],
        distractors: [`everything`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each job to the skill Robert went there to learn.`,
        pairs: [
          [`Merchant marine`, `International trade`],
          [`Marine Corps`, `Leadership`],
          [`Xerox`, `Selling`],
          [`His own company`, `Building a business`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did schools reward, according to poor dad himself?`,
        options: [
          { text: `People who study more and more about less and less` },
          { text: `People who know a little about a lot`, why: `That was rich dad's advice.` },
          { text: `People who sell well`, why: `Not school.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years did Robert stay at Xerox? (a number)`,
        answers: [`4`, `four`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert really join the Marine Corps?`,
        options: [
          { text: `For the pay`, why: `He took a pay cut.` },
          { text: `To learn to lead people` },
          { text: `Because he was drafted`, why: `He resigned a good job to join.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The two dads.`,
        template: `Job [[1]] meant everything to my educated dad. [[2]] meant everything to my rich dad.`,
        blanks: [[`security`], [`learning`]],
        distractors: [`money`, `luck`],
      },
      {
        kind: `orderLines`,
        prompt: `Robert's path, in order.`,
        lines: [`Rich dad's companies`, `Merchant marine`, `Standard Oil`, `Marine Corps`, `Xerox`, `His own company`],
      },
      {
        kind: `findBug`,
        prompt: `Lee, 24, picks a job. Which reason is poor dad's thinking?`,
        lines: [`This role will teach me to sell.`, `This one has the best pension, so I'll stay forever.`, `This one lets me see how a business really runs.`],
        bug: 1,
        fix: `Which role will teach me the most?`,
        explanation: `Choosing for security alone is poor dad's way. Rich dad chose for learning.`,
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad think it best to go broke before 30?`,
        options: [
          { text: `It builds character`, why: `He said you have time to recover.` },
          { text: `Banks prefer it`, why: `No.` },
          { text: `You still have time to recover` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Choosing work for earning, or for learning?`,
        groups: [`For earning`, `For learning`],
        items: [
          { text: `Stay because the pay is a bit higher`, group: 0 },
          { text: `Move to learn leadership`, group: 1 },
          { text: `Stay for the pension`, group: 0 },
          { text: `Take a sales job to beat a fear of rejection`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list the skills your current job is teaching you. Then write the skill you'd want your next job to teach you, even if it pays the same or less.`,
    starters: [`My job is teaching me:...`, `The next skill I want to learn:...`],
  },
  deepen: {
    title: `Grooming`,
    summary: `Rich dad was grooming Mike and Robert to run businesses, Robert says, the way many big companies move bright young graduates from department to department so they understand how everything connects. "In the short term, it may earn you less, but it will pay dividends in the long term."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6: specialization vs "you want to know a little about a lot", schools rewarding people who "study more and more about less and less", working in rich dad's accounting department, as busboy, construction worker, in sales, reservations and marketing, sitting in on meetings, the Merchant Marine Academy (1969) and studying international trade in the Pacific, Standard Oil third mate ($42,000 with overtime, seven months), resigning after six months to join the Marines to learn to lead ("you'll get shot in the back"), Xerox for its sales training, four years until top five, first company in 1977 (nylon-and-Velcro wallets), go broke before 30, "job security meant everything to my educated dad; learning meant everything to my rich dad", grooming. Retold in our own words.`,
};

export default lesson;

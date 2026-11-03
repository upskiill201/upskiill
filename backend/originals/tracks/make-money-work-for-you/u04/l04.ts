import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 4 — the real assets list. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Real Assets`,
  summary: `So what should you actually buy? Robert gives a short list of what he calls real assets. The first item has a rule attached that most small business owners break: if you have to work there, it isn't a business.`,
  minutes: 12,
  outcomes: [
    `Name the categories of real assets in Robert's list`,
    `Explain why a business you must work in is a job`,
    `Test any purchase against the list`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Robert's list of real assets`,
      text: `Businesses that do not require my presence. Stocks. Bonds. Income-generating real estate. Notes (IOUs). Royalties from intellectual property such as music, scripts and patents. Anything else that has value, produces income or appreciates, and has a ready market.`,
      hotspots: [
        { phrase: `Businesses that do not require my presence`, note: `"I own them, but they are managed or run by other people. If I have to work there, it's not a business. It becomes my job."` },
        { phrase: `Income-generating real estate`, note: `Not the house you live in: property that brings in more than it costs. Robert's personal favourite.` },
        { phrase: `Notes (IOUs)`, note: `A promise from someone to pay you, with interest. In Chapter 7 you'll see Robert create one by selling a house.` },
        { phrase: `Royalties from intellectual property`, note: `Make it once, get paid every time it's used: songs, books, scripts, patents.` },
        { phrase: `has a ready market`, note: `You can sell it when you need to. A rare stamp nobody wants to buy doesn't count.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `If you have to work there, it's not a business. It's your job.`,
    },
  ],
  apply: {
    scenario: `Real assets.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `On Robert's real-asset list, or not?`,
        groups: [`Real asset`, `Not on the list`],
        items: [
          { text: `A laundrette run by a manager`, group: 0 },
          { text: `A shop where you work the till all day`, group: 1 },
          { text: `Royalties from a patent`, group: 0 },
          { text: `A new sofa`, group: 1 },
          { text: `Bonds paying interest`, group: 0 },
          { text: `An IOU paying you interest`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `When is a business NOT a real asset, by Robert's rule?`,
        options: [
          { text: `When it's small`, why: `Size isn't the test.` },
          { text: `When you have to work there yourself` },
          { text: `When it's new`, why: `Age isn't the test.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's rule.`,
        template: `If I have to work there, it's not a business. It becomes my [[1]].`,
        blanks: [[`job`]],
        distractors: [`hobby`, `asset`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each asset to how it pays you.`,
        pairs: [
          [`Stocks`, `Dividends`],
          [`Bonds`, `Interest`],
          [`Rental property`, `Rent`],
          [`A song you wrote`, `Royalties`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `What does Robert call an IOU on his list? (one word)`,
        answers: [`notes`, `note`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `What's the last item on Robert's list?`,
        options: [
          { text: `Anything that has value, produces income or appreciates, and has a ready market` },
          { text: `Gold coins`, why: `Not named on its own; it falls under the last item if it fits.` },
          { text: `Your home`, why: `Not on the list.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Mo lists his business assets. Which isn't a real asset by Robert's rule?`,
        lines: [`Two vending machines restocked by a service`, `My barber shop, where I cut hair 50 hours a week`, `A share in a storage business run by its manager`],
        bug: 1,
        fix: `Hire barbers and step back, so it runs without me.`,
        explanation: `If the shop closes the day Mo stops cutting hair, it's his job, not his business.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the test.`,
        tiles: [`Does`, `it`, `run`, `without`, `me?`],
        distractors: [`cost`],
      },
      {
        kind: `mcq`,
        prompt: `Why does "has a ready market" matter?`,
        options: [
          { text: `It means it's popular on social media`, why: `It's about being able to sell.` },
          { text: `It means the price only goes up`, why: `Nothing only goes up.` },
          { text: `You can sell it when you need to` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Turning a job-business into a real asset.`,
        lines: [`You do all the work`, `Write down how it's done`, `Hire and train someone`, `It runs without you`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick the asset type from Robert's list that interests you most. Write why, and one thing you'd need to learn before buying your first one.`,
    starters: [`The asset type that interests me most:...`, `Why:...`, `What I'd need to learn first:...`],
  },
  deepen: {
    title: `Start before you leave home`,
    summary: `Robert urges parents to teach their kids the difference between an asset and a liability, and to help them start an asset column before they leave home, marry, buy a house and have kids. Too many young couples, he says, trap themselves into a lifestyle that keeps them in debt for most of their working years.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3: the list of real assets (businesses that do not require my presence, "if I have to work there, it's not a business, it becomes my job", stocks, bonds, income-generating real estate, notes/IOUs, royalties from intellectual property, anything else that has value, produces income or appreciates and has a ready market), teaching children before they leave home. Retold in our own words.`,
};

export default lesson;

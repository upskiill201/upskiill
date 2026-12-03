import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 9 (Pressure) — the picnic-table test in a grown-up life: a big offer that would tie you to the wheel. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `The Offer`,
  summary: `Rich dad tested two boys with an ice cream and a climbing pay offer. Life tests adults the same way, with bigger numbers. Here's your picnic table: a promotion with a fat raise, and a catch.`,
  minutes: 13,
  outcomes: [
    `Run a big offer through the statement before saying yes`,
    `Separate the pull of the number from the long-term result`,
    `Plan a raise so it builds something that pays you`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's picnic table`,
      owner: `Maya, 32, sales coordinator`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3600 },
        { section: `expenses`, label: `Rent`, amount: 1400 },
        { section: `expenses`, label: `Food and bills`, amount: 950 },
        { section: `expenses`, label: `Transport`, amount: 250 },
        { section: `expenses`, label: `Subscriptions and eating out`, amount: 500 },
        { section: `assets`, label: `Savings`, amount: 2000 },
      ],
      moves: [
        {
          prompt: `Maya's boss offers her a regional manager job: +$1,200 a month after tax. The catch: 60-hour weeks and a three-year contract. Her heart is racing. What does she do first?`,
          options: [
            { text: `Say yes on the spot`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 1200 }], note: `The emotion answered. Rich dad's boys stayed quiet at $2 and $5. Let's see where the yes leads anyway.` },
            { text: `Ask for a day, and admit to herself how badly she wants it`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 1200 }], note: `That's the picnic table. She feels the pull, tells herself the truth, and thinks. She takes the job, but with a plan.`, best: true },
          ],
        },
        {
          prompt: `Sixty-hour weeks. No time to cook, no energy at weekends. What happens to the extra money?`,
          options: [
            { text: `Takeaways, a cleaner, a nicer flat "because I deserve it"`, changes: [{ section: `expenses`, label: `Subscriptions and eating out`, amount: 500 }, { section: `expenses`, label: `Rent`, amount: 500 }, { section: `expenses`, label: `Cleaner`, amount: 200 }], note: `Every extra dollar found a new home in expenses. Three years of her life, and her cash flow is where it started.` },
            { text: `Keep life as it is and send $1,000 a month to building an asset`, changes: [{ section: `assets`, label: `Building an asset`, amount: 1000 }], note: `Now the raise has a job: buying something that will pay her. That's using desire, not being used by it.`, best: true },
          ],
        },
        {
          prompt: `A year later, the money she set aside buys a small asset that pays her $150 a month. Is that worth anything next to a $1,200 raise?`,
          options: [
            { text: `No: $150 is tiny`, changes: [{ section: `income`, label: `Income from her asset`, amount: 150, passive: true }], note: `Look at the top right box. It's the first number on this statement that doesn't need her 60 hours. The comic library started at $9.50 a week.` },
            { text: `Yes: it's the first money that works without her`, changes: [{ section: `income`, label: `Income from her asset`, amount: 150, passive: true }], note: `Exactly. The raise stops the day the contract ends. The $150 keeps coming, and it can grow every time she adds to it.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Before saying yes to any offer, ask: where will this money go every month, and will any of it end up working for me?`,
    },
  ],
  apply: {
    scenario: `Big offers, under pressure.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What made Maya's raise different on the best path?`,
        options: [
          { text: `It was bigger`, why: `It was the same raise on both paths.` },
          { text: `It went into something that pays her, not into new expenses` },
          { text: `She negotiated more holiday`, why: `The difference was where the money went.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Where should a raise go first?`,
        groups: [`Keeps you on the wheel`, `Gets money working`],
        items: [
          { text: `A nicer flat`, group: 0 },
          { text: `Buying an asset that pays monthly`, group: 1 },
          { text: `A car upgrade on finance`, group: 0 },
          { text: `Learning a skill that leads to an asset`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on picnic-table moments.`,
        template: `By not giving in to your emotions, you were able to delay your [[1]] and [[2]].`,
        blanks: [[`reactions`], [`think`]],
        distractors: [`spending`, `quit`],
      },
      {
        kind: `typeAnswer`,
        prompt: `On Maya's statement, how many dollars a month were working for her at the end? (a number)`,
        answers: [`150`, `$150`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Tom's plan for his promotion. Which step undoes the rest?`,
        lines: [`Take a day before answering.`, `Move to a bigger flat the first month.`, `Put most of the raise into an asset.`],
        bug: 1,
        fix: `Keep my costs the same for the first year.`,
        explanation: `A bigger flat locks in a bigger monthly cost before anything is working for him.`,
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert go quiet when rich dad offered $5 an hour?`,
        options: [
          { text: `The offer was so big it was ridiculous, and the temptation disappeared` },
          { text: `He didn't hear it`, why: `He heard every word.` },
          { text: `He'd decided to quit`, why: `He kept learning.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Handling a big offer, rich dad's way.`,
        lines: [`Feel the pull`, `Admit it to yourself`, `Ask where the money will go`, `Decide`, `Give the extra a job`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question to ask about any raise.`,
        tiles: [`Will`, `any`, `of`, `this`, `end`, `up`, `working`, `for`, `me?`],
        distractors: [`spending`],
      },
      {
        kind: `mcq`,
        prompt: `A friend says: "If I earned $10,000 more, my money worries would be over." What would rich dad say?`,
        options: [
          { text: `"Probably true."`, why: `He watched the opposite happen to his own employees.` },
          { text: `"Then work harder."`, why: `Working harder for more pay is the wheel.` },
          { text: `"Most people, given more money, only get into more debt."` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each choice to where it leads.`,
        pairs: [
          [`Yes on the spot`, `Emotion decides`],
          [`A day to think`, `Head decides`],
          [`Raise into new expenses`, `Same cash flow, more hours`],
          [`Raise into an asset`, `Money working for you`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: imagine you got a 10% raise tomorrow. Write exactly where each part would go, and how much would end up working for you.`,
    starters: [`A 10% raise for me is about... a month`, `It would go to...`, `The part that would work for me:...`],
  },
  deepen: {
    title: `Not a cruel lesson`,
    summary: `"I've been a little cruel today," rich dad admitted at the picnic table. "But I want you to always remember this talk. I want you to always think of Mrs. Martin. And always remember that donkey." To live by the size of your paycheck, he said, is not really living. Robert said he didn't understand all of it that day, but the words kept teaching him for years.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 1: the picnic-table offers, "by not giving in to your emotions, you were able to delay your reactions and think", "most people, given more money, only get into more debt", "I've been a little cruel today… remember Mrs. Martin… that donkey", "to live a life dictated by the size of a paycheck is not really living". Maya's promotion is our modern pressure scenario. Retold in our own words.`,
};

export default lesson;

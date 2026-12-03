import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 10 (Unit Challenge) — one month, each obstacle once; all of Chapter 9. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: The Obstacle Month`,
  summary: `One month, and each of the five obstacles shows up once: a loss, a doom-monger, a busy excuse, a tempting dip into savings, and a know-it-all voice in your own head. Beat them and watch your Freedom Days.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Recognise each of the five obstacles when it shows up`,
    `Beat each one with its rich-dad answer`,
    `Update your Freedom Days`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The obstacle month`,
      owner: `You, building your asset column`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4000 },
        { section: `income`, label: `Asset income`, amount: 300, passive: true },
        { section: `expenses`, label: `Living costs`, amount: 3400 },
        { section: `assets`, label: `Asset column`, amount: 22000 },
      ],
      moves: [
        {
          prompt: `Fear. A small share you bought falls, and you lose $500. What now?`,
          options: [
            { text: `Sell everything: never again`, changes: [{ section: `assets`, label: `Asset column`, amount: -22000 }, { section: `income`, label: `Asset income`, amount: -300 }], note: `Failure defeated you. "People are so afraid of losing that they lose."` },
            { text: `"Remember the Alamo." Learn from it and keep going`, changes: [{ section: `assets`, label: `Asset column`, amount: -500 }], note: `Failure inspires winners. You hate it, and it makes you sharper.`, best: true },
          ],
        },
        {
          prompt: `Cynicism. A headline says "PROPERTY CRASH COMING". Your brother-in-law, who's never invested, says sell your rental share.`,
          options: [
            { text: `Sell: he sounds sure`, changes: [{ section: `assets`, label: `Asset column`, amount: -8000 }, { section: `income`, label: `Asset income`, amount: -100 }], note: `Richard from Boston all over again. Noise from someone who's never done it.` },
            { text: `Ask "Have you done this?", then check the rents yourself`, changes: [], note: `Cynics criticise, winners analyse. Rents look fine. You stay in, and you start looking for bargains.`, best: true },
          ],
        },
        {
          prompt: `Laziness. It's your Sunday statement review. There's a big match on and you've had a long week.`,
          options: [
            { text: `"Too busy this week."`, changes: [], note: `Laziness by staying busy. Next week will also be busy.` },
            { text: `Tune in to WII-FM, spend 30 minutes, then watch the match`, changes: [{ section: `expenses`, label: `Living costs`, amount: -100 }], note: `What's in it for you? You find a $100 subscription you'd forgotten, and cancel it.`, best: true },
          ],
        },
        {
          prompt: `Bad habits. The car needs $600 of repairs. You've already paid yourself first this month. Your investments have $600 in them, sitting right there.`,
          options: [
            { text: `Dip into the asset column`, changes: [{ section: `assets`, label: `Asset column`, amount: -600 }], note: `"Dipping into savings." Fort Assets falls to a car repair.` },
            { text: `Let the pressure build: sell your old bike and do two weekend jobs`, changes: [], note: `You defended Fort Assets, paid the bill, and found $600 you didn't know you could make.`, best: true },
          ],
        },
        {
          prompt: `Arrogance. A friend offers a deal you don't really understand. You've done well lately. "I know how this works," says a voice in your head.`,
          options: [
            { text: `Trust the voice and invest`, changes: [{ section: `assets`, label: `Asset column`, amount: -2000 }], note: `"Every time I have been arrogant, I have lost money."` },
            { text: `Admit you don't understand it, and find someone who does first`, changes: [], note: `What you don't know loses you money. Two ears, one mouth.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 9 in one line: fear, cynicism, laziness, bad habits and arrogance stop more people than ignorance does. Now you know their names.`,
    },
  ],
  apply: {
    scenario: `Chapter 9 challenge.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each obstacle to its cure.`,
        pairs: [
          [`Fear`, `Failure inspires winners`],
          [`Cynicism`, `Analyse, don't criticise`],
          [`Laziness`, `A little greed`],
          [`Bad habits`, `Pay yourself first`],
          [`Arrogance`, `Find an expert or a book`],
        ],
      },
      {
        kind: `orderLines`,
        prompt: `The five obstacles, in Robert's order.`,
        lines: [`Fear`, `Cynicism`, `Laziness`, `Bad habits`, `Arrogance`],
      },
      {
        kind: `mcq`,
        prompt: `Who was turned down 1,009 times?`,
        options: [
          { text: `Colonel Sanders` },
          { text: `Ray Kroc`, why: `He's the real estate lesson.` },
          { text: `Alexander Graham Bell`, why: `Western Union said no once.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Two rich dad lines.`,
        template: `Guilt is worse than [[1]]. Busy people are often the most [[2]].`,
        blanks: [[`greed`], [`lazy`]],
        distractors: [`fear`, `rich`],
      },
      {
        kind: `sortGroups`,
        prompt: `Which obstacle is this?`,
        groups: [`Fear`, `Bad habits`],
        items: [
          { text: `Won't invest in case of loss`, group: 0 },
          { text: `Dips into savings every month`, group: 1 },
          { text: `Plays not to lose`, group: 0 },
          { text: `Pays everyone else first`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Assets pay $400 a month. Expenses are $3,000. Freedom Days in a 30-day month? (a number)`,
        answers: [`4`, `four`],
        placeholder: `Days`,
      },
      {
        kind: `mcq`,
        prompt: `Robert's rule number one in paying yourself first?`,
        options: [
          { text: `Skip your bills`, why: `He pays his bills.` },
          { text: `Don't get into consumer debt in the first place` },
          { text: `Borrow more`, why: `The opposite.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 9 is wrong?`,
        lines: [`Rich people have also lost money.`, `Doubt is free, so listen to everyone.`, `FOCUS means follow one course until successful.`],
        bug: 1,
        fix: `Doubt is expensive.`,
        explanation: `Richard's doubt cost him a chance at freedom.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the secret of winners.`,
        tiles: [`Failure`, `inspires`, `winners.`, `Failure`, `defeats`, `losers.`],
      },
      {
        kind: `mcq`,
        prompt: `Robert's friend "Chicken Little" read oil stats and complained. What did Robert do?`,
        options: [
          { text: `Complained too`, why: `He analysed.` },
          { text: `Sold his car`, why: `He bought shares.` },
          { text: `Bought an undervalued oil company's shares` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Which obstacle is this?`,
        groups: [`Laziness`, `Arrogance`],
        items: [
          { text: `"Too busy to check my numbers."`, group: 0 },
          { text: `"I don't need to read that; I know this stuff."`, group: 1 },
          { text: `"I'll look at it next month."`, group: 0 },
          { text: `Arguing instead of asking`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Which is the common thread Robert sees in all five obstacles?`,
        options: [
          { text: `They're about lack of money`, why: `You can have money and still be stuck.` },
          { text: `They're inside you, not in the economy, and financially literate people still get stuck on them` },
          { text: `They only affect the poor`, why: `Rich people fear too.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: which of the five obstacles stops you most? Write what you'll do next time it shows up. Then update your statement and Freedom Days.`,
    starters: [`The obstacle that stops me most:...`, `Next time it shows up, I'll...`, `My Freedom Days today: ...`],
  },
  deepen: {
    title: `Next: wake your financial genius`,
    summary: `One chapter left. Robert says each of us has a financial genius, lying asleep because our culture taught us that money is the root of all evil. Chapter 10 is his ten steps to wake it up, and your plan for what comes after this course.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Obstacles (whole chapter): fear and the Alamo, FOCUS, Chicken Little and Richard, criticise vs analyse, Colonel Sanders, laziness by staying busy, a little greed, pay yourself first and dipping into savings, arrogance. The month is our challenge scenario. Retold in our own words.`,
};

export default lesson;

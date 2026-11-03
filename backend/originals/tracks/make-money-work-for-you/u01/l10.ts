import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 10 (Unit Challenge) — a month of fear and desire, with doodad cards; all of Chapter 1. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: The Trap Test`,
  summary: `One month. A scary email, a payday, a shiny thing in a shop window, and a chance nobody else spotted. Every lesson from Chapter 1 shows up once. Play it, then see where your money ended up.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every Chapter 1 lesson in one month of choices`,
    `Spot fear and desire before they decide for you`,
    `Find one opportunity others walked past`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Your month`,
      owner: `You, in a job you don't love`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3000 },
        { section: `expenses`, label: `Rent`, amount: 1200 },
        { section: `expenses`, label: `Food and bills`, amount: 900 },
        { section: `expenses`, label: `Phone and subscriptions`, amount: 150 },
        { section: `expenses`, label: `Fun money`, amount: 400 },
        { section: `assets`, label: `Savings`, amount: 1500 },
      ],
      moves: [
        {
          prompt: `Week 1. An email: "restructuring" at work. Fear wakes you at 3 a.m. What do you do?`,
          options: [
            { text: `Panic-apply for any job that pays $100 more`, changes: [], note: `Fear thinking. A different job with the same wheel. Rich dad: a job is a short-term fix for a long-term problem.` },
            { text: `Admit the fear, then ask: "Is there something I'm missing here?"`, changes: [], note: `Observer, not reactor. Now you can think.`, best: true },
          ],
        },
        {
          prompt: `Week 2. Doodad card! A new phone you don't need, $1,200, "only $50 a month". Your friends all have it.`,
          options: [
            { text: `Sign up: it's only $50 a month`, changes: [{ section: `expenses`, label: `Phone plan`, amount: 50 }, { section: `liabilities`, label: `Phone contract`, amount: 1200 }], note: `A carrot. Fifty dollars out every month for two years, and a new liability.` },
            { text: `"How can I afford it?" Not yet: first something has to pay for it`, changes: [], note: `That's rich dad's question used properly. Not "I can't", but "not until an asset pays for it".`, best: true },
          ],
        },
        {
          prompt: `Week 3. The neighbourhood bakery is selling its old display fridges cheap, and three new market stalls nearby need them. Most people walk past.`,
          options: [
            { text: `Walk past: not my business`, changes: [], note: `That's what Mrs. Martin's customers did with the comics.` },
            { text: `Buy one with savings and rent it to a stall for $60 a month`, changes: [{ section: `assets`, label: `Savings`, amount: -400 }, { section: `assets`, label: `Fridge rented to a stall`, amount: 400 }, { section: `income`, label: `Fridge rent`, amount: 60, passive: true }], note: `Seeing what others miss. Small, but it pays you whether you're at work or asleep.`, best: true },
          ],
        },
        {
          prompt: `Week 4. Restructuring is over, and you got a $300 raise. Desire is calling.`,
          options: [
            { text: `Spend it: you survived a stressful month`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 300 }, { section: `expenses`, label: `Fun money`, amount: 300 }], note: `Cash flow didn't move. More money, same trap.` },
            { text: `Keep fun money the same and save the raise for the next asset`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 300 }, { section: `assets`, label: `Savings`, amount: 300 }], note: `Your raise now has a job. Look at the top right box: that number is the beginning of the way out.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 1 in one line: the poor and the middle class work for money; the rich have money work for them. Fear and desire decide for you unless you decide first.`,
    },
  ],
  apply: {
    scenario: `Chapter 1 challenge: the ten-cent job to the trap test.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Robert's first months with rich dad, in order.`,
        lines: [`Lead nickels`, `Ten cents an hour`, `Waiting in line`, `Working for free`, `The picnic-table offers`, `The comic library`],
      },
      {
        kind: `mcq`,
        prompt: `Which story opened this course?`,
        options: [
          { text: `Ray Kroc and the hamburgers`, why: `That's coming in Chapter 4.` },
          { text: `Two boys melting toothpaste tubes into lead nickels` },
          { text: `A woman with a boat`, why: `That's in Chapter 6.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Which dad?`,
        groups: [`Poor dad`, `Rich dad`],
        items: [
          { text: `"Use your head, son."`, group: 0 },
          { text: `"I am teaching you."`, group: 1 },
          { text: `"I'm not interested in money."`, group: 0 },
          { text: `"Money is power."`, group: 1 },
          { text: `"Get a safe, secure job with good benefits."`, group: 0 },
          { text: `"A job is a short-term solution to a long-term problem."`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The Rat Race.`,
        template: `Get up, go to [[1]], pay [[2]].`,
        blanks: [[`work`], [`bills`]],
        distractors: [`school`, `yourself`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each picture to its idea.`,
        pairs: [
          [`The donkey and the carrot`, `Chasing what desire wants`],
          [`The briar patch`, `Facing your own fear and greed`],
          [`The comic library`, `Money working without you`],
          [`Mrs. Martin`, `Hard work for little money`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `In your month, why did the phone matter more than its $50?`,
        options: [
          { text: `It was the wrong brand`, why: `It's about the arrows, not the brand.` },
          { text: `It added a monthly expense and a liability before anything paid for it` },
          { text: `Phones are always bad`, why: `Rich dad bought luxuries, just last.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `What did rich dad tap on Robert's head and say would solve the problem? (one word: "this stuff between your ______")`,
        answers: [`ears`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Lena's lessons from Chapter 1. Which one is wrong?`,
        lines: [`Notice when fear or desire is making a money decision.`, `The way out is a big enough raise.`, `Look for money that comes in without my hours.`],
        bug: 1,
        fix: `The way out is money working for me.`,
        explanation: `Poor dad earned a lot and still struggled. A raise is still money for time.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question that switches your brain on.`,
        tiles: [`How`, `can`, `I`, `afford`, `it?`],
        distractors: [`can't`],
      },
      {
        kind: `mcq`,
        prompt: `What is the main cause of money struggle, according to rich dad?`,
        options: [
          { text: `The economy`, why: `He said not the economy.` },
          { text: `The government`, why: `He said not the government.` },
          { text: `Fear and ignorance` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Emotion thinking or head thinking?`,
        groups: [`Emotion`, `Head`],
        items: [
          { text: `"I like this job because it's secure."`, group: 0 },
          { text: `"Is working harder the best solution here?"`, group: 1 },
          { text: `"I deserve this, so I'll buy it."`, group: 0 },
          { text: `"What is this push teaching me?"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A colleague says: "Rich people are just greedy, that's how they got rich." Which reply is closest to Chapter 1?`,
        options: [
          { text: `"You're right, money is the root of all evil."`, why: `That's poor dad's line.` },
          { text: `"Maybe. But what could we learn from how they made their money work?"` },
          { text: `"You're just jealous."`, why: `Arguing back is reacting, not thinking.` },
        ],
        answer: 1,
        explanation: `Rich dad turned "you're a crook" into a lesson. Asking what you can learn keeps your head in charge.`,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: look back at your money moves from this chapter. Which feeling runs your money more, fear or desire? Then write your "money working for me" number today, even if it's $0. We'll come back to it at the end of every chapter.`,
    starters: [`The feeling that runs my money more is...`, `Money working for me today: $...`, `One thing I'll do differently:...`],
  },
  deepen: {
    title: `Next: read the numbers`,
    summary: `Rich dad's empire is now run by Mike, and Robert retired at 47. Both say it was because rich dad poured a strong foundation when they were boys. Chapter 2 is that foundation: simple drawings, an income statement and a balance sheet, and the one rule he said is all you need to know.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Introduction and Lesson 1 (whole chapter): lead nickels, ten cents, waiting in line, working for free, the picnic table, the comic library, fear and desire, the donkey, the briar patch, "this stuff between your ears", fear and ignorance as the cause. The month and its doodad card (the term is from the book's CASHFLOW game) are our challenge scenario. Retold in our own words.`,
};

export default lesson;

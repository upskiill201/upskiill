import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 8 — obstacle 4, bad habits: pay yourself first, Fort Assets, the 98-pound weakling. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Pay Yourself First`,
  summary: `Both dads paid their bills on time. One paid his bills first; the other paid them last, even when short. Rich dad said that single habit explains why one got weaker and one got stronger. His reason is not what you'd expect.`,
  minutes: 14,
  outcomes: [
    `Explain rich dad's reason for paying himself first`,
    `Set up a pay-yourself-first plan`,
    `Use his two rules for doing it`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The same paycheck, two habits`,
      owner: `Two people, same salary`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4000 },
      ],
      moves: [
        {
          prompt: `Payday. Rent, food, bills and cards total about $3,800. Who gets paid first?`,
          options: [
            { text: `Everyone else: rent, cards, bills, then me with what's left`, changes: [{ section: `expenses`, label: `Rent, food, bills and cards`, amount: 3800 }, { section: `expenses`, label: `Little extras`, amount: 200 }], note: `Poor dad's habit. There was rarely anything left, so the asset column stayed empty. Who complains if you don't pay yourself? Nobody.` },
            { text: `Me first: $400 into the asset column, before anything else`, changes: [{ section: `assets`, label: `Asset column (paid first)`, amount: 400 }, { section: `expenses`, label: `Rent, food, bills and cards`, amount: 3600 }], note: `Rich dad's habit. Now $3,600 has to cover $3,800 of habits. That pressure is the point.`, best: true },
          ],
        },
        {
          prompt: `Say you paid yourself first and you're $200 short for the month. Bills are shouting. What does rich dad do?`,
          options: [
            { text: `Take it back out of the asset column`, changes: [{ section: `assets`, label: `Asset column (paid first)`, amount: -200 }], note: `"Dipping into savings": rich dad's name for a poor habit. Fort Assets just lost a soldier.` },
            { text: `Use the pressure to make $200 more, and still pay the bills`, changes: [{ section: `income`, label: `Weekend work`, amount: 200 }], note: `"The pressure to pay becomes my motivation. I've worked extra jobs, started other companies, anything." It makes you stronger and smarter.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `Why first?`,
      html:
        `<p>"Who do you think will complain louder if I don't pay them: me, or my creditors?" rich dad asked. Pay yourself last, and you feel no pressure, and you stay broke. Pay yourself first, and the pressure of the bills forces you to find more income. <strong>"It's like going to the gym: the more I work my mental money muscles out, the stronger I get."</strong> People who don't, he said, are the 98-pound weakling having sand kicked in his face by every bully.</p>` +
        `<p>"Of course" he paid his bills: "I firmly believe in paying my bills on time. I just pay myself first." And Robert says he isn't telling you to be irresponsible. His two rules:</p>` +
        `<p><strong>1. Don't get into large debt positions you have to pay for.</strong> Keep expenses low; build assets first, then buy the big house or nice car. His rule number one is no consumer debt in the first place.</p>` +
        `<p><strong>2. When you come up short, let the pressure build and don't dip into your savings or investments.</strong> Use it to come up with new ways of making money, then pay your bills.</p>`,
    },
  ],
  apply: {
    scenario: `Pay yourself first.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why did rich dad pay himself first, even when short?`,
        options: [
          { text: `The pressure to pay the bills forced him to find more income` },
          { text: `He didn't plan to pay bills at all`, why: `"I firmly believe in paying my bills on time."` },
          { text: `His accountant told him to`, why: `His accountants panicked.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's rule.`,
        tiles: [`I`, `just`, `pay`, `myself`, `first.`],
        distractors: [`last.`],
      },
      {
        kind: `sortGroups`,
        prompt: `Good habit or bad habit, by this lesson?`,
        groups: [`Bad habit`, `Good habit`],
        items: [
          { text: `Dipping into savings to pay a card`, group: 0 },
          { text: `Sending money to assets the day you're paid`, group: 1 },
          { text: `Paying yourself with whatever's left`, group: 0 },
          { text: `Taking extra work when you come up short`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's two rules.`,
        template: `1. Don't get into large [[1]] positions. 2. When you come up short, don't dip into your [[2]].`,
        blanks: [[`debt`], [`savings`, `investments`]],
        distractors: [`job`, `salary`],
      },
      {
        kind: `mcq`,
        prompt: `What's a common bad habit rich dad called out?`,
        options: [
          { text: `Investing too early`, why: `He said dipping into savings.` },
          { text: `"Dipping into savings"` },
          { text: `Paying bills on time`, why: `He believed in that.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `Rich dad compared people pushed around by creditors to the how-many-pound weakling? (a number)`,
        answers: [`98`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Ella's plan. Which step misunderstands the rule?`,
        lines: [`Move 10% to my asset column on payday.`, `Then skip the electricity bill so I don't have to work harder.`, `If I'm short, find extra income to cover the bills.`],
        bug: 1,
        fix: `Pay every bill, using the pressure to earn more.`,
        explanation: `Rich dad paid his bills. The pressure is meant to make you earn more, not skip them.`,
      },
      {
        kind: `orderLines`,
        prompt: `Payday, rich dad's way.`,
        lines: [`Money arrives`, `Pay your asset column`, `Pay the bills`, `If short, find more income`, `Never dip into the column`],
      },
      {
        kind: `mcq`,
        prompt: `What did Robert call defending his assets when his bookkeeper panicked?`,
        options: [
          { text: `Plan B`, why: `He used a military picture.` },
          { text: `Going to war`, why: `Close, but he named the fort.` },
          { text: `Defending Fort Assets` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each habit to its result.`,
        pairs: [
          [`Paying yourself last`, `No pressure, no assets`],
          [`Paying yourself first`, `Pressure that builds money muscles`],
          [`Dipping into savings`, `Weakens Fort Assets`],
          [`No consumer debt`, `Only small bills to worry about`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick a percentage (even 5%) and set up an automatic transfer to your asset column on payday. Write the amount, the day, and where it goes.`,
    starters: [`I'll pay myself first: $... every...`, `It goes to...`, `If I come up short, I'll...`],
  },
  deepen: {
    title: `Our lives reflect our habits`,
    summary: `"Our lives are a reflection of our habits more than our education," Robert says. A friend wished he had Arnold Schwarzenegger's body. Another said he'd heard Arnold worked out almost every day. "Nah," said the group cynic. "He was born that way. Let's get some beers." Robert took "pay yourself first" from George Clason's The Richest Man in Babylon, and says millions repeat it while few do it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Bad Habits and Getting Started step 5: "our lives are a reflection of our habits", the Schwarzenegger conversation, poor dad paying everyone first and rich dad paying himself first ("I firmly believe in paying my bills on time; I just pay myself first"), "who do you think will complain louder", pressure as motivation, mental money muscles, the 98-pound weakling, the two rules (no large debt, don't dip into savings), no consumer debt as rule number one, "dipping into savings", Fort Assets, bookkeeper screaming, The Richest Man in Babylon, "I am not saying be irresponsible". The statement numbers are our worked example. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 3 — the two kinds of investor: buy it packaged, or build it from parts. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Two Kinds of Investor`,
  summary: `Some people buy a computer off the shelf. Others buy parts and build one. Robert says investors split the same way, and rich dad wanted the boys to be the second kind, the one who builds deals instead of buying them.`,
  minutes: 12,
  outcomes: [
    `Describe the two kinds of investor`,
    `Name the three skills of the second kind`,
    `Explain "investing is not buying, it's knowing"`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Off the shelf, or built from parts`,
      before: {
        label: `Type 1: buys packaged investments`,
        text: `Calls a broker, estate agent or financial planner and buys something ready-made: a fund, a stock, a bond. Clean and simple, like buying a computer off the shelf.`,
      },
      after: {
        label: `Type 2: creates investments`,
        text: `Puts a deal together from pieces, the way someone builds a computer from components. Sometimes it takes years. Sometimes the pieces never come together. This is where the huge wins live, and some huge losses.`,
      },
      notes: [
        `Rich dad encouraged Robert to be the second type: the more professional investor.`,
        `If you don't want to learn the skills, Robert says, being a type-one investor is highly recommended.`,
      ],
    },
    {
      kind: `reading`,
      title: `Three skills`,
      html:
        `<p>To be the second type, Robert says you need three main skills:</p>` +
        `<p><strong>1. Find an opportunity everyone else missed.</strong> See with your mind what others miss with their eyes.</p>` +
        `<p><strong>2. Raise money.</strong> The average person only goes to the bank. There are many other ways.</p>` +
        `<p><strong>3. Organise smart people.</strong> Work with, or hire, people more intelligent than you, and choose your advisers wisely.</p>` +
        `<p>The next lessons take each skill in turn. Robert's summary: <strong>"Investing is not buying. It's more a case of knowing."</strong></p>`,
    },
  ],
  apply: {
    scenario: `Two kinds of investor.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each investor to the computer comparison.`,
        pairs: [
          [`Type 1`, `Buys a computer off the shelf`],
          [`Type 2`, `Builds one from components`],
          [`Not investing yet`, `No computer at all`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Type 1 or type 2?`,
        groups: [`Type 1 (packaged)`, `Type 2 (creates)`],
        items: [
          { text: `Buys a fund through a planner`, group: 0 },
          { text: `Finds a bargain, finances it creatively, sells on terms`, group: 1 },
          { text: `Buys a bond from a broker`, group: 0 },
          { text: `Puts a partner and a property together into one deal`, group: 1 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `The three skills of the type-2 investor, in Robert's order.`,
        lines: [`Find an opportunity others missed`, `Raise money`, `Organise smart people`],
      },
      {
        kind: `mcq`,
        prompt: `Which type did rich dad want Robert to be?`,
        options: [
          { text: `Type 1`, why: `He wanted him to create investments.` },
          { text: `Type 2` },
          { text: `Neither`, why: `He wanted the second type.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's summary.`,
        template: `Investing is not [[1]]. It's more a case of [[2]].`,
        blanks: [[`buying`], [`knowing`]],
        distractors: [`saving`, `luck`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert recommend if you don't want to learn the type-2 skills?`,
        options: [
          { text: `Being a type-1 investor` },
          { text: `Not investing at all`, why: `He recommends type 1.` },
          { text: `Copying a friend's deals`, why: `He said type 1 is highly recommended.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Where does the average person go to raise money, according to Robert? (one word: "the ______")`,
        answers: [`bank`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Kai wants to be a type-2 investor. Which belief will hold him back?`,
        lines: [`I'll learn to spot deals others miss.`, `If the bank says no, the deal is dead.`, `I'll work with people who know more than me.`],
        bug: 1,
        fix: `If the bank says no, I'll find another way to fund it.`,
        explanation: `Raising money beyond the bank is one of the three type-2 skills.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the line.`,
        tiles: [`Investing`, `is`, `not`, `buying.`, `It's`, `knowing.`],
        distractors: [`saving.`],
      },
      {
        kind: `mcq`,
        prompt: `Where do the huge wins (and losses) live, according to Robert?`,
        options: [
          { text: `In packaged funds`, why: `Those are clean and simple.` },
          { text: `In savings accounts`, why: `No.` },
          { text: `In putting the pieces of deals together yourself` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: are you a type-1 or type-2 investor today, or not yet investing? Which of the three type-2 skills would you most like to learn first, and why?`,
    starters: [`Today I'm...`, `The skill I'd learn first:...`, `Why:...`],
  },
  deepen: {
    title: `Your greatest risk`,
    summary: `Robert ends this part of the book with two lines worth remembering: "It is what you know that is your greatest wealth. It is what you do not know that is your greatest risk." There's always risk, he says, so learn to manage risk instead of avoiding it. You'll see that idea again in the Checkpoint.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: two kinds of investors (packaged investments like buying a computer off the shelf; creating investments like assembling components), rich dad encouraging the second type, huge wins and losses, the three skills (find an opportunity everyone else missed, raise money, organize smart people), "investing is not buying, it's more a case of knowing", type one highly recommended if you don't want to learn the skills, "what you know is your greatest wealth; what you do not know is your greatest risk". Retold in our own words.`,
};

export default lesson;

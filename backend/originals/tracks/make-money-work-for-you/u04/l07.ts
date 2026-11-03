import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 7 — keep your day job: why Robert doesn't push people to start companies. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Keep Your Day Job`,
  summary: `You might expect a man who loves starting companies to tell everyone to quit and start one. Robert says the opposite. Here's what he did instead for years, in the Marines and at Xerox, and why it worked.`,
  minutes: 11,
  outcomes: [
    `Explain why Robert says "keep your day job"`,
    `Describe how he built assets while employed`,
    `Plan an asset column alongside a job`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The odds`,
      html:
        `<p>"I don't encourage anyone to start a company unless they really want to." Knowing what he knows about running one, Robert wouldn't wish the job on anyone.</p>` +
        `<p>His numbers: <strong>nine out of ten companies fail within five years.</strong> Of those that survive, nine out of ten of <em>those</em> eventually fail too. So he only recommends it if you really have the desire to own your own company. <strong>"Otherwise, keep your day job and mind your own business."</strong></p>` +
        `<p>That's what he did for years. In the Marine Corps and at Xerox, he kept the job and stayed active in his asset column, trading real estate and small stocks. Rich dad kept stressing financial literacy: the better Robert got at accounting and cash management, the better he got at analysing investments.</p>`,
    },
    {
      kind: `compare`,
      title: `Two ways to build`,
      before: {
        label: `Quit and gamble`,
        text: `Leave the job, put everything into a new company, and hope. If it's one of the nine that fail, there's no salary and no asset column.`,
      },
      after: {
        label: `Keep the job, build the column`,
        text: `Do the job well, keep expenses low, and send money into real assets every month. The salary pays the bills; the assets slowly take over.`,
      },
      notes: [
        `Robert: keep your day job, be a great hardworking employee, but keep building that asset column.`,
      ],
    },
  ],
  apply: {
    scenario: `Keeping the job and minding your own business.`,
    items: [
      {
        kind: `mcq`,
        prompt: `When does Robert recommend starting your own company?`,
        options: [
          { text: `As soon as possible`, why: `He said only if you really want to.` },
          { text: `Only if you really have the desire to own one` },
          { text: `Never`, why: `He started several. He just doesn't push it.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's odds.`,
        template: `Nine out of [[1]] companies fail within [[2]] years.`,
        blanks: [[`ten`, `10`], [`five`, `5`]],
        distractors: [`twenty`, `two`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's advice.`,
        tiles: [`Keep`, `your`, `day`, `job`, `and`, `mind`, `your`, `own`, `business.`],
        distractors: [`quit`],
      },
      {
        kind: `sortGroups`,
        prompt: `Robert's way, or the gamble?`,
        groups: [`Robert's way`, `The gamble`],
        items: [
          { text: `Keep the salary, buy assets monthly`, group: 0 },
          { text: `Quit tomorrow with no plan`, group: 1 },
          { text: `Trade small properties on weekends`, group: 0 },
          { text: `Put all savings into one new venture you don't understand`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Name one organisation Robert worked for while building his asset column. (one or two words)`,
        answers: [`xerox`, `marines`, `marine corps`, `the marine corps`, `the marines`],
        placeholder: `Organisation`,
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad keep stressing accounting and cash management while Robert was employed?`,
        options: [
          { text: `So Robert could become an accountant`, why: `So he could analyse investments.` },
          { text: `So he'd be better at analysing investments and building a company` },
          { text: `So he'd get promoted`, why: `It was for his asset column.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Ella wants freedom. Which step is the gamble Robert warns against?`,
        lines: [`Keep my job and set aside money for assets each month.`, `Quit, max out cards and open a restaurant though I've never run one.`, `Learn to read financial statements first.`],
        bug: 1,
        fix: `Keep my job while I learn and build assets.`,
        explanation: `With nine in ten new companies failing, betting everything with no experience is the riskiest path.`,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's path while employed.`,
        lines: [`Do the job well`, `Keep expenses low`, `Buy small assets`, `Learn from each one`, `Trade up`],
      },
      {
        kind: `mcq`,
        prompt: `Of companies that survive five years, how many eventually fail, according to Robert?`,
        options: [
          { text: `Nine out of ten` },
          { text: `None`, why: `He said most of them.` },
          { text: `Half`, why: `He said nine in ten.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each role to what it gives you.`,
        pairs: [
          [`Your day job`, `Money to pay bills and buy assets`],
          [`Your asset column`, `Income that doesn't need you`],
          [`Financial literacy`, `The skill to judge deals`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your "day job and business" plan for the next 12 months: what you'll keep doing at work, and what you'll add to your asset column each month.`,
    starters: [`At work I'll keep...`, `Each month I'll add $... to my asset column, into...`],
  },
  deepen: {
    title: `A better employee`,
    summary: `Many employers fear that workers who mind their own business will slack off. Robert found the opposite: having his own asset column gave him a purpose. In Chapter 5 you'll see him become one of Xerox's top salespeople precisely because every commission meant more money for his assets.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3: "I don't encourage anyone to start a company unless they really want to", nine out of ten companies fail in five years and nine out of ten survivors eventually fail, "keep your day job and mind your own business", keeping the job in the Marine Corps and at Xerox while trading real estate and small stocks, rich dad stressing accounting and cash management; deepen from Lesson 4 (a better employee). Retold in our own words.`,
};

export default lesson;

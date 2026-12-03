import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 5 (Checkpoint) — a corporation is a file folder; protection from lawsuits; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: The File Folder`,
  summary: `It sounds like a skyscraper full of people. Robert says it's a folder of papers in a lawyer's office. Here's what that folder can do besides the tax order, and a check on Robin Hood, the history of taxes and the two scoreboards.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Describe what a corporation really is, in Robert's words`,
    `Explain "control everything, own nothing"`,
    `Bring together lessons 1 to 4`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `A legal body without a soul`,
      html:
        `<p>"A corporation is not really a thing," Robert writes. It's merely a file folder with some legal documents in it, sitting in a lawyer's office and registered with a state agency. Not a building, not a factory, not a group of people: <strong>"a legal body without a soul."</strong></p>` +
        `<p>Besides the tax order, he points to a second advantage: <strong>protection from lawsuits.</strong> "We live in a litigious society. Everybody wants a piece of your action." The rich hold much of their wealth through vehicles like corporations and trusts. When someone sues them, they often find layers of legal protection, and that the wealthy person actually owns nothing. <strong>"They control everything, but own nothing."</strong></p>` +
        `<p>The poor and middle class try to own everything, he says, and lose it to the government or to people who sue.</p>` +
        `<p>Robert doesn't explain how to set one up. His advice: if you own legitimate assets, find out about the benefits and protection of a corporation as soon as possible, and learn from people who specialise in it.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `The rich control everything and own nothing. The poor and middle class try to own everything.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 5 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What does Robert say a corporation really is?`,
        options: [
          { text: `A big building with employees`, why: `He said it's not a building.` },
          { text: `A file folder of legal documents, registered with the state` },
          { text: `A bank account`, why: `He described a folder of documents.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The rich and lawsuits.`,
        template: `They control [[1]], but own [[2]].`,
        blanks: [[`everything`], [`nothing`]],
        distractors: [`little`, `some`],
      },
      {
        kind: `orderLines`,
        prompt: `The employee's order.`,
        lines: [`Earn`, `Pay taxes`, `Spend`],
      },
      {
        kind: `mcq`,
        prompt: `What did rich dad call Robin Hood?`,
        options: [
          { text: `A crook` },
          { text: `A hero`, why: `That was the teacher.` },
          { text: `A capitalist`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert calls a corporation "a legal body without a ______". (one word)`,
        answers: [`soul`],
        placeholder: `One word`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each idea to its lesson.`,
        pairs: [
          [`Sailing ships`, `Corporations limit risk`],
          [`1913`, `Permanent U.S. income tax`],
          [`Bigger budgets respected`, `Government scoreboard`],
          [`Earn, spend, pay taxes`, `Business owner's order`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Advantage of a corporation, in Robert's book, or not?`,
        groups: [`Advantage he names`, `Not mentioned`],
        items: [
          { text: `Some expenses paid with pre-tax money`, group: 0 },
          { text: `Protection from lawsuits`, group: 0 },
          { text: `A guaranteed profit`, group: 1 },
          { text: `Lower corporate tax rates (in his day)`, group: 0 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 5 is wrong?`,
        lines: [`Taxes were first sold as a tax on the rich.`, `The uninformed win the tax battle.`, `Business owners earn, spend, then pay tax.`],
        bug: 1,
        fix: `The uninformed lose the tax battle.`,
        explanation: `Rich dad: the people who lose are the uninformed who work hard and pay.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's history in brief.`,
        tiles: [`Once`, `government`, `got`, `a`, `taste`, `of`, `money,`, `its`, `appetite`, `grew.`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert advise if you own legitimate assets?`,
        options: [
          { text: `Ignore corporations; they're for big business`, why: `He says find out as soon as possible.` },
          { text: `Put everything in your own name`, why: `That's what he says the middle class do.` },
          { text: `Find out about the benefits and protection of a corporation as soon as possible` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Government scoreboard or business scoreboard?`,
        groups: [`Government`, `Business`],
        items: [
          { text: `Spend it or lose it next year`, group: 0 },
          { text: `Applauded for efficiency`, group: 1 },
          { text: `Bigger organisation, more respect`, group: 0 },
          { text: `Rewarded for excess money`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Someone sues a person who "owns nothing but controls everything". What do they usually find?`,
        options: [
          { text: `Layers of legal protection, and little in the person's own name` },
          { text: `A big house to take`, why: `That's the person who owns everything.` },
          { text: `Nothing, because the person is broke`, why: `They control a lot; they just don't own it personally.` },
        ],
        answer: 0,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: list everything valuable you own in your own name. Write one question about protecting it that you'd ask a lawyer or accountant where you live.`,
    starters: [`In my own name I own...`, `My question for a professional:...`],
  },
  deepen: {
    title: `Learn from specialists`,
    summary: `Robert says it's not the purpose of his book to go into the details of corporations, and he points readers to specialists. He recommended Garret Sutton's books on corporations. His rule throughout: when you don't know a subject, find an expert or a book, and learn.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 4: "a corporation is merely a file folder with some legal documents in it… a legal body without a soul", protection from lawsuits ("we live in a litigious society"), corporations and trusts, "they control everything, but own nothing", the poor and middle class trying to own everything, finding out about corporations if you own legitimate assets, Garret Sutton's books; plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

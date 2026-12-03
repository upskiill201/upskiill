import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 5 (Checkpoint) — manage risk, don't avoid it; "not gambling if you know what you're doing"; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Manage the Risk`,
  summary: `Is Robert's way of investing gambling? He says it depends entirely on one thing: what you know. Here's his line between gambling and investing, and a check on the Phoenix deal, the Portland chain and the two kinds of investor.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Explain Robert's line between gambling and investing`,
    `Say why risk differs from person to person`,
    `Bring together lessons 1 to 4`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Gambling or knowing?`,
      html:
        `<p><strong>"It is not gambling if you know what you're doing. It is gambling if you're just throwing money into a deal and praying."</strong></p>` +
        `<p>The idea, Robert says, is to use your technical knowledge, wisdom and love of the game to cut the odds and lower the risk. There's always risk. Financial intelligence improves the odds. <strong>So what's risky for one person is less risky for someone else.</strong></p>` +
        `<p>That's why he encourages people to invest more in their financial education than in stocks or property. "The smarter you are, the better chance you have of beating the odds."</p>` +
        `<p>And the line he ends the chapter on: <strong>"There is always risk, so learn to manage risk instead of avoiding it."</strong></p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `What you know is your greatest wealth. What you don't know is your greatest risk.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 7 so far.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's line.`,
        template: `It is not gambling if you [[1]] what you're doing. It is gambling if you're just throwing money into a deal and [[2]].`,
        blanks: [[`know`], [`praying`]],
        distractors: [`love`, `waiting`],
      },
      {
        kind: `mcq`,
        prompt: `Why is the same investment riskier for one person than another?`,
        options: [
          { text: `Financial intelligence improves the odds` },
          { text: `Some people are luckier`, why: `He said knowledge, not luck.` },
          { text: `Rich people get guarantees`, why: `There's always risk.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `The Phoenix deal.`,
        lines: [`Courthouse steps`, `Borrowed deposit`, `Ad: no money down`, `Sold in minutes`, `$40,000 note`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each story to its lesson.`,
        pairs: [
          [`Phoenix house`, `Money invented by an agreement`],
          [`Gingerbread house`, `Start small, plant seeds`],
          [`The spooky house`, `See it with your mind`],
          [`Computer off the shelf`, `Type-1 investor`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say to do with risk?`,
        options: [
          { text: `Avoid it completely`, why: `He said manage it.` },
          { text: `Ignore it`, why: `He said manage it.` },
          { text: `Learn to manage it instead of avoiding it` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many hours did the Phoenix deal take, roughly? (a number)`,
        answers: [`5`, `five`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Gambling or investing, by Robert's line?`,
        groups: [`Gambling`, `Investing`],
        items: [
          { text: `Putting savings into a tip you don't understand`, group: 0 },
          { text: `Buying after checking the numbers and the market`, group: 1 },
          { text: `Hoping a coin you've never researched goes up`, group: 0 },
          { text: `A deal you understand, with limited downside`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 7 is wrong?`,
        lines: [`Type-2 investors create investments from parts.`, `"Secure" investments always grow fastest.`, `Robert's chain started with a $40-a-month house.`],
        bug: 1,
        fix: `"Secure" investments are often sanitized: the gains are less.`,
        explanation: `Robert: made so safe that the gains are less.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's advice on education.`,
        tiles: [`Invest`, `more`, `in`, `your`, `financial`, `education.`],
        distractors: [`luck.`],
      },
      {
        kind: `mcq`,
        prompt: `Which three skills does a type-2 investor need?`,
        options: [
          { text: `Find opportunities, raise money, organise smart people` },
          { text: `Save, budget, diversify`, why: `Those are type-1 habits.` },
          { text: `Luck, timing, connections`, why: `Robert named three learnable skills.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Seed or sanitized?`,
        groups: [`Planting seeds`, `Sanitized`],
        items: [
          { text: `Small deposit on an undervalued property`, group: 0 },
          { text: `Only what everyone says is safe`, group: 1 },
          { text: `Trading up as it grows`, group: 0 },
          { text: `Gains kept tiny to avoid all risk`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Robert's high-risk stock plays: did he recommend them?`,
        options: [
          { text: `Yes, to everyone`, why: `He said absolutely not recommended for most people.` },
          { text: `No: extremely high-risk for most people, but less so if you set your life up with the knowledge` },
          { text: `He never made any`, why: `He did, since 1979.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: think of an investment you've made or considered. By Robert's line, was it gambling or investing? What would you need to know to make it investing?`,
    starters: [`The investment:...`, `By Robert's line it was...`, `To make it investing, I'd need to know...`],
  },
  deepen: {
    title: `Paying dues`,
    summary: `Robert says he'd been playing the small-company stock game since 1979 "and paid more than my share in dues". Some years $25,000 grew to a million in under a year. He's clear it was high-risk for most people and not a recommendation. His point: if you reread why it's risky, you might set your life up so it's low-risk for you.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: "it is not gambling if you know what you're doing; it is gambling if you're just throwing money into a deal and praying", knowledge lowering the odds, risky for one person and less for another, invest more in financial education, playing since 1979 and paying dues, $25,000 to a million, "absolutely not recommended", "what you know is your greatest wealth… what you do not know is your greatest risk", "learn to manage risk instead of avoiding it"; plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

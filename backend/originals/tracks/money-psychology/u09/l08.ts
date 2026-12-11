import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 8 — we fill gaps in what we know with stories, and overrate our understanding. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `You Know Less Than You Think`,
  summary: `Ask Theo why the market rose today and he'll give you a confident reason. Ask him how he knows, and it gets quiet.`,
  minutes: 11,
  outcomes: [
    `Notice how we fill gaps with confident stories`,
    `Explain why feeling you understand isn't the same as understanding`,
    `Say "I don't know" more often, and plan for it`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The story that fills the gap`,
      html:
        `<p>Theo, at lunch: "Shares went up today because of the jobs report." Maya: "How do you know it was that?" Theo: "Well... the app said so." The app's reason was written after the market moved, to explain it.</p>` +
        `<p>Our brains hate gaps. When we don't know why something happened, we fill the gap with a story that feels right, and then we feel like we understand. That feeling is often much stronger than the understanding.</p>` +
        `<p>In money, there are huge gaps: why prices move, what the economy will do, how a company will fare. The honest answer is often "I don't know". Plans built on "I don't know" (cash, broad funds, room for error) hold up. Plans built on confident stories break when the story turns out wrong.</p>`,
    },
    {
      kind: `check`,
      question: `When was the app's explanation for the market's rise written?`,
      options: [`Before the market moved`, `After the market moved, to explain it`, `Years earlier`],
      answer: 1,
      explanation: `Explanations written afterwards feel like knowledge, but they're often just stories that fit.`,
    },
  ],
  apply: {
    scenario: `Gaps and stories.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What do our brains do with gaps in what we know?`,
        options: [
          { text: `Leave them empty`, why: `Brains hate gaps.` },
          { text: `Ask an expert every time`, why: `Usually not.` },
          { text: `Fill them with a story that feels right` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The idea.`,
        template: `The feeling of understanding is often stronger than the [[1]].`,
        blanks: [[`understanding`]],
        distractors: [`story`, `market`],
      },
      {
        kind: `sortGroups`,
        prompt: `A confident story, or an honest "I don't know"?`,
        groups: [`Confident story`, `Honest`],
        items: [
          { text: `"Shares rose because of the jobs report."`, group: 0 },
          { text: `"Nobody really knows why prices moved today."`, group: 1 },
          { text: `"This company will definitely double."`, group: 0 },
          { text: `"I can't predict this, so I'll stay diversified."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which plans hold up best?`,
        options: [
          { text: `Plans built on "I don't know": cash, broad funds, room for error` },
          { text: `Plans built on the most confident story`, why: `Those break when the story's wrong.` },
          { text: `Plans built on the app's daily explanation`, why: `Those are written after the fact.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Three words: the honest answer to many money questions. (I ...)`,
        answers: [`I don't know`, `i dont know`, `don't know`, `dont know`],
        placeholder: `Three words`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan. Which line rests on a confident story?`,
        lines: [`I'll keep three months of cash.`, `I'll put everything in tech, since I understand where the economy is going.`, `I'll invest monthly.`],
        bug: 1,
        fix: `I'll own a broad fund, since I can't know where the economy is going.`,
        explanation: `Feeling you understand the economy isn't the same as understanding it.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the gap to the honest plan.`,
        pairs: [
          [`Which company will win`, `Own them all in a broad fund`],
          [`When the next crash comes`, `Keep cash and stay invested`],
          [`What you'll want in 20 years`, `Keep plans flexible`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Is it OK to say "I don't know" about money?`,
        options: [
          { text: `No, it sounds weak`, why: `It's often the honest answer.` },
          { text: `Yes, and plans built on it tend to be stronger` },
          { text: `Only if you're new`, why: `Experts say it too.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the honest plan.`,
        tiles: [`Plan`, `for`, `not`, `knowing`],
        distractors: [`guessing`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how a gap becomes false confidence.`,
        lines: [`Something happens`, `We don't know why`, `We pick a story that fits`, `We feel like we understand`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one thing about money you've been confident about. Ask "how do I actually know?". If the answer is thin, adjust your plan.`,
    starters: [`I've been sure that...`, `How do I actually know? ...`],
  },
  deepen: {
    title: `Explanations after the fact`,
    summary: `Every evening, money news explains the day's moves with neat reasons. On a day when prices fall, the same piece of news might be the reason; on another day, it's ignored. Explanations written after the fact are easy and feel like knowledge, but they predict very little.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 18 (we fill gaps with stories; illusion of understanding; plan for not knowing). Theo's lunch is Teyro's.`,
};

export default lesson;

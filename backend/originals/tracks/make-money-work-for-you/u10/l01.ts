import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 1 — step 1: find a reason greater than reality (the power of spirit). */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `A Reason Greater Than Reality`,
  summary: `A young swimmer gets up at four every morning to swim for three hours before school. No Saturday nights out. Robert asked what fuelled it. Her answer is step one of the ten steps to waking your financial genius.`,
  minutes: 12,
  outcomes: [
    `Explain why a strong reason comes first`,
    `Build a reason from "wants" and "don't wants"`,
    `Write your own reason for getting out of the Rat Race`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Four a.m.`,
      beats: [
        { speaker: `narrator`, text: `Robert met a young woman who dreamed of swimming for her country at the Olympics. The reality: up at 4 a.m., three hours in the pool before school, studying to keep her grades up, no parties on Saturday night.` },
        { speaker: `narrator`, text: `Most people, asked if they'd like to be rich, say yes. Then reality sets in: the road looks too long, with too many hills. Robert asked her what got her over the hills.` },
      ],
      choice: {
        prompt: `What did she say?`,
        options: [
          { text: `"Discipline. I just force myself."`, outcome: `Not what she said. Her fuel was something warmer than willpower.` },
          { text: `"I do it for myself and the people I love. It's love that gets me over the hurdles."`, outcome: `That's it. A reason, Robert says, is what keeps you going when reality is harder than you hoped.`, best: true },
          { text: `"The medal and the money."`, outcome: `No. She said she does it for herself and the people she loves.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Wants and don't-wants`,
      html:
        `<p>A reason, Robert says, is a combination of <strong>"wants" and "don't wants"</strong>, and the don't-wants come first, because they create the wants.</p>` +
        `<p>His don't-wants: to work all his life; what his parents aimed for, job security and a house in the suburbs; being an employee; his dad missing his football games for his career; the government taking much of what his dad worked for when he died.</p>` +
        `<p>His wants: to be free to travel the world and live the life he loves, and to be young when he does it. Control over his time. Money working for him.</p>` +
        `<p>He wanted to be free by 40. It took until 47. "I've learned that, without a strong reason or purpose, anything in life is hard." In capitals: <strong>if you do not have a strong reason, there is no sense reading further. It will sound like too much work.</strong></p>`,
    },
  ],
  apply: {
    scenario: `A reason greater than reality.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did the swimmer say got her over the hurdles?`,
        options: [
          { text: `Love: for herself and the people she loves` },
          { text: `Fear of failing`, why: `She said love.` },
          { text: `Her coach`, why: `She said love.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's recipe.`,
        template: `A reason is a combination of [[1]] and [[2]].`,
        blanks: [[`wants`], [`don't wants`, `dont wants`]],
        distractors: [`needs`, `rules`],
      },
      {
        kind: `sortGroups`,
        prompt: `Robert's don't-wants or wants?`,
        groups: [`Don't want`, `Want`],
        items: [
          { text: `Working all his life`, group: 0 },
          { text: `Freedom to travel while young`, group: 1 },
          { text: `Being an employee`, group: 0 },
          { text: `Money working for him`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert wanted to be free by 40. How old was he when he made it? (a number)`,
        answers: [`47`, `forty-seven`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `Which come first, according to Robert?`,
        options: [
          { text: `The wants`, why: `He lists the don't-wants first.` },
          { text: `The don't-wants, because they create the wants` },
          { text: `The money`, why: `The reason comes first.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`Without`, `a`, `strong`, `reason,`, `anything`, `in`, `life`, `is`, `hard.`],
        distractors: [`easy.`],
      },
      {
        kind: `findBug`,
        prompt: `Lena's reason for getting rich. Which line is too weak to survive reality?`,
        lines: [`I don't want to miss my kids growing up for a job.`, `It would be kind of nice, I suppose.`, `I want my time to be my own by 50.`],
        bug: 1,
        fix: `I refuse to spend my best years working for someone else.`,
        explanation: `"Kind of nice" won't get anyone up at 4 a.m. A reason needs emotional weight.`,
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say happens if you don't have a strong reason?`,
        options: [
          { text: `You'll get rich more slowly`, why: `He's blunter than that.` },
          { text: `Nothing changes`, why: `He says it will feel like too much work.` },
          { text: `There's no sense reading further: it will sound like too much work` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Building your reason.`,
        lines: [`List your don't-wants`, `Turn them into wants`, `Feel why they matter`, `Keep the list where you'll see it`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each don't-want to the want it creates.`,
        pairs: [
          [`Working all my life`, `Freedom young`],
          [`Missing my kids' games`, `Control of my time`],
          [`Money taken at my death`, `Wealth I can pass on`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your reason. At least three don't-wants and three wants. Make them emotional, not polite. Keep this somewhere you'll see it every week.`,
    starters: [`I don't want...`, `I don't want...`, `I want...`, `I want...`],
  },
  deepen: {
    title: `Ten steps`,
    summary: `Robert says each of us has a financial genius, asleep because our culture taught us that the love of money is the root of all evil. He offers ten steps he personally followed to wake it: reason, choices, friends, formulas, paying yourself first, paying advisers well, getting your money back, assets buying luxuries, heroes, and giving. "If you don't want to follow them, make up your own."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started: the sleeping financial genius, the ten steps, step 1 "Find a reason greater than reality: the power of spirit", the Olympic swimmer (4 a.m., three hours, "I do it for myself and the people I love… it's love"), reasons as wants and don't-wants, Robert's lists, free by 40 but 47, "without a strong reason or purpose, anything in life is hard", the capitalised warning. Retold in our own words.`,
};

export default lesson;

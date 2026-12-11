import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 4 — what older people say matters: time, people, not things. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `What They Wish They'd Done`,
  summary: `Ask a thousand people in their seventies and eighties what mattered most. Almost nobody says "more money for more stuff".`,
  minutes: 11,
  outcomes: [
    `Name what older people say matters most in life`,
    `See where money fits in, and where it doesn't`,
    `Spend more on time with people you love`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `Most older people say working hard to buy nicer things was the key to a good life.`, isFact: false, explain: `When a researcher interviewed about a thousand older Americans, virtually none said that. They talked about friends, family and time.` },
        { text: `Older people often talk about quality friendships and time with their children.`, isFact: true, explain: `Those came up again and again: good friends, being part of something bigger, unhurried time with their kids.` },
        { text: `Your kids want your money more than your time.`, isFact: false, explain: `Children want you far more than anything your money buys.` },
        { text: `Money can help you buy the things that matter, like time with people.`, isFact: true, explain: `Used well, money buys control over time, which you can spend on what truly matters.` },
      ],
    },
    {
      kind: `reading`,
      title: `Nora's Sundays`,
      html:
        `<p>In the notebook, every Sunday has the same entry for 30 years: "Lunch with the girls." Four friends from the school kitchen, the same diner, the same booth.</p>` +
        `<p>Near the end Nora wrote: "People ask what I'm proudest of. They think I'll say the money. It's the Sundays."</p>`,
    },
  ],
  apply: {
    scenario: `What matters in the end.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did older people almost never say was the key to a good life?`,
        options: [
          { text: `Good friends`, why: `They said that a lot.` },
          { text: `Time with their children`, why: `That came up often.` },
          { text: `Working hard to buy nicer things` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Often mentioned, or rarely mentioned?`,
        groups: [`Often mentioned`, `Rarely mentioned`],
        items: [
          { text: `Quality friendships`, group: 0 },
          { text: `A bigger house`, group: 1 },
          { text: `Being part of something bigger`, group: 0 },
          { text: `A fancier car`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's answer.`,
        template: `They think I'll say the [[1]]. It's the [[2]].`,
        blanks: [[`money`], [`Sundays`, `sundays`]],
        distractors: [`house`, `shares`],
      },
      {
        kind: `typeAnswer`,
        prompt: `For how many years did Nora's Sunday lunch run? (a number)`,
        answers: [`30`, `thirty`],
        placeholder: `Years`,
      },
      {
        kind: `mcq`,
        prompt: `What do children want from their parents more than money?`,
        options: [
          { text: `Them: their time and attention` },
          { text: `More presents`, why: `Not what they say when asked.` },
          { text: `A bigger house`, why: `Not the answer.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Ray's plan for retirement. Which line goes against what older people say?`,
        lines: [`See my grandkids every week.`, `Work extra years to buy a bigger boat.`, `Join the community garden.`],
        bug: 1,
        fix: `Retire on time and spend it with people I love.`,
        explanation: `Things rarely make the list. Time with people almost always does.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match what matters to how money helps.`,
        pairs: [
          [`Time with your kids`, `Savings that let you work less`],
          [`Good friendships`, `A Sunday lunch you never skip`],
          [`Being part of something`, `Freedom to volunteer`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `So is money unimportant?`,
        options: [
          { text: `Yes, ignore it`, why: `Money buys the time to do what matters.` },
          { text: `No: it matters most when it buys time for what matters` },
          { text: `Yes, only friends matter`, why: `Friends matter; money helps you have time for them.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's proudest thing.`,
        tiles: [`It's`, `the`, `Sundays`],
        distractors: [`money`],
      },
      {
        kind: `sortGroups`,
        prompt: `Spending on things, or on time with people?`,
        groups: [`Things`, `Time with people`],
        items: [
          { text: `A train ticket to see your gran`, group: 1 },
          { text: `A designer bag`, group: 0 },
          { text: `A day off to go to your friend's wedding`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: book one thing this month that is time with people you love: a call, a meal, a visit. Write it down with a date.`,
    starters: [`I'm booking...`, `On...`],
  },
  deepen: {
    title: `The thousand interviews`,
    summary: `A researcher spent years interviewing about a thousand older Americans about the lessons of their lives. Not one said that to be happy you should work as hard as you can to buy the things you want. They talked about friends, about belonging, about time with their children. Money came up, but as a way to have that time, never as the point.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 7 (a researcher interviewed ~1,000 older Americans; none said work hard to buy things; friendships, being part of something bigger, unstructured time with children). Paraphrased. Nora's Sundays are Teyro's.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 2 — step 2: make daily choices (the power of choice); invest first in education. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Every Dollar Is a Choice`,
  summary: `A friend of Robert's was burgled. The thieves took the television and electronics, and left every book behind. Robert says most of us make the same choice the thieves did, every day, with our money and our time.`,
  minutes: 12,
  outcomes: [
    `Explain step two: the power of choice`,
    `Name the excuses that rob people of time and learning`,
    `Choose to invest first in education`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `The thieves' choice`,
      before: {
        label: `What most people buy`,
        text: `Robert says about 90 percent of people buy TV sets and about 10 percent buy business books. "Most people simply buy investments rather than first investing in learning about investing."`,
      },
      after: {
        label: `What Robert bought`,
        text: `In 1973 he saw a TV advert for a three-day seminar on buying property with nothing down. It cost $385. He says it made him at least $2 million, and more importantly, "it bought me life". He still goes to at least two courses a year.`,
      },
      notes: [
        `"With every dollar we get in our hands, we hold the power to choose our future: to be rich, poor or middle class."`,
        `"In reality, the only real asset you have is your mind." Invest first in education.`,
      ],
    },
    {
      kind: `reading`,
      title: `Choosing not to be rich`,
      html:
        `<p>Most people choose not to be rich, Robert says, because it's too much hassle. So they invent sayings: <strong>"I'm not interested in money." "I'll never be rich." "I don't have to worry, I'm still young." "When I make some money, then I'll think about my future." "My husband (or wife) handles the finances."</strong></p>` +
        `<p>Those sentences rob you of two things: <strong>time</strong>, your most precious asset, and <strong>learning</strong>. "Having no money should not be an excuse to not learn."</p>` +
        `<p>Robert loved playing Monopoly as a boy, and nobody told him it was only for kids. Mike had an asset column handed to him, but he still had to choose to learn to keep it. Many rich families lose everything in the next generation because no one was trained to look after it.</p>`,
    },
  ],
  apply: {
    scenario: `The power of choice.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did the burglars leave behind?`,
        options: [
          { text: `The books` },
          { text: `The TV`, why: `They took the electronics.` },
          { text: `Nothing`, why: `They left the books.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did Robert's 1973 seminar cost, in dollars? (a number)`,
        answers: [`385`, `$385`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Excuse that robs time and learning, or a real choice?`,
        groups: [`Excuse`, `Real choice`],
        items: [
          { text: `"I'm still young, there's time."`, group: 0 },
          { text: `"This month, one book and one course."`, group: 1 },
          { text: `"My partner handles the money."`, group: 0 },
          { text: `"I'll learn now, even with no money to invest."`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on choice.`,
        template: `With every dollar, we hold the power to choose our future: to be rich, [[1]] or middle [[2]].`,
        blanks: [[`poor`], [`class`]],
        distractors: [`lucky`, `aged`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say is the only real asset you have?`,
        options: [
          { text: `Your house`, why: `That's usually a liability.` },
          { text: `Your mind` },
          { text: `Your job`, why: `He said your mind.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's rule.`,
        tiles: [`Invest`, `first`, `in`, `education.`],
        distractors: [`stocks.`],
      },
      {
        kind: `findBug`,
        prompt: `Which line would Robert call an excuse?`,
        lines: [`I'll read one money book this month.`, `When I make some money, then I'll think about my future.`, `I'll go to a two-day course this year.`],
        bug: 1,
        fix: `I'll start thinking about my future now.`,
        explanation: `It's on Robert's list of sayings that rob people of time and learning.`,
      },
      {
        kind: `mcq`,
        prompt: `Why do many rich families lose their assets in the next generation?`,
        options: [
          { text: `Taxes take it all`, why: `He said nobody was trained.` },
          { text: `Bad luck`, why: `He said training.` },
          { text: `No one was trained to look after them` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's way with a new subject.`,
        lines: [`Find a course or book`, `Immerse yourself`, `Replay what you don't understand`, `Act on it`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each choice to what it buys.`,
        pairs: [
          [`A new TV`, `Entertainment`],
          [`A $385 seminar`, `Life, in Robert's case`],
          [`"I'm still young"`, `Lost time`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: choose your next money course or book today, and put it in your calendar. Write what it is and when.`,
    starters: [`My next money course or book:...`, `When:...`],
  },
  deepen: {
    title: `Two ways to see a problem`,
    summary: `Robert likes audio he can replay. He once disagreed with something an investor said, and instead of being critical, replayed the five-minute stretch at least 20 times until he understood. "I still have the old way I used to think, and I now have a new way of looking at the same problem. That is priceless."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started step 2 "Make daily choices: the power of choice": every dollar choosing rich, poor or middle class, spending habits, Monopoly, Mike's asset column and choosing to keep it, rich families losing assets in the next generation, 90% choose not to be rich, the excuse sayings, robbing time and learning, "invest first in education", "the only real asset you have is your mind", the burglary that left the books, 90% TVs vs 10% business books, the 1973 $385 nothing-down seminar worth at least $2 million, two courses a year, replaying audio 20 times. Retold in our own words.`,
};

export default lesson;

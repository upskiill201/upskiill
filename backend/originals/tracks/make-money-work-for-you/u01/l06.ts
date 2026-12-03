import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 6 — the donkey and the carrot: desire's toys get bigger, and a job is a short-term fix for a long-term problem. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `The Donkey and the Carrot`,
  summary: `A donkey pulls a cart while its owner dangles a carrot in front of its nose. The owner goes where he wants. The donkey chases a carrot it never reaches. Rich dad said that's most people and money, and the carrots get more expensive with age.`,
  minutes: 12,
  outcomes: [
    `Explain rich dad's donkey-and-carrot picture`,
    `Name the "carrots" in your own life`,
    `Explain why a job is a short-term fix for a long-term problem`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `A secure job makes you financially safe.`, isFact: false, explain: `Rich dad: "Thinking that a job makes you secure is lying to yourself." Jimmy's dad had a company car and a good job, and the sugar company was in trouble.` },
        { text: `More money usually solves money problems.`, isFact: false, explain: `"Most people, given more money, only get into more debt." It's ignorance about money that feeds fear and greed.` },
        { text: `A job is a short-term solution to a long-term problem.`, isFact: true, explain: `Rich dad's exact view. The bills at the end of the month are the short-term problem most people solve over and over.` },
        { text: `The word "emotion" can be read as "energy in motion".`, isFact: true, explain: `Rich dad's reading. Emotions make us human. Use them in your favour; don't let them do your thinking.` },
      ],
    },
    {
      kind: `reading`,
      title: `Bigger carrots`,
      html:
        `<p>"You mean when I picture a new baseball glove, candy and toys, that's the carrot?" Mike asked.</p>` +
        `<p>"Yes. And as you get older, your toys get more expensive: a new car, a boat, a big house to impress your friends. <strong>Fear pushes you out the door, and desire calls to you. That's the trap.</strong>"</p>` +
        `<p>"If the donkey could see the whole picture," rich dad said, "it might rethink its choice to chase the carrot."</p>` +
        `<p>He was gentle about it. To spend your life afraid, never exploring your dreams, is cruel. To work hard for money thinking it will buy you happiness is cruel too. To wake in the night terrified about bills is a horrible way to live. "I've seen how money runs people's lives. Please don't let money run your life."</p>`,
    },
  ],
  apply: {
    scenario: `The donkey, the carrot, and your carrots.`,
    items: [
      {
        kind: `mcq`,
        prompt: `In rich dad's picture, what is the carrot?`,
        options: [
          { text: `The things money can buy, always just out of reach` },
          { text: `A good boss`, why: `The boss is closer to the owner holding the stick.` },
          { text: `A retirement plan`, why: `It's whatever desire is chasing right now.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Carrot or real goal?`,
        groups: [`Carrot`, `Real goal`],
        items: [
          { text: `The latest phone, because friends have it`, group: 0 },
          { text: `Income that covers my bills without my job`, group: 1 },
          { text: `A bigger house to impress people`, group: 0 },
          { text: `Learning how money works`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on jobs.`,
        template: `A job is a [[1]]-term solution to a [[2]]-term problem.`,
        blanks: [[`short`], [`long`]],
        distractors: [`perfect`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Rich dad said "emotion" stands for "energy in ______". (one word)`,
        answers: [`motion`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Ana's five-year plan. Which line is the donkey chasing the carrot?`,
        lines: [`Learn how assets and liabilities work this year.`, `Each raise, upgrade the car and the flat.`, `Build something that pays me without my hours.`],
        bug: 1,
        fix: `Each raise, put the extra into something that earns.`,
        explanation: `Bigger toys with every raise: the carrot moves exactly as fast as the donkey.`,
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad call the boys' fear and desire a "trap"?`,
        options: [
          { text: `Because emotions are bad`, why: `He said emotions make us human. The trap is letting them think for you.` },
          { text: `Because fear pushes you to work and desire pulls you to spend, so you never get free` },
          { text: `Because the rich set it on purpose`, why: `He called it self-inflicted.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Carrots, from childhood to adulthood.`,
        lines: [`A baseball glove`, `A bicycle`, `A new car`, `A boat`, `A big house to impress friends`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's plea.`,
        tiles: [`Please`, `don't`, `let`, `money`, `run`, `your`, `life.`],
        distractors: [`ever`, `job`],
      },
      {
        kind: `mcq`,
        prompt: `Your rent went up. What would rich dad call "grab a second job, today, without thinking"?`,
        options: [
          { text: `Smart and responsible`, why: `Maybe necessary, but done without thinking, it's fear deciding.` },
          { text: `The only option`, why: `He'd ask what else is possible.` },
          { text: `A short-term fix for a long-term problem` },
        ],
        answer: 2,
        explanation: `He'd want you to ask: "Is working harder the best solution to this problem?" before you run out the door.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the picture to the meaning.`,
        pairs: [
          [`The donkey`, `The person working for money`],
          [`The carrot`, `What desire is chasing`],
          [`The owner`, `Whoever benefits from the work`],
          [`Seeing the whole picture`, `Choosing your own thoughts`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list your three biggest carrots right now. For each, write the monthly cost (payments, upkeep) it adds or would add.`,
    starters: [`Carrot 1:... costs about... a month`, `Carrot 2:...`, `Carrot 3:...`],
  },
  deepen: {
    title: `Prices and ignorance`,
    summary: `Rich dad said ignorance about money pushes prices up for everyone. A doctor raises fees to provide for his family, then lawyers raise theirs, then teachers need a raise, then taxes rise. "If schools taught people about money, there would be more money and lower prices." Even business schools, he said, often turn out bean-counters who only cut costs and raise prices.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 1: the donkey and the carrot, bigger toys with age (car, boat, big house), "fear pushes you out the door, and desire calls to you", emotion = energy in motion, a job is a short-term solution to a long-term problem, "thinking a job makes you secure is lying to yourself", "please don't let money run your life", the doctor-lawyer-teacher price chain, bean-counters. Retold in our own words.`,
};

export default lesson;

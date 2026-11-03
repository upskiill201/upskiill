import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 8 — learn to sell: communication, fear of rejection, and a second job for a second skill. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Learn to Sell`,
  summary: `Robert was shy. Knocking on doors and being rejected was the most frightening thing he could imagine, so that's exactly what he went to learn. He says it's the skill that makes every other skill pay.`,
  minutes: 12,
  outcomes: [
    `Explain why Robert calls selling the base skill`,
    `Name the fear that stops most people selling`,
    `Plan a way to learn a second skill`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The base skill`,
      html:
        `<p>"The ability to sell, to communicate to another human being, be it a customer, employee, boss, spouse or child, is the base skill of personal success." Writing, speaking and negotiating are all part of it, and Robert says he works on them constantly.</p>` +
        `<p>Why don't more people learn it? <strong>Fear of rejection.</strong> "The better you are at communicating, negotiating and handling your fear of rejection, the easier life is."</p>` +
        `<p>He knows ex-teachers earning hundreds of thousands a year because they can teach <em>and</em> sell and market. And he has genius friends who can't communicate, and whose earnings are pitiful. His advice to them: <strong>spend a year learning to sell.</strong> "Even if they earn nothing, their communication skills will improve. And that is priceless."</p>`,
    },
    {
      kind: `compare`,
      title: `"Too much hassle"`,
      before: {
        label: `What people say`,
        text: `"It's too much of a hassle." "I only want to do what I'm interested in."`,
      },
      after: {
        label: `Robert's replies`,
        text: `"So you'd rather work all your life giving 50% of what you earn to the government?" And: "I'm not interested in going to the gym, but I go because I want to feel better and live longer."`,
      },
      notes: [
        `Robert recommends a second job that teaches a second skill. For sales, he suggested network marketing companies with good training, because they help people get over the fear of failure and rejection.`,
        `"Education is more valuable than money, in the long run."`,
      ],
    },
  ],
  apply: {
    scenario: `Learning to sell.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What stops most people learning to sell, according to Robert?`,
        options: [
          { text: `Fear of rejection` },
          { text: `Lack of time`, why: `He said fear of rejection.` },
          { text: `Lack of talent`, why: `It's a learnable skill.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's advice to geniuses who can't communicate.`,
        template: `Spend a [[1]] learning to [[2]].`,
        blanks: [[`year`], [`sell`]],
        distractors: [`week`, `code`],
      },
      {
        kind: `sortGroups`,
        prompt: `Part of "selling" in Robert's sense?`,
        groups: [`Yes`, `Not really`],
        items: [
          { text: `Writing a clear email that gets a yes`, group: 0 },
          { text: `Negotiating rent`, group: 0 },
          { text: `Avoiding every conversation that might get a no`, group: 1 },
          { text: `Explaining an idea to your family`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert recommend network marketing companies for learning sales?`,
        options: [
          { text: `They make everyone rich`, why: `He recommended them for training.` },
          { text: `Good ones train people to get over fear of failure and rejection` },
          { text: `They need no effort`, why: `It's work: that's the training.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `Which company had one of the best sales-training programmes, and taught shy Robert to sell? (one word)`,
        answers: [`xerox`],
        placeholder: `One word`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`Education`, `is`, `more`, `valuable`, `than`, `money.`],
        distractors: [`less`],
      },
      {
        kind: `findBug`,
        prompt: `A brilliant engineer explains why he's underpaid. Which line is the one Robert would challenge?`,
        lines: [`My work is excellent.`, `I only do what I'm interested in, and selling isn't it.`, `I'd like to earn what my work is worth.`],
        bug: 1,
        fix: `I'll learn to sell, like going to the gym.`,
        explanation: `Robert: "I'm not interested in going to the gym, but I go because I want to feel better."`,
      },
      {
        kind: `mcq`,
        prompt: `Robert's reply to "It's too much of a hassle"?`,
        options: [
          { text: `"Fair enough."`, why: `He pushed back.` },
          { text: `"Then don't bother."`, why: `He pushed back.` },
          { text: `"So you'd rather give 50% of what you earn to the government all your life?"` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `How Robert learned to sell.`,
        lines: [`Admit he's shy and afraid of rejection`, `Join Xerox for its training`, `Knock on doors for four years`, `Reach the top five`, `Move on to the next skill`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the result.`,
        pairs: [
          [`Ex-teachers who can sell`, `Earn hundreds of thousands`],
          [`Geniuses who can't communicate`, `Pitiful earnings`],
          [`Shy Robert after Xerox`, `Top-five salesman`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: do one small "sale" this week: ask for something you'd normally be too shy to ask for (a discount, a meeting, a referral). Write what you asked and what you learned, yes or no.`,
    starters: [`What I asked for:...`, `What happened:...`, `What I learned:...`],
  },
  deepen: {
    title: `An old dog`,
    summary: `Robert admits there's some truth to "you can't teach an old dog new tricks": unless a person is used to changing, change is hard. His encouragement to anyone on the fence: life is like going to the gym. The most painful part is deciding to go. Once you're in motion, it's a pleasure, and you're always glad afterwards that you went.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6: sales and marketing as the most important specialized skills, "the ability to sell… is the base skill of personal success", writing, speaking and negotiating, fear of rejection, ex-schoolteachers earning hundreds of thousands, geniuses with pitiful earnings and "spend a year learning to sell", a second job to learn a second skill, network marketing for sales training, "education is more valuable than money", "too much hassle" and "I only do what I'm interested in" replies (50% to the government, the gym), Xerox as the best sales training for a shy person, the old dog. Retold in our own words.`,
};

export default lesson;

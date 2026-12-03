import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 3 — "How can I afford it?" in depth: the lazy mind vs the spirit, and rich dad's kids paying for college. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `How Can I Afford It?`,
  summary: `You met rich dad's question in Chapter 1. Here's why he cared about it so much: he believed "I can't afford it" is a lie, and that a war breaks out inside you every time you say it.`,
  minutes: 12,
  outcomes: [
    `Explain why rich dad called "I can't afford it" a lie`,
    `Hear the lazy mind arguing with the spirit`,
    `Turn a real want into a plan with rich dad's question`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `The war inside`,
      text: `The spirit says: "Come on, let's go to the gym." The lazy mind says: "But I'm tired. I worked really hard today." The spirit says: "I'm sick of being poor. Let's get out there and get rich." The lazy mind says: "Rich people are greedy. It's too much bother. I might lose money." Rich dad: "How can I afford it?" opens up possibilities, excitement and dreams.`,
      hotspots: [
        { phrase: `I'm tired. I worked really hard today`, note: `The lazy mind defending its lie. Rich dad said "I can't afford it" is a lie, and the human spirit knows it.` },
        { phrase: `Rich people are greedy`, note: `A favourite excuse. If they're bad, you don't have to try.` },
        { phrase: `I might lose money`, note: `Fear dressed up as wisdom. Chapter 9 deals with it head-on.` },
        { phrase: `"How can I afford it?" opens up possibilities`, note: `Rich dad: "I can't afford it" causes sadness and helplessness. The question creates a stronger mind and a dynamic spirit.` },
      ],
    },
    {
      kind: `reading`,
      title: `Even college`,
      html:
        `<p>"The human spirit is very, very powerful," rich dad said. "It knows it can do anything." So when a lazy mind says "I can't afford it", a war breaks out inside.</p>` +
        `<p>Rich dad rarely gave Mike or Robert anything. He'd ask, <strong>"How can you afford it?"</strong> That included college, which they paid for themselves. "It was not the goal, but the process of attaining the goal that he wanted us to learn."</p>` +
        `<p>When Robert decided to leave the Rat Race, he asked himself: <strong>"How can I afford to never work again?"</strong> And his mind began to come up with answers.</p>`,
    },
  ],
  apply: {
    scenario: `How can I afford it?`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why did rich dad call "I can't afford it" a lie?`,
        options: [
          { text: `Because the human spirit knows it can find a way` },
          { text: `Because everyone can afford everything`, why: `He didn't mean that.` },
          { text: `Because banks lend to anyone`, why: `Not his reason.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Lazy mind or spirit?`,
        groups: [`Lazy mind`, `Spirit`],
        items: [
          { text: `"I'm too tired to learn this."`, group: 0 },
          { text: `"Let's find a way."`, group: 1 },
          { text: `"Rich people are greedy anyway."`, group: 0 },
          { text: `"I'm done being broke. What's the plan?"`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `What rich dad wanted the boys to learn.`,
        template: `It was not the [[1]], but the [[2]] of attaining the goal.`,
        blanks: [[`goal`], [`process`]],
        distractors: [`money`, `speed`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Who paid for Mike's and Robert's college? (one word: "they paid for it ______")`,
        answers: [`themselves`],
        placeholder: `One word`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's big question.`,
        tiles: [`How`, `can`, `I`, `afford`, `to`, `never`, `work`, `again?`],
        distractors: [`can't`],
      },
      {
        kind: `mcq`,
        prompt: `What does "I can't afford it" lead to, according to rich dad?`,
        options: [
          { text: `Saving money`, why: `He said sadness and helplessness.` },
          { text: `Sadness and helplessness` },
          { text: `Better budgeting`, why: `It shuts the thinking down.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Leo wants a $2,000 course. Which thought is the lazy mind?`,
        lines: [`How can I afford it?`, `It's too expensive for people like me.`, `Could I sell my old bike and take two weekend shifts?`],
        bug: 1,
        fix: `What would it take to pay for it?`,
        explanation: `"People like me" is the lazy mind's way of ending the conversation.`,
      },
      {
        kind: `orderLines`,
        prompt: `Using rich dad's question on a real want.`,
        lines: [`Notice the want`, `Catch "I can't afford it"`, `Ask "How can I afford it?"`, `List real options`, `Pick one and act`],
      },
      {
        kind: `mcq`,
        prompt: `Did rich dad mean "buy everything you want"?`,
        options: [
          { text: `Yes`, why: `He said he didn't mean that.` },
          { text: `Only luxuries`, why: `It wasn't about buying.` },
          { text: `No: he wanted the boys to exercise their minds` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each sentence to what it does.`,
        pairs: [
          [`"I can't afford it."`, `Stops the brain`],
          [`"How can I afford it?"`, `Starts the brain`],
          [`"How can you afford it?"`, `Rich dad's reply to his kids`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick the one thing you've said "I can't afford" most often this year. Ask "How can I afford it?" and write three genuine options.`,
    starters: [`What I keep saying I can't afford:...`, `Option 1:...`, `Option 2:...`, `Option 3:...`],
  },
  deepen: {
    title: `Guilt`,
    summary: `Robert says millions of people feel guilty about wanting nicer things. It's old childhood conditioning: "Do you think money grows on trees?" "Stop thinking only about yourself." The hardest part of leaving the Rat Race, he says, was fighting his own parents' "We can't afford that." Chapter 9 calls it the cure for laziness: a little greed.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Laziness: rich dad forbidding "I can't afford it", "how can I afford it?" opening the brain, "I can't afford it" as a lie the human spirit knows, the spirit vs the lazy mind dialogue (gym, tired, rich people are greedy, I might lose money), sadness and helplessness vs possibilities and dreams, rich dad rarely giving the boys anything and asking "how can you afford it?" including college, "not the goal but the process", "how can I afford to never work again?", guilt conditioning. Retold in our own words.`,
};

export default lesson;

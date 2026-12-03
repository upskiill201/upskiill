import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 8 — "You can't do that here" becomes "I don't know how to do that here — yet"; learn by failing. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `"I Don't Know How — Yet"`,
  summary: `Every city Robert visits, someone tells him you can't buy property cheaply there. He has a one-word fix for that sentence. Add it, and a closed door becomes a learning plan.`,
  minutes: 12,
  outcomes: [
    `Rewrite "You can't do that here" the way Robert does`,
    `Explain why mistakes are how we learn`,
    `See opportunities with your mind, not your eyes`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two sentences`,
      before: {
        label: `What people say`,
        text: `"You can't do that here." "That's against the law." "You're lying." "Property's too expensive in this city."`,
      },
      after: {
        label: `What Robert says they mean`,
        text: `"I don't know how to do that here — yet."`,
      },
      notes: [
        `Robert hears "you can't do that here" far more often than "Can you show me how?"`,
        `Even in New York, Tokyo and Singapore, he says bargains are overlooked a short drive from the centre.`,
        `"Great opportunities are not seen with your eyes. They are seen with your mind."`,
      ],
    },
    {
      kind: `reading`,
      title: `Learning to ride`,
      html:
        `<p>School taught Robert that mistakes are bad and you're punished for them. But that isn't how humans learn. <strong>We learn to walk by falling down.</strong> He still has scars on his knees from learning to ride a bike, and now he rides without thinking. "The same is true for getting rich."</p>` +
        `<p>The main reason most people aren't rich, he says, is that they're terrified of losing. "Winners are not afraid of losing. But losers are. <strong>Failure is part of the process of success.</strong> People who avoid failure also avoid success."</p>` +
        `<p>He treats money like his tennis: play hard, make mistakes, correct, make more mistakes, get better. Lose a match? Shake hands, smile, "See you next Saturday."</p>`,
    },
  ],
  apply: {
    scenario: `"Yet."`,
    items: [
      {
        kind: `tapBuild`,
        prompt: `Build Robert's version of "You can't do that here".`,
        tiles: [`I`, `don't`, `know`, `how`, `to`, `do`, `that`, `here`, `yet.`],
        distractors: [`never.`],
      },
      {
        kind: `mcq`,
        prompt: `Where does Robert say great opportunities are seen?`,
        options: [
          { text: `In the newspaper`, why: `If it's on the front page, it's often too late.` },
          { text: `With your mind` },
          { text: `At the bank`, why: `He said with your mind.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on failure.`,
        template: `Failure is part of the process of [[1]]. People who avoid failure also avoid [[2]].`,
        blanks: [[`success`], [`success`]],
        distractors: [`learning`, `risk`],
      },
      {
        kind: `sortGroups`,
        prompt: `Closed door, or learning plan?`,
        groups: [`Closed door`, `Learning plan`],
        items: [
          { text: `"You can't buy property cheaply here."`, group: 0 },
          { text: `"I don't know where the bargains are here yet."`, group: 1 },
          { text: `"That would never work."`, group: 0 },
          { text: `"Who has done this here? I'll ask them."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `How does Robert say we learn to walk?`,
        options: [
          { text: `By falling down` },
          { text: `By watching others`, why: `He said by falling.` },
          { text: `By reading`, why: `He said by falling down.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Which sport does Robert compare his approach to money with? (one word)`,
        answers: [`tennis`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Kemi lost $300 on her first small investment. Which reaction would Robert call the loser's?`,
        lines: [`What did I get wrong, and what will I check next time?`, `Investing isn't for people like me. Never again.`, `I'll try again small, with what I learned.`],
        bug: 1,
        fix: `That was my first fall off the bike.`,
        explanation: `"Winners are not afraid of losing. But losers are."`,
      },
      {
        kind: `mcq`,
        prompt: `What does school teach about mistakes, in Robert's view?`,
        options: [
          { text: `That they're how you learn`, why: `He said school teaches the opposite.` },
          { text: `That they don't matter`, why: `School punishes them.` },
          { text: `That they're bad and get punished` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's tennis approach to money.`,
        lines: [`Play hard`, `Make mistakes`, `Correct`, `Get better`, `"See you next Saturday"`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the sentence to what it really means.`,
        pairs: [
          [`"You can't do that here."`, `I don't know how yet`],
          [`"That's against the law."`, `I haven't checked the rules`],
          [`"I'll never be good at money."`, `I'm afraid of falling off`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one "you can't do that here" belief you hold about money where you live. Rewrite it with "yet", and write the first thing you'd need to learn.`,
    starters: [`My "can't" belief:...`, `With "yet":...`, `First thing to learn:...`],
  },
  deepen: {
    title: `Have fun`,
    summary: `"Always remember to have fun," Robert says. Once you learn the rules and vocabulary of investing and start building the asset column, he thinks you'll find it as fun a game as you've ever played. "Sometimes you win and sometimes you learn." Most people never win, he says, because they're more afraid of losing.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: "You can't do that here", "that is against the law", "you're lying", bargains overlooked in New York, Tokyo and Singapore, "I don't know how to do that here—yet", "great opportunities are not seen with your eyes, they are seen with your mind", have fun, "sometimes you win and sometimes you learn", school punishing mistakes, learning to walk and ride a bike, "winners are not afraid of losing… failure is part of the process of success", the tennis analogy. Retold in our own words.`,
};

export default lesson;

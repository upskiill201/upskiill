import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 5 (Checkpoint) — the trap so far, plus rich dad's root cause: fear and ignorance, not the economy. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: The Trap`,
  summary: `Ten cents, two dads, a price, and a month on the wheel. Before the boys learn the way out, rich dad names the real cause of money struggle. It isn't the economy, the government or the rich.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Name the real cause of money struggle in rich dad's words`,
    `Bring together everything from lessons 1 to 4`,
    `Explain why school is a beginning, not an end`,
  ],
  learn: [
    {
      kind: `story`,
      title: `"So how do we avoid the trap?"`,
      beats: [
        { speaker: `narrator`, text: `"So how do we avoid the trap?" Robert asked.` },
        { speaker: `narrator`, text: `"The main cause of poverty or money struggle is fear and ignorance," said rich dad. "Not the economy. Not the government. Not the rich. It's fear and ignorance we bring on ourselves that keep people trapped."` },
        { speaker: `narrator`, text: `"So you boys go to school and get your degrees. School is very important. But for most people, school is the end. It should be the beginning. And I'll teach you how to stay out of the trap."` },
      ],
      choice: {
        prompt: `Which is rich dad's view of school?`,
        options: [
          { text: `Skip it: it's a waste of time`, outcome: `No. He sent the boys to college. He just knew it wouldn't teach them about money.` },
          { text: `Go, but don't let it be where your learning ends`, outcome: `That's it. Every society needs teachers, doctors, mechanics and police, and schools train them. The trouble is when learning stops at graduation.`, best: true },
          { text: `School will make you rich if you get good grades`, outcome: `That's poor dad's hope. Rich dad saw smart, well-educated people struggle with money all their lives.` },
        ],
      },
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `The main cause of money struggle is fear and ignorance, not the economy, the government or the rich.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 1 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did rich dad say was the main cause of money struggle?`,
        options: [
          { text: `A bad economy`, why: `He said it was not the economy.` },
          { text: `Fear and ignorance` },
          { text: `Rich people keeping money for themselves`, why: `He said it was not the rich.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's lesson 1.`,
        template: `The poor and the middle class work for [[1]]. The rich have money work for [[2]].`,
        blanks: [[`money`], [`them`]],
        distractors: [`free`, `taxes`],
      },
      {
        kind: `sortGroups`,
        prompt: `Which dad said it?`,
        groups: [`Poor dad`, `Rich dad`],
        items: [
          { text: `"I can't afford it."`, group: 0 },
          { text: `"How can I afford it?"`, group: 1 },
          { text: `"Demand 25 cents or quit."`, group: 0 },
          { text: `"Broke is temporary. Poor is eternal."`, group: 1 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Order the climbing offers at the picnic table.`,
        lines: [`25 cents`, `1 dollar`, `2 dollars`, `5 dollars`],
      },
      {
        kind: `mcq`,
        prompt: `Robert stormed in calling rich dad a crook. What was rich dad's reply?`,
        options: [
          { text: `"Fine, you can have a raise."`, why: `He gave him less, not more.` },
          { text: `"You're fired."`, why: `He kept teaching.` },
          { text: `"In less than a month, you sound like most of my employees."` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `The two emotions that give most people a price: fear and ____. (one word)`,
        answers: [`greed`, `desire`],
        placeholder: `One word`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each moment to its lesson.`,
        pairs: [
          [`Ten cents an hour`, `Let life push you, then learn`],
          [`"How can I afford it?"`, `Put your brain to work`],
          [`Silence at five dollars`, `Think in spite of emotion`],
          [`Dana's raise spent on a bigger flat`, `More money, same trap`],
        ],
      },
      {
        kind: `findBug`,
        prompt: `Kim's plan to get ahead. Which step is the trap?`,
        lines: [`Notice when fear or desire is making the decision.`, `Count on the next promotion to fix my money problems.`, `Keep learning about money after school ends.`],
        bug: 1,
        fix: `Learn to have money work for me, not just earn more.`,
        explanation: `A promotion is still money for your time. Rich dad said more money alone rarely fixes the problem.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Rich dad on school.`,
        tiles: [`For`, `many`, `people,`, `school`, `is`, `the`, `end,`, `not`, `the`, `beginning.`],
        distractors: [`always`],
      },
      {
        kind: `mcq`,
        prompt: `Why couldn't Robert's poor dad pay his bills, despite a big salary?`,
        options: [
          { text: `He never learned about money in school, and believed in working for it` },
          { text: `He was lazy`, why: `He worked hard all his life.` },
          { text: `He gave it all away`, why: `It was what he didn't know, not generosity.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Trap or way out?`,
        groups: [`Trap`, `Way out`],
        items: [
          { text: `A raise, spent the same week`, group: 0 },
          { text: `Income that keeps coming when you stop working`, group: 1 },
          { text: `Taking a job because fear says so`, group: 0 },
          { text: `Asking "Is there something I'm missing?"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Which of these is NOT something rich dad blamed for people's money struggle?`,
        options: [
          { text: `Their fear`, why: `He blamed fear.` },
          { text: `The rich`, },
          { text: `Their ignorance about money`, why: `He blamed ignorance.` },
        ],
        answer: 1,
        explanation: `He said the cause is self-inflicted fear and ignorance, not the economy, the government or the rich.`,
      },
      {
        kind: `fillBlank`,
        prompt: `Lesson 4's warning.`,
        template: `Get rich without handling fear and desire, and you'll only be a highly paid [[1]].`,
        blanks: [[`slave`]],
        distractors: [`hero`],
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: write one money fear you have, and one thing about money you know you don't understand yet. Those are your two starting points.`,
    starters: [`A money fear I have:...`, `Something about money I don't understand yet:...`],
  },
  deepen: {
    title: `Money is not real`,
    summary: `Rich dad told the boys something strange: when they cast lead nickels, they were very close to how the rich think. The rich really do "make money", he said. Creating money is legal for governments and banks, and there are legal ways for you too. Money, he said, is an agreement held together by billions of people believing in it. You'll come back to this idea in Chapter 6.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 1: "the main cause of poverty or financial struggle is fear and ignorance, not the economy or the government or the rich"; school is important but "for many people school is the end, not the beginning"; plus review of lessons 1–4; deepen: money is an illusion / the rich make money. Retold in our own words.`,
};

export default lesson;

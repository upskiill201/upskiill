import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 1 — the 1923 titans, lottery winners and the athlete at the car wash: it's what you keep. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `It's What You Keep`,
  summary: `Chicago, 1923. Nine of the richest, most powerful men in America meet at a hotel. Twenty-five years later, you'd expect them to be richer still. Guess where most of them ended up.`,
  minutes: 12,
  outcomes: [
    `Explain why making money and keeping it are different skills`,
    `Use the 1923 titans to show that money alone doesn't protect you`,
    `Say rich dad's answer to "How do I start?"`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The Edgewater Beach Hotel, 1923`,
      beats: [
        { speaker: `narrator`, text: `Chicago, 1923. Around one table: the head of the biggest independent steel company, the president of the world's largest utility, the head of the largest gas company, the president of the New York Stock Exchange, two of the biggest stock speculators alive, and a member of the President's cabinet.` },
        { speaker: `narrator`, text: `Money, power, the best advice money could buy. If anyone was set for life, it was these men.` },
      ],
      choice: {
        prompt: `Twenty-five years later, how did most of them end up?`,
        options: [
          { text: `Richer than ever`, outcome: `Almost none did. The steel man died penniless after five years on borrowed money. Others died broke. One went insane. Two came out of prison. Two took their own lives.` },
          { text: `Comfortably retired`, outcome: `Not comfortably. The steel man died penniless. Others died broke, one went insane, two came out of prison, and two took their own lives.` },
          { text: `Broke, ruined or worse`, outcome: `Yes. The steel man died penniless after five years on borrowed money. Others died broke abroad. One went insane. Two were released from prison. Two took their own lives. The 1929 crash came six years after that meeting.`, best: true },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Money soon gone`,
      html:
        `<p>Robert doesn't claim to know exactly what happened to each man. But the 1929 crash and the Great Depression came soon after, and his point is this: <strong>too many people focus on money and not on their greatest wealth, their education.</strong></p>` +
        `<p>"Intelligence solves problems and produces money. <strong>Money without financial intelligence is money soon gone.</strong>"</p>` +
        `<p>You've heard the stories. Lottery winners, poor, then suddenly rich, then poor again. A young basketball player who earned millions, and at 29 was wiping cars at a car wash for minimum wage, fired for refusing to take off his championship ring.</p>` +
        `<p>"It's not how much money you make. It's how much money you keep, and for how many generations." So when people ask Robert "How do I start?" or "How do I get rich quick?", he gives them rich dad's answer, which disappoints most of them: <strong>"If you want to be rich, you need to be financially literate."</strong></p>`,
    },
  ],
  apply: {
    scenario: `Making money vs keeping it.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's the lesson of the 1923 meeting?`,
        options: [
          { text: `The stock market is too dangerous for anyone`, why: `The point is about knowledge, not one market.` },
          { text: `Money without financial intelligence doesn't last` },
          { text: `Rich people deserve to lose it`, why: `There's no gloating in the story.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Lesson 2's headline.`,
        template: `It's not how much money you [[1]]. It's how much money you [[2]].`,
        blanks: [[`make`, `earn`], [`keep`]],
        distractors: [`spend`, `save`],
      },
      {
        kind: `sortGroups`,
        prompt: `Making money, or keeping it?`,
        groups: [`Making it`, `Keeping it`],
        items: [
          { text: `Winning the lottery`, group: 0 },
          { text: `Knowing where your cash flows each month`, group: 1 },
          { text: `A big signing bonus`, group: 0 },
          { text: `Understanding assets and liabilities`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's warning.`,
        tiles: [`Money`, `without`, `financial`, `intelligence`, `is`, `money`, `soon`, `gone.`],
        distractors: [`saved.`],
      },
      {
        kind: `typeAnswer`,
        prompt: `In what year was the meeting at the Edgewater Beach Hotel? (a number)`,
        answers: [`1923`],
        placeholder: `Year`,
      },
      {
        kind: `mcq`,
        prompt: `Someone asks Robert, "How do I get rich quick?" What does he tell them?`,
        options: [
          { text: `"Buy real estate."`, why: `That's a tool, not the start.` },
          { text: `"Work harder."`, why: `That's poor dad's advice.` },
          { text: `"If you want to be rich, you need to be financially literate."` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Kai just won $200,000. Which part of his plan is the lottery-winner trap?`,
        lines: [`Learn how assets and liabilities work before I spend anything.`, `I'm rich now, so money problems are over.`, `Put most of it into things that pay me monthly.`],
        bug: 1,
        fix: `Money without financial intelligence is money soon gone.`,
        explanation: `The money isn't the protection. Knowing what to do with it is.`,
      },
      {
        kind: `mcq`,
        prompt: `What did the basketball player say when he was fired from the car wash?`,
        options: [
          { text: `That his championship ring was all he had left` },
          { text: `That he'd invest more carefully next time`, why: `He blamed his friends, lawyer and accountant.` },
          { text: `That car washes were a good business`, why: `He was an employee there.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `The lottery-winner pattern.`,
        lines: [`Poor`, `A sudden windfall`, `Spending grows with the money`, `Poor again`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each story to its lesson.`,
        pairs: [
          [`The 1923 titans`, `Money doesn't protect the uneducated`],
          [`Lottery winners`, `A windfall follows your old pattern`],
          [`The athlete at the car wash`, `Big income, nothing kept`],
          [`"How do I start?"`, `Become financially literate`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: look at the last 12 months. Roughly how much money came in, and how much of it do you still have, or own something that pays you? Write both numbers.`,
    starters: [`Money in over the last year: about $...`, `What I've kept or turned into something that pays me: $...`],
  },
  deepen: {
    title: `How many generations?`,
    summary: `Robert adds a line most people skip: it's how much you keep, "and how many generations you keep it." Mike took over rich dad's empire in 1990 and is grooming his own son to take over, the way rich dad groomed the boys. The money lasted because the education was passed down with it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: Mike taking over in 1990, the 1923 Edgewater Beach Hotel meeting and what happened to the men 25 years later, "money without financial intelligence is money soon gone", lottery winners, the basketball player at the car wash, "it's not how much money you make, it's how much money you keep, and how many generations", "if you want to be rich, you need to be financially literate". Retold in our own words.`,
};

export default lesson;

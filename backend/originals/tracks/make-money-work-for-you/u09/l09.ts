import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 9 — obstacle 5, arrogance: what I don't know loses me money; two ears, one mouth. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Arrogance`,
  summary: `"What I know makes me money. What I don't know loses me money." Rich dad said every time he got arrogant, he lost money. The last obstacle is the hardest to see in yourself, because it feels exactly like being smart.`,
  minutes: 11,
  outcomes: [
    `Explain rich dad's link between arrogance and losing money`,
    `Spot arrogance covering ignorance`,
    `Listen the way Robert learned to`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Bluster or listen`,
      before: {
        label: `Arrogance`,
        text: `Blusters through a talk about financial statements without understanding them. Argues when a new idea clashes with old thinking. Believes what they don't know isn't important. Thinks with their mouth.`,
      },
      after: {
        label: `Humble intelligence`,
        text: `Admits what they don't know, and finds an expert or a book. Welcomes new ideas. Asks questions instead of arguing. Robert replayed five minutes of an investor he disagreed with at least 20 times, until he understood why the man said it.`,
      },
      notes: [
        `Rich dad: "Every time I have been arrogant, I have lost money."`,
        `Robert: "intelligence combined with arrogance equals ignorance". And "if listening weren't more important than talking, God wouldn't have given us two ears and one mouth."`,
        `If you've read this far, he says, arrogance probably isn't your problem. Arrogant people rarely listen to experts.`,
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `When you know you're ignorant in a subject, start educating yourself: find an expert, or a book.`,
    },
  ],
  apply: {
    scenario: `Arrogance.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Rich dad's line.`,
        template: `What I know makes me money. What I don't know [[1]] me money.`,
        blanks: [[`loses`]],
        distractors: [`saves`, `makes`],
      },
      {
        kind: `mcq`,
        prompt: `What happened every time rich dad was arrogant?`,
        options: [
          { text: `He lost money` },
          { text: `He made more`, why: `He lost money.` },
          { text: `Nothing changed`, why: `He lost money.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Arrogant, or humbly intelligent?`,
        groups: [`Arrogant`, `Humbly intelligent`],
        items: [
          { text: `"I don't need to read the numbers. I know business."`, group: 0 },
          { text: `"I don't understand this. Can you show me?"`, group: 1 },
          { text: `Arguing with every new idea`, group: 0 },
          { text: `Replaying a talk you disagree with to understand it`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many times did Robert replay the five minutes he disagreed with? (a number, "at least...")`,
        answers: [`20`, `twenty`],
        placeholder: `A number`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's formula.`,
        tiles: [`Intelligence`, `plus`, `arrogance`, `equals`, `ignorance.`],
        distractors: [`wealth.`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say most people in the money industry are often doing?`,
        options: [
          { text: `Giving perfect advice`, why: `He's sceptical.` },
          { text: `Spouting sales pitches like used-car salesmen` },
          { text: `Working for free`, why: `They're selling.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which line would rich dad call arrogance?`,
        lines: [`I don't understand this contract; I'll ask a lawyer.`, `Reading the small print is for beginners; I've done deals before.`, `What am I missing here?`],
        bug: 1,
        fix: `I'll read every deal as if it's my first.`,
        explanation: `"When I'm arrogant, I truly believe that what I don't know is not important."`,
      },
      {
        kind: `mcq`,
        prompt: `Why are arrogant or critical people often afraid of learning something new, according to Robert?`,
        options: [
          { text: `They have no time`, why: `He said mistakes.` },
          { text: `New ideas cost money`, why: `He said mistakes.` },
          { text: `Learning requires making mistakes` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `What to do when you hit something you don't know.`,
        lines: [`Admit you don't know it`, `Find an expert or a book`, `Listen and ask questions`, `Try it, and make mistakes`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each line to what it means.`,
        pairs: [
          [`Two ears, one mouth`, `Listen more than you talk`],
          [`Thinks with their mouth`, `Argues instead of asking`],
          [`Blustering about statements`, `Arrogance hiding ignorance`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: name one money subject you've been pretending to understand. Write the book, course or person you'll learn it from, and when.`,
    starters: [`I've been pretending to understand...`, `I'll learn it from...`, `By when:...`],
  },
  deepen: {
    title: `"They're not lying"`,
    summary: `Robert says people who bluster about money aren't lying, "but they are not telling the truth". He sees it with accountants and investors who talk past what they know. His test is the balance sheet: plenty of highly educated people believe they're smart, while their balance sheet paints a different picture.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Arrogance and Getting Started step 2: "what I know makes me money; what I don't know loses me money", "every time I have been arrogant, I have lost money", arrogance hiding ignorance, blustering about financial statements, "they're not lying, but they are not telling the truth", money-industry sales pitches, finding an expert or a book, listening to five minutes at least 20 times, new ideas requiring mistakes, "intelligence combined with arrogance equals ignorance", two ears and one mouth, thinking with their mouth, "if you have read this far, arrogance is not one of your problems". Retold in our own words.`,
};

export default lesson;

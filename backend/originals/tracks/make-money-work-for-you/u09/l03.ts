import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 3 — obstacle 2, cynicism: Chicken Little, noise, and Richard from Boston. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Chicken Little`,
  summary: `Richard flew in from Boston, saw a bargain townhome in Phoenix for $42,000, and bought it the same afternoon, thrilled. Two weeks later he backed out. Someone had talked to him. Guess whether that someone had ever invested in anything.`,
  minutes: 12,
  outcomes: [
    `Define "noise" and spot it`,
    `Tell the story of Richard's lost deal`,
    `Check who's giving you money advice`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Richard from Boston`,
      beats: [
        { speaker: `narrator`, text: `Phoenix's property prices are depressed. Robert and Kim show their friend Richard a two-bedroom townhome: $42,000, when similar ones go for $65,000. He needs only $5,000 down. Excited, he buys it and flies home to Boston.` },
        { speaker: `narrator`, text: `Two weeks later, the agent calls: Richard has backed out. Robert calls him. Richard says he talked to his neighbour, and the neighbour told him it was a bad deal. He was paying too much.` },
      ],
      choice: {
        prompt: `"Is your neighbour an investor?" Robert asks. What does Richard say?`,
        options: [
          { text: `"No." And he gets defensive`, outcome: `"He said he was not. When I asked why he listened to him, Richard got defensive and said he wanted to keep looking." A few years later the unit rented for $1,000 a month ($2,500 in peak months) and was worth $95,000. Richard still had done nothing.`, best: true },
          { text: `"Yes, a very successful one"`, outcome: `No. The neighbour had never invested. That's the point of the story.` },
          { text: `"He's a Phoenix estate agent"`, outcome: `No. He was a neighbour in Boston who'd never invested.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The sky is falling`,
      html:
        `<p>There's a Chicken Little in each of us, Robert says, running round the barnyard shouting "The sky is falling!" <strong>A cynic is really a little chicken.</strong></p>` +
        `<p>Doubts come from inside ("I'm not smart enough", "What if the economy crashes right after I invest?") and from friends and family ("What makes you think you can do that?" "If it's such a good idea, why hasn't someone else done it?"). The fund manager Peter Lynch calls these warnings <strong>noise</strong>.</p>` +
        `<p>Savvy investors know the seemingly worst of times is actually the best time to make money: when everyone else is too afraid to act, they act. <strong>"Doubt is expensive."</strong></p>`,
    },
  ],
  apply: {
    scenario: `Chicken Little and noise.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why did Richard back out of the deal?`,
        options: [
          { text: `He ran out of money`, why: `He needed only $5,000.` },
          { text: `His neighbour, who'd never invested, told him it was a bad deal` },
          { text: `The property had problems`, why: `It was a bargain.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Peter Lynch's word.`,
        template: `Warnings that the sky is falling are just [[1]].`,
        blanks: [[`noise`]],
        distractors: [`news`, `facts`],
      },
      {
        kind: `typeAnswer`,
        prompt: `What was the townhome worth a few years later, in dollars? (a number)`,
        answers: [`95000`, `95,000`, `$95,000`, `$95000`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Noise, or useful advice?`,
        groups: [`Noise`, `Useful`],
        items: [
          { text: `"My cousin read that property is doomed."`, group: 0 },
          { text: `"I've owned rentals here for 20 years; check this drain."`, group: 1 },
          { text: `"If it's such a good idea, why hasn't someone else done it?"`, group: 0 },
          { text: `"Here's the data on rents in this area."`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's two-word verdict.`,
        tiles: [`Doubt`, `is`, `expensive.`],
        distractors: [`free.`, `wise.`],
      },
      {
        kind: `mcq`,
        prompt: `What do savvy investors know about the seemingly worst of times?`,
        options: [
          { text: `It's often the best time to make money` },
          { text: `It's a time to stay out`, why: `That's the crowd.` },
          { text: `It never ends`, why: `Markets turn.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Nina finds a good deal, then talks to people. Which step is Richard's mistake?`,
        lines: [`I'll ask an investor who owns this kind of property.`, `My hairdresser says it's risky, so I'll drop it.`, `I'll check the rental numbers myself.`],
        bug: 1,
        fix: `I'll ask, "Have you ever done this yourself?"`,
        explanation: `Robert's question to Richard: "Is your neighbour an investor?"`,
      },
      {
        kind: `mcq`,
        prompt: `What does Robert call the regret that hits after buying?`,
        options: [
          { text: `Bad luck`, why: `He named it.` },
          { text: `Good sense`, why: `He said it affects all of us, and lost Richard the deal.` },
          { text: `Buyer's remorse` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Richard's story, in order.`,
        lines: [`Sees a bargain in Phoenix`, `Buys it, excited`, `Talks to his neighbour`, `Backs out`, `Still has done nothing`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the fear to its source.`,
        pairs: [
          [`"I'm not good enough."`, `Inside your own head`],
          [`"That will never work."`, `Friends and family`],
          [`"Crash coming!"`, `The media`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: who gives you money advice? List three people. Next to each, write whether they've actually done what they're advising.`,
    starters: [`1:... have they done it?`, `2:...`, `3:...`],
  },
  deepen: {
    title: `Fallout shelters`,
    summary: `Peter Lynch recalled the 1950s, when fear of nuclear war led people to build fallout shelters. Had they invested that money in the market instead, he said, they'd probably be financially independent today. Robert's own example: he earned 16% on secured tax-lien certificates while friends told him it was too risky. They got their information from a friend or a magazine. They'd never done it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Cynicism: Chicken Little, "the cynic is really a little chicken", the doubts and "what if?" game, friends' discouraging lines, Peter Lynch and noise, fallout shelters, "the seemingly worst of times is actually the best of times to make money", Richard from Boston ($42,000 townhome vs $65,000, $5,000 down, neighbour not an investor, buyer's remorse, later $1,000/$2,500 rent and worth $95,000), tax-lien certificates at 16%, "doubt is expensive". Retold in our own words.`,
};

export default lesson;

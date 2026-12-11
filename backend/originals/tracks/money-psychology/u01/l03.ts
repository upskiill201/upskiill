import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 3 — every money decision makes sense to the person making it (the lottery ticket). */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Nobody's Crazy`,
  summary: `Why do the people with the least money buy the most lottery tickets? Once you hear the story they tell themselves, it stops looking crazy.`,
  minutes: 11,
  outcomes: [
    `Explain why every money choice makes sense to the person making it`,
    `Find the story behind a choice that looks crazy`,
    `Use "I don't agree, but I see why" instead of judging`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `People who make bad money choices just don't think.`, isFact: false, explain: `Every money choice is made by plugging the information you have into your own picture of how the world works. It made sense to them at the time.` },
        { text: `Households with the lowest incomes spend more on lottery tickets than the richest households.`, isFact: true, explain: `In the US, the lowest-income households spend about four times as much on lottery tickets as the highest-income ones.` },
        { text: `Most money decisions are made with a spreadsheet.`, isFact: false, explain: `They're made at the kitchen table or in a meeting, where history, ego, pride, marketing and odd incentives get mixed into a story that works for us.` },
        { text: `You can think a choice is bad and still understand why someone made it.`, isFact: true, explain: `"That seems crazy, but I kind of understand why you did it" is the key to understanding most money behaviour, including your own.` },
      ],
    },
    {
      kind: `reading`,
      title: `Buying a dream`,
      html:
        `<p>Maya's neighbour, Dee, works two jobs and buys lottery tickets every week, around $400 a year. Many people in her position couldn't find $400 for an emergency.</p>` +
        `<p>It looks crazy. Then Dee explains: "Saving feels out of reach. A big raise feels out of reach. A safe neighbourhood, college for my kids, a holiday: out of reach. That ticket is the only time all week I get to hold a real dream of having what other people take for granted."</p>` +
        `<p>Buying lottery tickets when money is tight is still a bad idea. But you can see why it keeps happening. Dee isn't crazy. She's telling herself a story that fits her life.</p>`,
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Before you judge a money choice, ask: "What story would make this make sense?"`,
    },
  ],
  apply: {
    scenario: `Choices that look crazy from the outside.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why does Dee buy lottery tickets?`,
        options: [
          { text: `She thinks she'll definitely win`, why: `She knows the odds. It's about something else.` },
          { text: `She's bad at maths`, why: `This isn't a maths problem.` },
          { text: `It's the only time she gets to hold a dream of a better life` },
        ],
        answer: 2,
        explanation: `She's paying for a dream, one that people with more money are already living.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the key line.`,
        tiles: [`People`, `do`, `crazy`, `things`, `but`, `nobody`, `is`, `crazy`],
        distractors: [`always`],
      },
      {
        kind: `sortGroups`,
        prompt: `Where do most money decisions really get made?`,
        groups: [`Real life`, `Textbook`],
        items: [
          { text: `At the kitchen table after a long day`, group: 0 },
          { text: `In a perfect spreadsheet model`, group: 1 },
          { text: `In a meeting with pride and ego in the room`, group: 0 },
          { text: `With every fact known in advance`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The understanding line.`,
        template: `That seems crazy, but I kind of [[1]] why you did it.`,
        blanks: [[`understand`, `see`]],
        distractors: [`hate`, `doubt`],
      },
      {
        kind: `mcq`,
        prompt: `Every money choice is made by...`,
        options: [
          { text: `Plugging the information you have into your own picture of how the world works` },
          { text: `Following whatever the experts say`, why: `Most people don't, and experts disagree anyway.` },
          { text: `Picking at random`, why: `There's always a story behind it.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Maya's reaction to Dee. Which line is the judgment, not the understanding?`,
        lines: [`I still think it's a bad idea when money's tight.`, `But I get why it feels worth it to her.`, `She obviously just doesn't care about her family.`],
        bug: 2,
        fix: `She's buying a dream she can't find anywhere else.`,
        explanation: `Disagreeing is fine. Assuming she doesn't care isn't fair, and it isn't true.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the choice to the story the person might be telling themselves.`,
        pairs: [
          [`Buys a $1,200 phone on a tight budget`, `"It's the one nice thing I own every day."`],
          [`Won't invest a cent`, `"I've seen what a crash does to a family."`],
          [`Gives money to relatives first`, `"Family is my safety net, and I'm theirs."`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Roughly how many dollars a year does Dee spend on lottery tickets?`,
        answers: [`400`, `$400`, `four hundred`],
        placeholder: `Dollars`,
      },
      {
        kind: `mcq`,
        prompt: `Does "nobody's crazy" mean every money choice is a good one?`,
        options: [
          { text: `Yes, if it makes sense to them it's fine`, why: `People can be misinformed, bad at maths, or sold to by clever marketing.` },
          { text: `No. Choices can still be bad, but they make sense to the person` },
          { text: `Yes, there's no such thing as a bad choice`, why: `There are plenty. Understanding isn't the same as agreeing.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Which of these feed the story behind a money choice?`,
        groups: [`Shapes the story`, `Usually doesn't`],
        items: [
          { text: `Personal history`, group: 0 },
          { text: `Ego and pride`, group: 0 },
          { text: `The exact maths of expected returns`, group: 1 },
          { text: `Clever marketing`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: think of a money habit of yours someone else might call crazy. Write the story that makes it make sense to you, then ask whether the story still holds up.`,
    starters: [`A habit someone might call crazy:...`, `The story I tell myself is...`],
  },
  deepen: {
    title: `What people spend on dreams`,
    summary: `Americans spend more on lottery tickets than on movies, video games, music, live sport and books combined, and the biggest buyers are the people with the least. Many of the same people say they couldn't cover a $400 emergency. It's a sobering fact, and a lesson in empathy: when security feels impossible, people reach for hope instead.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 1 (every decision makes sense in the moment; lottery spending by income; paying for a dream; kitchen-table decisions). Dee is a Teyro character.`,
};

export default lesson;

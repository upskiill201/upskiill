import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 2 — the two dads side by side, and the habit that splits them: "How can I afford it?" */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Two Dads`,
  summary: `Both dads worked hard. Both earned good money. One left tens of millions; the other left bills. The difference started with the words they used about money, and you can hear which dad you sound like.`,
  minutes: 12,
  outcomes: [
    `Tell poor dad's money sayings from rich dad's`,
    `Swap "I can't afford it" for "How can I afford it?"`,
    `Explain the difference between being broke and being poor`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `One dad said… the other said…`,
      before: {
        label: `Poor dad`,
        text: `"The love of money is the root of all evil." "Study hard so you can find a good company to work for." "Our home is our biggest investment." "Play it safe. Don't take risks." "I can't afford it."`,
      },
      after: {
        label: `Rich dad`,
        text: `"The lack of money is the root of all evil." "Study hard so you can find a good company to buy." "My house is a liability." "Learn to manage risk." "How can I afford it?"`,
      },
      notes: [
        `Poor dad had a PhD. Rich dad never finished eighth grade. Both earned big incomes.`,
        `One struggled with money his whole life. The other became one of the richest men in Hawaii.`,
        `Robert had to choose whose ideas about money to keep. At nine, he chose rich dad's.`,
      ],
    },
    {
      kind: `reading`,
      title: `Two little sentences`,
      html:
        `<p>Poor dad had a habit of saying <strong>"I can't afford it."</strong> Rich dad banned those words in his house. His kids had to ask <strong>"How can I afford it?"</strong></p>` +
        `<p>One is a statement. The other is a question. The statement lets you off the hook. The question puts your brain to work.</p>` +
        `<p>Rich dad didn't mean buy everything you want. He meant exercise your mind, the most powerful computer in the world. "My brain gets stronger every day because I exercise it," he said. "The stronger it gets, the more money I can make." Saying "I can't afford it" without thinking was, to him, mental laziness.</p>` +
        `<p>He even talked differently when things went wrong. Once, flat broke after a big setback, he still called himself rich. "There is a difference between being poor and being broke. <strong>Broke is temporary. Poor is eternal.</strong>"</p>` +
        `<p>Poor dad said "I'll never be rich." And he never was.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `"I can't afford it" shuts your brain down. "How can I afford it?" switches it on.`,
    },
  ],
  apply: {
    scenario: `Two dads, opposite advice.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Which dad said it?`,
        groups: [`Poor dad`, `Rich dad`],
        items: [
          { text: `"Study hard so you can find a good company to buy."`, group: 1 },
          { text: `"Our home is our largest investment."`, group: 0 },
          { text: `"The reason I'm not rich is because I have you kids."`, group: 0 },
          { text: `"The reason I must be rich is because I have you kids."`, group: 1 },
          { text: `"When it comes to money, play it safe."`, group: 0 },
          { text: `"Learn to manage risk."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad ban the words "I can't afford it"?`,
        options: [
          { text: `They let your brain stop thinking` },
          { text: `He wanted his kids to buy whatever they wanted`, why: `He said the opposite: it wasn't about buying everything.` },
          { text: `He thought they sounded rude`, why: `It was about thinking, not manners.` },
        ],
        answer: 0,
        explanation: `"How can I afford it?" forces your brain to look for answers. "I can't afford it" ends the search.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's question.`,
        tiles: [`How`, `can`, `I`, `afford`, `it?`],
        distractors: [`can't`, `never`],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad, flat broke after a setback.`,
        template: `Broke is [[1]]. Poor is [[2]].`,
        blanks: [[`temporary`], [`eternal`, `forever`]],
        distractors: [`shameful`, `normal`],
      },
      {
        kind: `mcq`,
        prompt: `A friend sees a course that would double her income. Her first words: "I can't afford it." What would rich dad have her say instead?`,
        options: [
          { text: `"Maybe next year."`, why: `Still a way to stop thinking about it.` },
          { text: `"Courses are a scam anyway."`, why: `That's not thinking either.` },
          { text: `"How can I afford it?"` },
        ],
        answer: 2,
        explanation: `The question opens options: a payment plan, selling something, a side job, asking her employer to pay.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match poor dad's line to rich dad's answer.`,
        pairs: [
          [`The love of money is the root of all evil`, `The lack of money is the root of all evil`],
          [`Play it safe`, `Learn to manage risk`],
          [`I'm not interested in money`, `Money is power`],
          [`Find a good company to work for`, `Find a good company to buy`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How old was Robert when he chose to learn about money from rich dad? (a number)`,
        answers: [`9`, `nine`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's thoughts about a trip she wants. Which line is the poor-dad habit?`,
        lines: [`I really want to go to the wedding in Lisbon.`, `I can't afford it, so that's that.`, `Could I sell my old bike and pick up two extra shifts?`],
        bug: 1,
        fix: `How can I afford it?`,
        explanation: `"That's that" is the brain switching off. The next line is what happens when it switches back on.`,
      },
      {
        kind: `mcq`,
        prompt: `Both dads earned large incomes. What made the difference, according to Robert?`,
        options: [
          { text: `How much each one earned`, why: `Poor dad's income was significant. That wasn't it.` },
          { text: `Their thoughts and actions about money` },
          { text: `Luck`, why: `Robert said people shape their lives through their thoughts.` },
        ],
        answer: 1,
        explanation: `"My poor dad was poor, not because of the amount of money he earned, but because of his thoughts and actions."`,
      },
      {
        kind: `sortGroups`,
        prompt: `Brain off, or brain on?`,
        groups: [`Brain off`, `Brain on`],
        items: [
          { text: `"I'll never be rich."`, group: 0 },
          { text: `"What would it take to pay for this?"`, group: 1 },
          { text: `"Money doesn't matter to me."`, group: 0 },
          { text: `"I'm broke this month, so what's my next move?"`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: listen to yourself today. Every time you think "I can't afford it", write it down, then ask "How can I afford it?" and write one real answer.`,
    starters: [`Today I caught myself saying I can't afford...`, `How I could afford it:...`],
  },
  deepen: {
    title: `The road not taken`,
    summary: `Robert's favourite poem is Robert Frost's "The Road Not Taken": two roads in a wood, and taking the less travelled one "has made all the difference". Choosing not to follow his highly educated father's money advice was painful, but he says it shaped the rest of his life. Rich dad taught him for 30 years, until he was 39, and in the end there were only six main lessons. This course is those six lessons.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Introduction: the two fathers (PhD vs eighth grade, tens of millions vs bills), the paired sayings (love/lack of money, company to work for/buy, home as investment/liability, play safe/manage risk, because I have you kids), "I can't afford it" vs "How can I afford it?", the brain as a computer you exercise, broke vs poor, "I'll never be rich", choosing at nine, Robert Frost, six lessons over 30 years. Retold in our own words.`,
};

export default lesson;

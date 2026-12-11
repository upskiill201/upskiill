import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 6 — the more you want something to be true, the more likely you'll believe a story that says it is. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `The 40% Promise`,
  summary: `Sam's new coin group promises 40% a year. Sam badly needs it to be true. That's exactly why he's stopped asking questions.`,
  minutes: 12,
  outcomes: [
    `Explain why wanting something makes us believe it`,
    `Spot when your hopes are doing your thinking`,
    `Ask the questions you least want to ask`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Sam's group`,
      beats: [
        { speaker: `narrator`, text: `Sam is 29, has $3,000 saved and $14,000 of student debt. He feels behind everyone. Then a friend adds him to a group: "Our coin earns 40% a year. Members are buying houses."` },
        { speaker: `narrator`, text: `Maya asks simple questions. "Where does the 40% come from? Who checks it? Can you take your money out any time?"` },
        { speaker: `narrator`, text: `Sam gets annoyed. "You just don't get it. This could change my life." He puts in $2,500.` },
        { speaker: `narrator`, text: `Later, Maya thinks about it. Sam isn't stupid. He wanted it to be true so badly that questions felt like attacks.` },
      ],
      choice: {
        prompt: `Why did Sam stop asking questions?`,
        options: [
          { text: `He'd checked everything carefully`, outcome: `He hadn't. He couldn't answer any of Maya's questions.` },
          { text: `He needed it to be true, so doubts felt like threats`, outcome: `That's it. The more you want a story to be true, the less you check it.`, best: true },
          { text: `He's bad with money`, outcome: `He's in a hard spot, not stupid. Anyone can do this.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Appealing stories`,
      html:
        `<p>People believe stories that offer what they badly want: a way out of debt, a shortcut to catching up, proof that the bad thing won't happen. The bigger the need, the stronger the pull.</p>` +
        `<p>That's why the people most likely to fall for too-good offers are often the people under the most pressure. It isn't about intelligence. It's about how much they're hoping.</p>`,
    },
  ],
  apply: {
    scenario: `Sam's 40% coin.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Sam's group promise?`,
        options: [
          { text: `7% a year`, why: `Much higher.` },
          { text: `40% a year` },
          { text: `Nothing specific`, why: `It promised 40%.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `The more you [[1]] a story to be true, the less you [[2]] it.`,
        blanks: [[`want`, `need`], [`check`]],
        distractors: [`hate`, `tell`],
      },
      {
        kind: `sortGroups`,
        prompt: `A question Sam needed to ask, or a hope talking?`,
        groups: [`Question to ask`, `Hope talking`],
        items: [
          { text: `"Where does the 40% come from?"`, group: 0 },
          { text: `"Members are buying houses!"`, group: 1 },
          { text: `"Can I take my money out any time?"`, group: 0 },
          { text: `"This could change my life."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Who is most likely to fall for too-good offers?`,
        options: [
          { text: `People with the least intelligence`, why: `It isn't about intelligence.` },
          { text: `People who never invest`, why: `Not specifically.` },
          { text: `People under the most pressure, who most want it to be true` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did Sam put into the coin, in dollars?`,
        answers: [`2500`, `2,500`, `$2,500`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's reasoning. Which line is his hope doing the thinking?`,
        lines: [`I have $14,000 of debt.`, `I feel behind.`, `So this 40% must be real.`],
        bug: 2,
        fix: `So I'm under pressure, which means I should check extra carefully.`,
        explanation: `Needing it doesn't make it real.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the need to the story it makes people believe.`,
        pairs: [
          [`Deep debt`, `A shortcut to riches`],
          [`Fear of a crash`, `"I can sell before it happens"`],
          [`Feeling behind`, `"Everyone's getting rich but me"`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `How did Sam react to Maya's questions?`,
        options: [
          { text: `He got annoyed: questions felt like attacks` },
          { text: `He answered them all`, why: `He couldn't.` },
          { text: `He thanked her and walked away`, why: `He invested.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the warning.`,
        tiles: [`Wanting`, `it`, `doesn't`, `make`, `it`, `true`],
        distractors: [`real`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how Sam got pulled in.`,
        lines: [`He feels behind`, `He hears of 40% a year`, `Maya asks hard questions`, `He feels attacked`, `He puts in $2,500`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one money story you really want to be true. Then write the one question you've been avoiding about it.`,
    starters: [`I want it to be true that...`, `The question I've avoided:...`],
  },
  deepen: {
    title: `Hope as a sales tool`,
    summary: `Scams and too-good products rarely work by fooling people about facts. They work by offering exactly what someone is desperate for, so the person does the convincing themselves. The best protection isn't being clever. It's noticing when you want something very badly, and slowing down then.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 18 (the more you want something to be true, the more likely you are to believe a story that overestimates the odds of it being true). Sam's coin group is Teyro's.`,
};

export default lesson;

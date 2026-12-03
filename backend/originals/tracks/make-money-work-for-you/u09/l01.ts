import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 1 — obstacle 1, fear: think like a Texan; failure inspires winners. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Think Like a Texan`,
  summary: `Even after you know how money works, five things can still stop you. The first is fear of losing money. Before every big deal, when rich dad was nervous, he told the boys the same story: a military defeat that Texans still shout about with pride.`,
  minutes: 12,
  outcomes: [
    `Name the five obstacles`,
    `Explain how winners and losers treat failure differently`,
    `Tell why rich dad loved the Alamo story`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Remember the Alamo`,
      beats: [
        { speaker: `narrator`, text: `"I've never met a rich person who has never lost money," Robert writes. "But I've met a lot of poor people who have never lost a dime, investing, that is."` },
        { speaker: `narrator`, text: `Whenever rich dad was about to go into a big deal and felt nervous, he told the boys about Texas. The Alamo: brave people who chose to fight with no hope of winning. A tragic defeat. "They got their butts kicked."` },
      ],
      choice: {
        prompt: `So how do Texans handle that failure?`,
        options: [
          { text: `They bury it and never speak of it`, outcome: `The opposite. "Texans don't bury their failures. They get inspired by them."` },
          { text: `They shout "Remember the Alamo!"`, outcome: `Yes. They turned a great failure into a rallying cry, "as well as a tourist destination that makes them millions". Rich dad said it's the formula for all winners.`, best: true },
          { text: `They blame the generals`, outcome: `No blame. They take failure and turn it into inspiration.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Failure inspires winners`,
      html:
        `<p>Robert lists five reasons financially literate people still don't build big asset columns: <strong>fear, cynicism, laziness, bad habits and arrogance.</strong> Fear is first.</p>` +
        `<p>"It's not having fear that's the problem. It's how you handle fear." It's okay to be a coward about money, he says: we're all heroes at something and cowards at something else. A friend's wife, an emergency-room nurse, flies into action at the sight of blood and runs away when he mentions investing. Robert sees blood and passes out.</p>` +
        `<p>Rich dad's line: <strong>"People are so afraid of losing that they lose."</strong> For most people, the pain of losing money is far greater than the joy of being rich. As the Texans say: "Everyone wants to go to heaven, but no one wants to die."</p>` +
        `<p><strong>"Failure inspires winners. Failure defeats losers."</strong> That's the biggest secret of winners, he says, and there's a big difference between hating to lose and being afraid to lose.</p>`,
    },
  ],
  apply: {
    scenario: `Fear, and how winners handle it.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Robert's five obstacles, in his order.`,
        lines: [`Fear`, `Cynicism`, `Laziness`, `Bad habits`, `Arrogance`],
      },
      {
        kind: `fillBlank`,
        prompt: `The biggest secret of winners.`,
        template: `Failure [[1]] winners. Failure [[2]] losers.`,
        blanks: [[`inspires`], [`defeats`]],
        distractors: [`scares`, `helps`],
      },
      {
        kind: `mcq`,
        prompt: `What's the real problem with fear, according to Robert?`,
        options: [
          { text: `How you handle it` },
          { text: `Having it at all`, why: `Everyone has it, even the rich.` },
          { text: `Other people seeing it`, why: `It's how you handle it.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Winner's reaction or loser's reaction to a $500 loss?`,
        groups: [`Loser`, `Winner`],
        items: [
          { text: `"Never again. Investing is a scam."`, group: 0 },
          { text: `"I hate that. What did it teach me?"`, group: 1 },
          { text: `"I'll sue someone."`, group: 0 },
          { text: `"That's my rallying cry for the next deal."`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's line.`,
        tiles: [`People`, `are`, `so`, `afraid`, `of`, `losing`, `that`, `they`, `lose.`],
        distractors: [`win.`],
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad tell the Alamo story before big deals?`,
        options: [
          { text: `To scare the boys`, why: `It gave him strength.` },
          { text: `It reminded him he could turn a loss into a win` },
          { text: `He'd been there`, why: `It was about how to handle failure.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `Finish the Texan saying: "Everyone wants to go to heaven, but no one wants to ___." (one word)`,
        answers: [`die`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Kim's attitude to her first investment. Which line is fear running things?`,
        lines: [`I've done my homework.`, `I won't invest until I'm sure I can never lose.`, `If I lose, I'll learn and go again.`],
        bug: 1,
        fix: `I'll invest what I can afford to learn with.`,
        explanation: `"I've never met a rich person who has never lost money."`,
      },
      {
        kind: `mcq`,
        prompt: `What's the difference Robert draws about losing?`,
        options: [
          { text: `There's no difference`, why: `He says it's a big one.` },
          { text: `Rich people enjoy losing`, why: `"Show me a happy loser, and I'll show you a loser."` },
          { text: `Hating to lose is different from being afraid to lose` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their line.`,
        pairs: [
          [`Fran Tarkenton`, `Winning means being unafraid to lose`],
          [`John D. Rockefeller`, `Turn every disaster into an opportunity`],
          [`Rich dad`, `Show me a happy loser, and I'll show you a loser`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your biggest money loss or failure so far. Now turn it into a rallying cry: what does it make you determined to do next?`,
    starters: [`My biggest money loss:...`, `What it taught me:...`, `My rallying cry:...`],
  },
  deepen: {
    title: `Go big`,
    summary: `Rich dad liked the Texas attitude to risk: "They're proud when they win, and they brag when they lose." A Texan saying: "If you're going to go broke, go big. You don't want to admit you went broke over a duplex." Robert also quotes the American response to Pearl Harbor as a loss turned into a rallying cry that became the reason to win.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Obstacles: the five reasons (fear, cynicism, laziness, bad habits, arrogance), "never met a rich person who has never lost money", how you handle fear, the ER nurse, Texans and the Alamo, "go broke, go big", "people are so afraid of losing that they lose", Fran Tarkenton, "everyone wants to go to heaven but no one wants to die", "failure inspires winners, failure defeats losers", Rockefeller, Pearl Harbor, hating losing vs being afraid to lose, "show me a happy loser". Retold in our own words.`,
};

export default lesson;

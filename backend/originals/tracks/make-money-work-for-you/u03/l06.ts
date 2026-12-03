import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 6 — stop digging: the mirror vs the crowd, and the money dogma people repeat without thinking. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Stop Digging`,
  summary: `"Your home is your biggest investment." "Diversify." "Get a safe job." People repeat these lines without asking if they make sense. Robert's father told him about three Japanese powers. The one that matters most here is a mirror.`,
  minutes: 12,
  outcomes: [
    `Name the three powers: the sword, the jewel and the mirror`,
    `Spot money dogma that people repeat out of fear`,
    `Ask "Does this make sense?" before following the crowd`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `"Your home is your biggest investment."`, isFact: false, explain: `Rich dad: if your house is your largest investment, you're in trouble. It takes money out every month.` },
        { text: `"You get a tax break for going into greater debt, so it's smart."`, isFact: false, explain: `The deduction covers only interest. You still pay the debt, and everything else, with after-tax money.` },
        { text: `"Work harder and you'll get ahead."`, isFact: false, explain: `Each of the three bosses takes a bigger share of your extra effort.` },
        { text: `Many money problems come from trying to keep up with the Joneses.`, isFact: true, explain: `Robert's own line. Spending to look like the neighbours is fear of standing out, dressed up as success.` },
      ],
    },
    {
      kind: `reading`,
      title: `The sword, the jewel and the mirror`,
      html:
        `<p>Robert's father told him the Japanese were aware of three powers. <strong>The sword</strong>: the power of weapons. <strong>The jewel</strong>: the power of money ("he who has the gold makes the rules"). <strong>The mirror</strong>: the power of self-knowledge, the most treasured of the three.</p>` +
        `<p>Most people let the power of money control them. They get up and work harder without asking whether what they do makes sense. If they used the mirror, they'd ask: <strong>"Does this make sense?"</strong></p>` +
        `<p>Instead, they follow the crowd. Why? The same reason people fear public speaking more than death: fear of standing out, of criticism, of ridicule, of being an outcast. <strong>The fear of being different stops people looking for new ways to solve their problems.</strong> So they repeat what they've been told: "Diversify." "Get a bill-consolidation loan." "Mutual funds are safe." "When I get a raise, I'll buy us a bigger house."</p>`,
    },
  ],
  apply: {
    scenario: `The mirror vs the crowd.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each power to what it stands for.`,
        pairs: [
          [`The sword`, `Weapons`],
          [`The jewel`, `Money`],
          [`The mirror`, `Self-knowledge`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which of the three powers was the most treasured?`,
        options: [
          { text: `The sword`, why: `It was the mirror.` },
          { text: `The jewel`, why: `Money controls most people. The mirror was most treasured.` },
          { text: `The mirror` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the mirror's question.`,
        tiles: [`Does`, `this`, `make`, `sense?`],
        distractors: [`money`, `everyone`],
      },
      {
        kind: `sortGroups`,
        prompt: `Crowd dogma, or mirror thinking?`,
        groups: [`Crowd dogma`, `Mirror thinking`],
        items: [
          { text: `"Get a safe job. Don't take risks."`, group: 0 },
          { text: `"Which column will this go in?"`, group: 1 },
          { text: `"When I get a raise, I'll buy a bigger house."`, group: 0 },
          { text: `"Does this make sense for my statement?"`, group: 1 },
          { text: `"It's a promotion, so take it."`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Why people conform.`,
        template: `The fear of being [[1]] prevents most people from seeking new ways to solve their problems.`,
        blanks: [[`different`]],
        distractors: [`poor`, `late`],
      },
      {
        kind: `mcq`,
        prompt: `What did Robert say causes the fear of public speaking?`,
        options: [
          { text: `Fear of ostracism, criticism and standing out` },
          { text: `Lack of practice`, why: `He named social fears.` },
          { text: `Bad teachers`, why: `Not his point.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Many money problems come from trying to keep up with the ______. (one word)`,
        answers: [`joneses`, `jones`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Ali's thinking about a new car. Which line is the crowd talking?`,
        lines: [`Will this car put money in my pocket or take it out?`, `Everyone at work drives one, so I should too.`, `Could an asset pay for it first?`],
        bug: 1,
        fix: `What makes sense for my own numbers?`,
        explanation: `Keeping up with colleagues is the fear of standing out, not a reason.`,
      },
      {
        kind: `orderLines`,
        prompt: `Using the mirror, step by step.`,
        lines: [`Hear the popular advice`, `Notice the fear of being different`, `Ask "Does this make sense?"`, `Check it against your statement`],
      },
      {
        kind: `mcq`,
        prompt: `"If you find you have dug yourself into a hole..." What comes next?`,
        options: [
          { text: `"...dig faster."`, why: `The opposite.` },
          { text: `"...stop digging."` },
          { text: `"...call the bank."`, why: `More debt is more digging.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one piece of money advice you've followed because "everyone does it". Then ask "Does this make sense?" and write your honest answer.`,
    starters: [`Advice I followed because everyone does:...`, `Does it make sense for me?...`],
  },
  deepen: {
    title: `Separate from the crowd`,
    summary: `By 16, Robert and Mike began to have problems at school. They weren't bad kids. They sat in on rich dad's meetings with bankers, lawyers and accountants, and grew distant from teachers who said money wasn't important. Rich dad hated the words "we have to do it this way because everyone else does". He also hated "can't". To get him to do something, you only had to say "I don't think you can do it."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: the three Japanese powers (sword, jewel, mirror), the golden rule ("he who has the gold makes the rules"), "Does this make sense?", following the crowd, the dogma list ("diversify", "your home is an asset/your biggest investment", "tax break for greater debt", "get a safe job", "bill-consolidation loan", "mutual funds are safe", "when I get a raise I'll buy a bigger house"), fear of public speaking and ostracism, keeping up with the Joneses, Robert and Mike separating from the crowd at 16, rich dad hating "can't". Retold in our own words.`,
};

export default lesson;

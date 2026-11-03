import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 7 — knowledge is power: the tax man is the biggest bully; be smart and you won't be pushed around. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Knowledge Is Power`,
  summary: `Remember Robert at nine, made to wait an hour in rich dad's living room? Rich dad wanted him to feel the power, and want it. Years later he told the boys who the biggest bully really is. It isn't the boss.`,
  minutes: 12,
  outcomes: [
    `Explain rich dad's link between money, knowledge and power`,
    `Name the biggest bully, in rich dad's words`,
    `Give an example of a legal rule most people never use`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The biggest bully`,
      html:
        `<p>Rich dad made nine-year-old Robert wait on purpose. He wanted him to recognise his power, and to want that power one day. He always reminded the boys: <strong>knowledge is power.</strong> And with money comes power that needs the right knowledge to keep and multiply.</p>` +
        `<p>"If you work for money, you give the power to your employer. <strong>If money works for you, you keep the power and control it.</strong>"</p>` +
        `<p>Rich dad told the boys the biggest bully wasn't the boss or the supervisor. <strong>It was the tax man,</strong> who will always take more if you let him. "If you're ignorant, it's easy to be bullied. If you know what you're talking about, you have a fighting chance."</p>` +
        `<p>So he paid for smart tax accountants and lawyers; it was cheaper than paying more tax than the law required. He knew the law because he was law-abiding, and because it was expensive not to know it. <strong>"Be smart and you won't be pushed around as much." "If you know you're right, you're not afraid of fighting back."</strong></p>`,
    },
    {
      kind: `explore`,
      title: `A rule most people never use`,
      text: `"1031" is jargon for a section of the US tax code. It lets a seller delay paying tax on a property sold at a gain, by exchanging it for a more expensive property. As long as you keep trading up, you're not taxed on the gains until you sell out.`,
      hotspots: [
        { phrase: `delay paying tax`, note: `Not avoid: delay. The money that would have gone in tax stays in the asset column and keeps working.` },
        { phrase: `keep trading up`, note: `This is Robert's real estate strategy from Chapter 4: start small, trade up, and let the value grow.` },
        { phrase: `until you sell out`, note: `Robert: people who don't use legal tax savings like this are missing a great chance to build their asset columns.` },
      ],
    },
  ],
  apply: {
    scenario: `Knowledge, money and power.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Who did rich dad say was the biggest bully?`,
        options: [
          { text: `The boss`, why: `He said not the boss.` },
          { text: `The tax man` },
          { text: `The bank`, why: `He named the tax man.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on power.`,
        template: `If you work for money, you give the power to your [[1]]. If money works for you, you [[2]] the power.`,
        blanks: [[`employer`, `boss`], [`keep`]],
        distractors: [`bank`, `lose`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's best lesson.`,
        tiles: [`Be`, `smart`, `and`, `you`, `won't`, `be`, `pushed`, `around.`],
        distractors: [`rich`],
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad pay so much for accountants and lawyers?`,
        options: [
          { text: `It was cheaper than paying the government more than he had to` },
          { text: `To impress people`, why: `It was about cost.` },
          { text: `Because he didn't understand money`, why: `He understood it well.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `What number is the US tax rule that lets you delay tax by trading up properties? (a number)`,
        answers: [`1031`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Pushed around, or has a fighting chance?`,
        groups: [`Pushed around`, `Fighting chance`],
        items: [
          { text: `Pays more tax out of fear of the government`, group: 0 },
          { text: `Knows the rules and uses the legal ones`, group: 1 },
          { text: `Never asks what deductions exist`, group: 0 },
          { text: `Pays a good accountant`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad make nine-year-old Robert wait an hour?`,
        options: [
          { text: `He forgot about him`, why: `He did it on purpose.` },
          { text: `He was busy`, why: `It was deliberate.` },
          { text: `So Robert would recognise his power, and want it one day` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Mina's approach to tax. Which line hands the bully more?`,
        lines: [`I'll learn which deductions apply to me.`, `I'll skip deductions I'm allowed, in case they look suspicious.`, `I'll ask a good accountant to check my return.`],
        bug: 1,
        fix: `I'll claim every deduction I'm legally allowed.`,
        explanation: `Robert was shocked how many people pay more than they need to, simply out of fear.`,
      },
      {
        kind: `orderLines`,
        prompt: `Trading up with a 1031 exchange.`,
        lines: [`Buy a small property`, `It rises in value`, `Exchange it for a bigger one`, `Tax on the gain is delayed`, `Repeat`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each rich dad line to its meaning.`,
        pairs: [
          [`Knowledge is power`, `What you know protects your money`],
          [`If you know you're right...`, `...you're not afraid to fight back`],
          [`The tax man takes more if you let him`, `Ignorance is expensive`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: find one legal tax rule where you live that you didn't know about (an allowance, a relief, a tax-free account). Write what it is and whether it applies to you.`,
    starters: [`A legal tax rule I didn't know:...`, `Does it apply to me?...`],
  },
  deepen: {
    title: `Afraid of the government`,
    summary: `Robert says he's constantly shocked by the number of people who pay more tax, or take fewer deductions, simply because they're afraid of the government. He knows governments make mistakes, and that being intimidated is real. But working from January to May for the government is a high price to pay for that fear.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 4: rich dad making nine-year-old Robert wait to recognise his power, "knowledge is power", "if you work for money, you give the power to your employer; if money works for you, you keep the power", "the biggest bully was not the boss but the tax man", "if you're ignorant, it's easy to be bullied", paying smart tax accountants and attorneys, "it was expensive to not know the law", "be smart and you won't be pushed around as much", "if you know you're right, you're not afraid of fighting back", Section 1031, people paying more tax out of fear. Retold in our own words.`,
};

export default lesson;

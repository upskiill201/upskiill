import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 2 — control predicts happiness better than income. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Own Your Mornings`,
  summary: `What makes people happy? Not the salary or the house. The strongest link researchers found was a sense of control over your own life.`,
  minutes: 11,
  outcomes: [
    `Explain the link between control and happiness`,
    `See why richer generations aren't always happier`,
    `Find small ways to take back control of your time`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The control dividend`,
      html:
        `<p>A large study of wellbeing in America looked for what most reliably predicted happiness. It wasn't income, or a nice home, or a prestigious job. It was <strong>having a strong sense of control over your own life</strong>: doing what you want, when you want, with whom you want, for as long as you want.</p>` +
        `<p>Here's the strange part. Many people today earn far more than their grandparents did, and own bigger homes and more things. But plenty aren't happier, partly because they have less control over their time: longer commutes, jobs that follow them home on their phones, schedules set by someone else.</p>` +
        `<p>Ray's grandfather worked in a factory. When the whistle blew, work was over. Maya's work follows her everywhere: messages from patients, shift changes at midnight. More money, less control.</p>`,
    },
    {
      kind: `check`,
      question: `What most reliably predicted happiness in the big wellbeing study?`,
      options: [`A high income`, `A sense of control over your life`, `A big house`],
      answer: 1,
      explanation: `Doing what you want, when you want, with whom you want.`,
    },
  ],
  apply: {
    scenario: `Control and happiness.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did the study find most reliably predicted happiness?`,
        options: [
          { text: `A prestigious job`, why: `Not the strongest link.` },
          { text: `Income`, why: `Not the strongest link either.` },
          { text: `A strong sense of control over your own life` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `What control means.`,
        template: `Doing what you want, [[1]] you want, with [[2]] you want.`,
        blanks: [[`when`], [`whom`, `who`]],
        distractors: [`why`, `what`],
      },
      {
        kind: `sortGroups`,
        prompt: `Adds control or takes it away?`,
        groups: [`Adds control`, `Takes it away`],
        items: [
          { text: `A shorter commute`, group: 0 },
          { text: `Work messages at midnight`, group: 1 },
          { text: `Choosing your own hours`, group: 0 },
          { text: `A big loan that ties you to a job`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why aren't many richer people today happier than their grandparents?`,
        options: [
          { text: `They have less control over their time` },
          { text: `They have fewer things`, why: `They have more.` },
          { text: `Money makes people sad`, why: `Not exactly; control is the missing piece.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their working life.`,
        pairs: [
          [`Ray's grandfather`, `Work ended when the whistle blew`],
          [`Maya`, `Work follows her on her phone`],
          [`Nora at 55`, `Worked Saturdays by choice`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `One word: the thing that best predicted happiness in the study.`,
        answers: [`control`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's happiness plan. Which line forgets about control?`,
        lines: [`I'll save so I'm not stuck in a job I hate.`, `I'll take the highest-paying job even if it owns my evenings.`, `I'll keep my costs low so I have options.`],
        bug: 1,
        fix: `I'll weigh pay against how much of my time it takes.`,
        explanation: `More pay with no control often isn't more happiness.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's idea.`,
        tiles: [`Control`, `beats`, `income`],
        distractors: [`luck`],
      },
      {
        kind: `mcq`,
        prompt: `Which small step gives Maya back some control this week?`,
        options: [
          { text: `Buying a nicer phone`, why: `That's a thing, not control.` },
          { text: `Turning off work messages after 8 p.m.` },
          { text: `Taking every extra shift`, why: `That gives control away.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Thing or time?`,
        groups: [`Buys a thing`, `Buys time`],
        items: [
          { text: `A bigger TV`, group: 0 },
          { text: `Three months of savings`, group: 1 },
          { text: `Paying off a loan early`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one part of your week where you have no control. What would it cost, in money, to get some control back?`,
    starters: [`I have no control over...`, `To get it back would cost about...`],
  },
  deepen: {
    title: `The job you never leave`,
    summary: `A factory job used physical tools you left at the factory. Many modern jobs use your brain, which comes home with you. You can be at your child's game and still be thinking about tomorrow's meeting. That's one reason higher pay doesn't always feel like a better life: the job quietly takes your time even when you're not at work.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 7 (a large wellbeing study found control over one's life the strongest predictor of happiness; richer than before but not happier; knowledge work you never leave). Paraphrased.`,
};

export default lesson;

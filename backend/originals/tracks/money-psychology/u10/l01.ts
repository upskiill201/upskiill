import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 1 — be humble when things go well, kind when they go wrong. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Humble Up, Kind Down`,
  summary: `Maya's fund is up 22% this year. Theo lost his biggest client. Nora's notebook has one line for both of them.`,
  minutes: 12,
  outcomes: [
    `Stay humble when money goes well`,
    `Be kind to yourself and others when it goes wrong`,
    `Remember luck and risk in both directions`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Two news days`,
      beats: [
        { speaker: `narrator`, text: `Maya checks her yearly statement: the fund is up 22%. For a moment she feels brilliant. "I'm actually good at this."` },
        { speaker: `narrator`, text: `The same evening, Theo calls. His biggest client has gone bust, taking a third of his commission with it. "I'm useless," he says. "I should have seen it."` },
        { speaker: `narrator`, text: `Maya opens the notebook to the page Nora marked "Read this when things go very well or very badly."` },
        { speaker: `narrator`, text: `It says: "When it goes well, remember luck helped. When it goes badly, remember risk was always there. Humble up, kind down."` },
      ],
      choice: {
        prompt: `What does "humble up, kind down" ask of Maya and Theo?`,
        options: [
          { text: `Maya should feel proud, Theo should feel ashamed`, outcome: `That's the trap: too much credit up, too much blame down.` },
          { text: `Maya stays humble about her 22%; Theo is kind to himself about the client`, outcome: `That's it. Luck helped Maya. Risk hit Theo. Neither result is all about them.`, best: true },
          { text: `They should both ignore their results`, outcome: `Look at results, just don't read too much character into them.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Luck and risk, one last time`,
      html:
        `<p>You met luck and risk in Chapter 1: two sides of the same coin, both outside your control. This is how to live with them day to day.</p>` +
        `<p>When things go well, <strong>be humble</strong>: luck played a part, and it may not repeat. That stops you taking bigger and bigger risks. When things go badly, <strong>be kind</strong>: risk was always there, and you may have decided well anyway. That stops you quitting a good plan.</p>`,
    },
  ],
  apply: {
    scenario: `Two news days.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Maya's fund is up 22%. What's the humble view?`,
        options: [
          { text: `"I'm a natural investor."`, why: `Too much credit.` },
          { text: `"I should invest more aggressively now."`, why: `That's how good years lead to big mistakes.` },
          { text: `"My plan was good, and luck helped this year."` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's line.`,
        template: `Humble [[1]], kind [[2]].`,
        blanks: [[`up`], [`down`]],
        distractors: [`left`, `out`],
      },
      {
        kind: `sortGroups`,
        prompt: `Humble up, or kind down?`,
        groups: [`Humble up`, `Kind down`],
        items: [
          { text: `"Luck helped my great year."`, group: 0 },
          { text: `"Risk hit me; my decision may still have been fine."`, group: 1 },
          { text: `"This result may not repeat."`, group: 0 },
          { text: `"One bad year doesn't make me useless."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why stay humble in a great year?`,
        options: [
          { text: `It stops you taking bigger and bigger risks` },
          { text: `So others like you`, why: `Nice, but not the money reason.` },
          { text: `Taxes are lower`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `By what percent was Maya's fund up? (a number)`,
        answers: [`22`, `22%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's thoughts. Which line isn't "kind down"?`,
        lines: [`My client went bust.`, `I couldn't have known their finances.`, `I'm useless and should quit sales.`],
        bug: 2,
        fix: `This was risk; I'll add more clients so no single one matters this much.`,
        explanation: `One piece of bad luck isn't a verdict on him.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the result to the right response.`,
        pairs: [
          [`A great year`, `Humility`],
          [`A bad year`, `Kindness`],
          [`Someone else's failure`, `Compassion`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why be kind to yourself in a bad year?`,
        options: [
          { text: `Because nothing is ever your fault`, why: `Sometimes it is; often it's risk.` },
          { text: `It stops you quitting a good plan` },
          { text: `It feels nice`, why: `It also protects your plan.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reminder.`,
        tiles: [`Luck`, `and`, `risk`, `cut`, `both`, `ways`],
        distractors: [`never`],
      },
      {
        kind: `orderLines`,
        prompt: `Order the two news days.`,
        lines: [`Maya sees her fund up 22%`, `She feels brilliant`, `Theo loses his biggest client`, `Maya reads "humble up, kind down"`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one money win you've been taking full credit for and one loss you've been blaming yourself for. Rewrite each with luck or risk in it.`,
    starters: [`My win, with luck in it:...`, `My loss, with risk in it:...`],
  },
  deepen: {
    title: `Judging other people, too`,
    summary: `The same rule applies to how you see others. The rich neighbour may be less brilliant than he looks; the friend who lost money may have decided well. Being slow to praise and slow to blame, yourself included, is one of the quieter signs of someone who understands money.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 19 (be humble when things go right and forgiving/compassionate when they go wrong; luck and risk). Teyro characters.`,
};

export default lesson;

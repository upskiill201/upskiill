import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 8 — let go of sunk costs; changing your mind is allowed. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Let Go of Sunk Costs`,
  summary: `Theo spent $9,000 on a real-estate course and two years trying to make it work. He hates it. "But I've already put so much in." That's the trap.`,
  minutes: 11,
  outcomes: [
    `Explain what a sunk cost is`,
    `Stop letting past spending trap future choices`,
    `Change your mind without shame`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `If you've invested a lot in something, you should keep going so it isn't wasted.`, isFact: false, explain: `That money and time are gone whatever you do next. The only question is what's best from here.` },
        { text: `A sunk cost is money or time already spent that you can't get back.`, isFact: true, explain: `It's in the past. It shouldn't decide your future.` },
        { text: `Changing your mind about a goal is a sign of failure.`, isFact: false, explain: `You're a different person than when you started. Updating your goals is healthy.` },
        { text: `Sunk costs can make people stay in jobs, degrees and investments that no longer fit them.`, isFact: true, explain: `"I've come this far" keeps many people walking the wrong road.` },
      ],
    },
    {
      kind: `reading`,
      title: `Theo's course`,
      html:
        `<p>Theo paid $9,000 for a real-estate course at 21 and spent two years of weekends on it. He's sold nothing and dreads every viewing. He loves his sales job.</p>` +
        `<p>"If I quit now, the $9,000 is wasted," he says. Maya: "It's spent either way. The question is whether you want to spend the next two years on it too."</p>` +
        `<p>The $9,000 is a <strong>sunk cost</strong>. It's gone. Letting it decide the future just adds more cost to it. People change. The plans they made should be allowed to change too.</p>`,
    },
  ],
  apply: {
    scenario: `Theo's $9,000 course.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What is a sunk cost?`,
        options: [
          { text: `Money or time already spent that you can't get back` },
          { text: `A cost that keeps rising`, why: `Not the definition.` },
          { text: `Money in a savings account`, why: `That's not sunk.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Maya's answer.`,
        template: `It's [[1]] either way. The question is the next two [[2]].`,
        blanks: [[`spent`, `gone`], [`years`]],
        distractors: [`saved`, `dollars`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did Theo's course cost, in dollars?`,
        answers: [`9000`, `9,000`, `$9,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `sortGroups`,
        prompt: `Sunk cost thinking or fresh thinking?`,
        groups: [`Sunk cost thinking`, `Fresh thinking`],
        items: [
          { text: `"I've come this far, I can't stop now."`, group: 0 },
          { text: `"From here, what's best for me?"`, group: 1 },
          { text: `"I paid for it, so I have to use it."`, group: 0 },
          { text: `"I'm a different person now. My plan can change."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Should Theo keep going with real estate to avoid "wasting" $9,000?`,
        options: [
          { text: `Yes, or the money is wasted`, why: `The money is gone either way.` },
          { text: `Yes, he must finish what he starts`, why: `Not if the road is wrong.` },
          { text: `Only if, from here, it's what he wants. The $9,000 shouldn't decide` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Maya's thinking about her degree. Which line is the sunk-cost trap?`,
        lines: [`I love physical therapy now.`, `I spent four years on law prep before I switched.`, `I should go back to law so those years aren't wasted.`],
        bug: 2,
        fix: `Those years taught me what I don't want. I'll stay where I'm happy.`,
        explanation: `Past years shouldn't trap her in a future she doesn't want.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the sunk cost to the fresh question.`,
        pairs: [
          [`A $9,000 course`, `Do I want to keep doing this?`],
          [`Four years of law prep`, `What do I want now?`],
          [`A share that fell 60%`, `Would I buy it today?`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is changing your mind about goals healthy?`,
        options: [
          { text: `It isn't`, why: `You'll change; your plans should be allowed to.` },
          { text: `You're a different person than when you set the goal` },
          { text: `Goals don't matter`, why: `They do; they just change.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the fresh question.`,
        tiles: [`From`, `here,`, `what's`, `best?`],
        distractors: [`wasted`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how to escape a sunk cost.`,
        lines: [`Name what's already spent`, `Accept it's gone either way`, `Ask what's best from here`, `Decide without the past cost`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: name one thing you keep paying for, or doing, mainly because of what you've already put in. Ask "from here, what's best?" and write the answer.`,
    starters: [`I keep going with ... because I've already...`, `From here, the best choice is...`],
  },
  deepen: {
    title: `Sunk costs in investing`,
    summary: `Investors often hold a share that's fallen a lot "until it gets back to what I paid". But what you paid is a sunk cost; the market doesn't know or care. The useful question is the same as Theo's: knowing what I know today, would I buy this now? If not, the price you once paid is no reason to keep it.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 14 (accept that you'll change your mind; sunk costs anchor decisions made by a past self). Theo's course is Teyro's.`,
};

export default lesson;

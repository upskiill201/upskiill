import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 3 — manage money so you can sleep at night. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Sleep-Well Money`,
  summary: `The best test of a money plan isn't in any spreadsheet. It's whether you can sleep. Maya uses it on everything she owns.`,
  minutes: 11,
  outcomes: [
    `Use "can I sleep?" as a money test`,
    `See why sleep-well plans are personal`,
    `Adjust one thing that keeps you up`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The sleep test`,
      html:
        `<p>There's no single best money plan. There's the plan that lets <em>you</em> sleep. For Nora that meant lots of cash, no debt and a paid-off house. For someone else it might mean a little more in shares, or less.</p>` +
        `<p>Maya runs the sleep test on her money. Fund: sleeps fine, she's paid the ticket before. Cash: sleeps very well. The $2,000 she'd thought about putting into Sam's latest idea: she lay awake just imagining it. Answer found.</p>` +
        `<p>A plan that keeps you up at night is a plan you'll abandon. Sleep is a quiet way of telling you what you'll stick with, which, as you know by now, is the plan that wins.</p>`,
    },
    {
      kind: `check`,
      question: `Why is "can I sleep?" a good money test?`,
      options: [`Sleep is good for your health`, `A plan that keeps you up is one you'll abandon`, `Banks require it`],
      answer: 1,
      explanation: `Sleep points to the plan you'll stick with.`,
    },
  ],
  apply: {
    scenario: `The sleep test.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Maya decide about Sam's latest idea?`,
        options: [
          { text: `Put in $2,000`, why: `She lay awake just imagining it.` },
          { text: `Put in double`, why: `No.` },
          { text: `Skip it: she couldn't sleep just thinking about it` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Sleep-well money, or keeps-you-up money?`,
        groups: [`Sleep well`, `Keeps you up`],
        items: [
          { text: `Six months of cash`, group: 0 },
          { text: `A loan against your car to buy a coin`, group: 1 },
          { text: `A broad fund you understand`, group: 0 },
          { text: `A bet you check every hour`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The test.`,
        template: `A plan that keeps you [[1]] at night is a plan you'll [[2]].`,
        blanks: [[`up`], [`abandon`, `quit`]],
        distractors: [`rich`, `love`],
      },
      {
        kind: `mcq`,
        prompt: `Is there one sleep-well plan for everyone?`,
        options: [
          { text: `No: it's personal; Nora's version won't suit everyone exactly` },
          { text: `Yes, all cash`, why: `That costs decades of growth for most.` },
          { text: `Yes, all shares`, why: `Many people couldn't sleep with that.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much was Maya thinking of putting into Sam's idea, in dollars?`,
        answers: [`2000`, `2,000`, `$2,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Ray's plan. Which line fails his sleep test?`,
        lines: [`Keep six months of cash.`, `Start investing $200 a month.`, `Put all $40,000 into shares tomorrow.`],
        bug: 2,
        fix: `Move in gradually, at a pace I can sleep with.`,
        explanation: `After 2009, Ray would lie awake. He'd sell at the first drop.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their sleep-well setup.`,
        pairs: [
          [`Nora`, `Lots of cash, no debt, paid-off house`],
          [`Maya`, `Six months of cash, a broad fund`],
          [`Ray`, `Small, gradual steps into shares`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What is sleep really telling you, money-wise?`,
        options: [
          { text: `How much you'll earn`, why: `Not that.` },
          { text: `Which plan you'll stick with` },
          { text: `What the market will do`, why: `Nobody knows that.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the test.`,
        tiles: [`Can`, `I`, `sleep`, `with`, `this?`],
        distractors: [`win`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's sleep test.`,
        lines: [`List what she owns`, `Imagine each one falling`, `Notice what keeps her up`, `Change that one thing`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: run the sleep test on each part of your money. Write the one thing that keeps you up, and one change that would fix it.`,
    starters: [`What keeps me up:...`, `The change:...`],
  },
  deepen: {
    title: `The universal guideline`,
    summary: `People's money situations, goals and nerves differ so much that very little advice fits everyone. "Manage your money in a way that helps you sleep at night" is one of the few that does, because it adapts to each person automatically.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 19 (manage your money in a way that helps you sleep at night; the closest thing to a universal guideline). Teyro characters.`,
};

export default lesson;

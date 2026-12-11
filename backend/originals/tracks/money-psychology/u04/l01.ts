import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 1 — the highest dividend money pays is control over your time. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `The Best Thing Money Buys`,
  summary: `Maya's manager wants her on weekend shifts again. She can't say no. Nora's notebook says that's exactly what money is for.`,
  minutes: 12,
  outcomes: [
    `Explain why control over your time is money's biggest payoff`,
    `See savings as freedom, not just a number`,
    `Name one place you'd like more control`,
  ],
  learn: [
    {
      kind: `story`,
      title: `"I can do whatever I want today"`,
      beats: [
        { speaker: `narrator`, text: `Friday, 6 p.m. Maya's clinic manager catches her at the door. "We're short again. I need you Saturday and Sunday." It's the third weekend this month.` },
        { speaker: `narrator`, text: `Maya says yes. She always says yes. Her savings would last about three weeks if she lost the job, and her manager knows it.` },
        { speaker: `narrator`, text: `That night she opens the notebook. Nora, aged 55: "School offered early retirement. Took it. Kept Saturdays at the hardware store because I like Earl and I like the customers. Not because I have to. That's the difference."` },
        { speaker: `narrator`, text: `And underneath: "The best thing my money ever bought: waking up and knowing I can do whatever I want today."` },
      ],
      choice: {
        prompt: `What did Nora's money give her that Maya doesn't have yet?`,
        options: [
          { text: `Expensive things`, outcome: `Nora owned very little that was expensive.` },
          { text: `Control over her own time`, outcome: `That's it. She worked because she chose to. Maya works weekends because she can't afford to say no.`, best: true },
          { text: `Status in her town`, outcome: `Most people in town had no idea she was rich.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Money's highest dividend`,
      html:
        `<p>Money can buy lots of things. But the highest form of wealth is being able to wake up and say: <strong>"I can do whatever I want today."</strong></p>` +
        `<p>Savings aren't just a number. A month of savings means you could cope with a month without pay. Six months means you can say no to a boss who keeps taking your weekends. A few years means you can change career, look after a parent or take a job you love that pays less.</p>` +
        `<p>Every dollar you save is a little piece of control over your own time. That is the greatest thing money pays you.</p>`,
    },
  ],
  apply: {
    scenario: `Maya's weekends, Nora's Saturdays.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why can't Maya say no to the weekend shifts?`,
        options: [
          { text: `She loves weekend work`, why: `She's exhausted by it.` },
          { text: `Her savings would only last about three weeks without pay` },
          { text: `Her contract forbids it`, why: `It's money, not the contract.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's line.`,
        template: `The best thing my money ever bought: knowing I can do [[1]] I want [[2]].`,
        blanks: [[`whatever`], [`today`]],
        distractors: [`nothing`, `later`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the savings to the freedom it buys.`,
        pairs: [
          [`A month`, `Cope with a month without pay`],
          [`Six months`, `Say no to a bad boss`],
          [`A few years`, `Change career or care for a parent`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did Nora keep her Saturday job after retiring?`,
        options: [
          { text: `She needed the money`, why: `She didn't.` },
          { text: `Her family made her`, why: `No.` },
          { text: `She liked the people and chose to` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Control over time, or not?`,
        groups: [`Control`, `No control`],
        items: [
          { text: `Taking a job you love that pays less`, group: 0 },
          { text: `Saying yes to every shift because you can't afford not to`, group: 1 },
          { text: `Taking three months off to care for your dad`, group: 0 },
          { text: `Staying in a job you hate because of bills`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `At what age did Nora take early retirement from the school? (a number)`,
        answers: [`55`, `fifty-five`],
        placeholder: `Age`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's view of savings. Which line misses the point?`,
        lines: [`Savings let me say no.`, `Savings are just a number in an app.`, `Savings buy me time.`],
        bug: 1,
        fix: `Savings are pieces of control over my own time.`,
        explanation: `Every saved dollar is freedom, not just a figure.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the highest form of wealth.`,
        tiles: [`I`, `can`, `do`, `whatever`, `I`, `want`, `today`],
        distractors: [`must`],
      },
      {
        kind: `mcq`,
        prompt: `What's the greatest thing money pays you?`,
        options: [
          { text: `Control over your own time` },
          { text: `Nice things`, why: `Nice, but not the greatest.` },
          { text: `Other people's respect`, why: `Lesson 7 shows that isn't for sale.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Working because you choose to`, group: 0 },
          { text: `Working 80-hour weeks to pay for the mansion`, group: 1 },
          { text: `Saving so you can say no`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one thing you'd say no to (or yes to) if you had six months of savings. That's what your saving is buying.`,
    starters: [`With six months saved, I'd...`],
  },
  deepen: {
    title: `Rich, and still not free`,
    summary: `Victor earned millions a year but couldn't take a Saturday off: the mansion's bills needed his bonus. Nora earned a caretaker's wage and could do whatever she liked by 55. Control over your time doesn't depend on how much you earn. It depends on the gap between what you earn and what your life costs.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 7 (control over your time as money's highest dividend; "I can do whatever I want today"; savings as independence). Teyro characters.`,
};

export default lesson;

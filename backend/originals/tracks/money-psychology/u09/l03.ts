import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 3 — the pessimist's trap: extrapolating today's problems without adaptation. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `The Pessimist's Trap`,
  summary: `Pessimists tend to draw today's problem as a straight line into the future, as if nobody will react. People almost always react.`,
  minutes: 11,
  outcomes: [
    `Spot forecasts that ignore how people adapt`,
    `Explain why problems rarely continue in straight lines`,
    `Question gloomy forecasts calmly`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `If a problem is growing today, it will keep growing at the same rate.`, isFact: false, explain: `People notice problems and respond: prices change, inventors invent, habits shift. Straight lines rarely last.` },
        { text: `High prices often lead to new supply and new solutions.`, isFact: true, explain: `When something gets expensive, people find more of it, use less of it, or find alternatives.` },
        { text: `Pessimistic forecasts often assume nobody will react.`, isFact: true, explain: `That's the trap: drawing a line from today without counting human adaptation.` },
        { text: `Because people adapt, nothing bad ever happens.`, isFact: false, explain: `Bad things happen. They just tend not to continue in the straight line the forecast drew.` },
      ],
    },
    {
      kind: `reading`,
      title: `Ray's oil story`,
      html:
        `<p>Ray remembers 2008, when oil prices hit records and his newspaper said they'd keep climbing forever. Then high prices pushed companies to find new ways to drill, cars got more efficient, and prices fell sharply within a few years.</p>` +
        `<p>"I believed the straight line," he admits. "Forgot people would do something about it."</p>`,
    },
  ],
  apply: {
    scenario: `Straight lines and real people.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's the pessimist's trap?`,
        options: [
          { text: `Being too cheerful`, why: `The opposite.` },
          { text: `Saving too much`, why: `Not the trap.` },
          { text: `Drawing today's problem as a straight line, as if nobody will react` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Straight-line forecast, or counts adaptation?`,
        groups: [`Straight line`, `Counts adaptation`],
        items: [
          { text: `"Oil will rise forever."`, group: 0 },
          { text: `"High prices will push people to find alternatives."`, group: 1 },
          { text: `"This shortage will last forever."`, group: 0 },
          { text: `"People will change habits if costs keep rising."`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Ray's admission.`,
        template: `I believed the straight [[1]]. Forgot people would do [[2]] about it.`,
        blanks: [[`line`], [`something`]],
        distractors: [`news`, `nothing`],
      },
      {
        kind: `mcq`,
        prompt: `What happened after oil hit records in 2008?`,
        options: [
          { text: `New drilling methods and efficient cars helped push prices down` },
          { text: `It kept rising forever`, why: `It fell sharply within a few years.` },
          { text: `Nothing changed`, why: `A lot changed.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `In what year did oil hit records in Ray's story?`,
        answers: [`2008`],
        placeholder: `Year`,
      },
      {
        kind: `findBug`,
        prompt: `A forecast Sam shares. Which line is the trap?`,
        lines: [`Rents are rising fast right now.`, `So rents will rise this fast every year forever.`, `Some people may move or build more.`],
        bug: 1,
        fix: `High rents will likely bring more building and people moving.`,
        explanation: `That's a straight line with no adaptation.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the problem to how people adapt.`,
        pairs: [
          [`Expensive fuel`, `More efficient cars`],
          [`High rents`, `More building`],
          [`A shortage`, `New suppliers`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Does adaptation mean nothing bad happens?`,
        options: [
          { text: `Yes, people always fix everything`, why: `Bad things still happen.` },
          { text: `No: bad things happen, they just rarely continue in a straight line` },
          { text: `Yes, the news exaggerates everything`, why: `Not always.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question to ask of any gloomy forecast.`,
        tiles: [`How`, `will`, `people`, `react?`],
        distractors: [`never`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how adaptation bends the line.`,
        lines: [`A problem grows`, `Prices rise`, `People respond`, `The problem slows or reverses`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: take one gloomy forecast you've heard and ask "how will people react?". Write the most likely reaction.`,
    starters: [`The forecast:...`, `How people will likely react:...`],
  },
  deepen: {
    title: `Necessity and invention`,
    summary: `History is full of predicted disasters that didn't arrive in the form forecast, because pressure itself drove change: food shortages met by new farming methods, fuel shortages by new energy sources. Not every problem gets solved, but betting that none will be is usually the wrong bet.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 17 (pessimists extrapolate present trends without accounting for adaptation; 2008 oil prices example). Ray's admission is Teyro's.`,
};

export default lesson;

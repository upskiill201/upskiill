import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 9 — quiet money: spend for yourself, not for the audience. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Quiet Money`,
  summary: `Nora's spending page is short and odd: good boots, a fishing rod, train tickets, a lot of books. Everything on it was for her, not for an audience.`,
  minutes: 11,
  outcomes: [
    `Tell spending for yourself from spending for an audience`,
    `Spend more on what you truly enjoy, and less on show`,
    `Build your own "quiet money" list`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Nora's spending page`,
      text: `Boots, $180: best I ever bought, 11 winters. Fishing rod. Train to see my sister June in Chicago, twice a year. Books, always. New coat? Old one's fine. Bigger TV? Don't watch it. Car? Runs.`,
      hotspots: [
        { phrase: `Boots, $180: best I ever bought, 11 winters`, note: `She didn't avoid spending. She spent well on things she used every day.` },
        { phrase: `Train to see my sister June in Chicago, twice a year`, note: `Money for time with family. The kind of spending older people never regret.` },
        { phrase: `Books, always`, note: `Her one luxury, for herself, not for show.` },
        { phrase: `Bigger TV? Don't watch it.`, note: `She skipped things that were for no one, or for an audience.` },
        { phrase: `Car? Runs.`, note: `The car nobody admires: she didn't need it admired.` },
      ],
    },
    {
      kind: `reading`,
      title: `Spend for yourself`,
      html:
        `<p>Nora wasn't stingy. She spent freely on the things that mattered to her: quality she'd use every day, time with friends, learning. She spent almost nothing on things meant to be seen.</p>` +
        `<p>That's "quiet money": spending that would still make sense if nobody ever saw it. It's usually where your real joy is, and it costs far less than spending for an audience.</p>`,
    },
  ],
  apply: {
    scenario: `Nora's spending page.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Was Nora stingy?`,
        options: [
          { text: `Yes, she bought nothing`, why: `She bought boots, trips, books.` },
          { text: `No: she spent well on what mattered to her, and little on show` },
          { text: `Yes, she never travelled`, why: `She went to Chicago twice a year.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Quiet money.`,
        template: `Spending that would still make sense if [[1]] ever saw it.`,
        blanks: [[`nobody`, `no one`, `no-one`]],
        distractors: [`everyone`, `Nora`],
      },
      {
        kind: `sortGroups`,
        prompt: `Quiet money or show money?`,
        groups: [`Quiet money`, `Show money`],
        items: [
          { text: `Boots you wear every day for 11 winters`, group: 0 },
          { text: `A logo bag for a party`, group: 1 },
          { text: `A train ticket to see your sister`, group: 0 },
          { text: `A bigger TV for guests to see`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many winters did Nora's $180 boots last? (a number)`,
        answers: [`11`, `eleven`],
        placeholder: `Number`,
      },
      {
        kind: `mcq`,
        prompt: `Why did Nora skip the bigger TV?`,
        options: [
          { text: `She couldn't afford it`, why: `She had millions.` },
          { text: `TVs were banned`, why: `No.` },
          { text: `She didn't watch it, so it wasn't for her` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Maya's draft quiet-money list. Which item is really show money?`,
        lines: [`Climbing gym membership (I go 3 times a week).`, `Flights to see Dad at Thanksgiving.`, `Designer trainers so the clinic thinks I'm doing well.`],
        bug: 2,
        fix: `Comfortable trainers I can stand in all day.`,
        explanation: `"So the clinic thinks..." is spending for an audience.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each of Nora's notes to its meaning.`,
        pairs: [
          [`"Books, always."`, `Her own luxury`],
          [`"Car? Runs."`, `No need to be admired`],
          [`"Train to see June"`, `Money for time with family`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does quiet money usually cost less?`,
        options: [
          { text: `You're paying for what you enjoy, not for what impresses` },
          { text: `It's always second-hand`, why: `Not necessarily.` },
          { text: `It's taxed less`, why: `Not the reason.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the test.`,
        tiles: [`Would`, `I`, `buy`, `it`, `if`, `nobody`, `saw?`],
        distractors: [`everyone`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Spending on what you use every day`, group: 0 },
          { text: `A nine-car garage for guests to tour`, group: 1 },
          { text: `Spending on time with friends`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own quiet-money list: three things you'd happily spend more on, even if nobody ever saw. Then one thing you buy mainly for the audience.`,
    starters: [`My quiet money:...`, `My show money:...`],
  },
  deepen: {
    title: `Spending isn't the enemy`,
    summary: `This chapter isn't telling you to stop enjoying money. People who never spend can be as unhappy as people who overspend. The aim is to spend on what genuinely makes your life better, and stop paying for an audience that, as Victor learned at the valet stand, was never really watching.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 8 (spending for admiration rarely works; respect isn't bought). Nora's spending page is Teyro's.`,
};

export default lesson;

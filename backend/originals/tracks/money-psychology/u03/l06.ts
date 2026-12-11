import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 6 — tails drive everything: a few big wins do most of the work. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Three Out of Forty`,
  summary: `Over 50 years Nora bought shares in 40 companies. Most did little. Several went bust. Three of them made most of her fortune.`,
  minutes: 12,
  outcomes: [
    `Explain how a few big winners drive most results`,
    `Stop expecting every choice to work`,
    `See why spreading your money wide catches the winners`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Nora's list of forty`,
      beats: [
        { speaker: `narrator`, text: `At the back of the notebook, Maya finds a list: every company Nora ever bought shares in. Forty names, with a mark beside each.` },
        { speaker: `narrator`, text: `Twelve have a cross: went bust or nearly so. Twenty-five have a dash: "did all right" or "went nowhere". Three have a star.` },
        { speaker: `narrator`, text: `The starred three were a small drugstore chain, a computer company and a soft-drinks maker. Nora bought each when they were ordinary. She never sold.` },
        { speaker: `narrator`, text: `Maya adds it up. The three stars made up about three-quarters of Nora's money.` },
        { speaker: `narrator`, text: `Beside the list, Nora wrote: "Most of what I bought was a waste of time. Didn't matter. The few that worked paid for everything."` },
      ],
      choice: {
        prompt: `Was Nora a good stock picker?`,
        options: [
          { text: `No: twelve of forty went bust`, outcome: `A third went bust, and she still got rich. Being wrong a lot didn't stop her.` },
          { text: `Yes: she knew the three winners in advance`, outcome: `Her notes show she had no idea which would be the stars.` },
          { text: `She was ordinary, but she held on long enough for a few winners to do the work`, outcome: `That's it. She owned lots, kept them, and let the rare big winner carry the rest.`, best: true },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The tails`,
      html:
        `<p>In investing, business and careers, a small number of events usually account for most of the results. These rare, extreme outcomes are called the <strong>tails</strong>.</p>` +
        `<p>Look at all the public companies in a big market over a few decades. A large share of them, around 40% in one long study, lose most of their value and never recover. A small slice, under a tenth, produce nearly all of the market's total gains.</p>` +
        `<p>That sounds scary until you see what it means: you don't need to be right often. You need to own enough things, for long enough, that the rare big winner is in your pile. That's one reason a broad fund that owns hundreds of companies works so well for ordinary people.</p>`,
    },
  ],
  apply: {
    scenario: `Forty companies, three stars.`,
    items: [
      {
        kind: `typeAnswer`,
        prompt: `How many of Nora's forty companies had a star? (a number)`,
        answers: [`3`, `three`],
        placeholder: `Number`,
      },
      {
        kind: `mcq`,
        prompt: `What share of Nora's money came from her three stars?`,
        options: [
          { text: `About three-quarters` },
          { text: `About a tenth`, why: `Much more than that.` },
          { text: `Exactly half`, why: `More than half.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Sort Nora's forty.`,
        groups: [`Star`, `Dash`, `Cross`],
        items: [
          { text: `Made most of her money`, group: 0 },
          { text: `"Went nowhere"`, group: 1 },
          { text: `Went bust`, group: 2 },
          { text: `"Did all right"`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's note.`,
        template: `The few that [[1]] paid for [[2]].`,
        blanks: [[`worked`], [`everything`]],
        distractors: [`failed`, `nothing`],
      },
      {
        kind: `mcq`,
        prompt: `What are "the tails"?`,
        options: [
          { text: `The worst-performing companies only`, why: `Tails are the extremes at both ends.` },
          { text: `The end of a market cycle`, why: `Not what it means here.` },
          { text: `The rare, extreme outcomes that drive most results` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Sam's plan. Which line ignores the tails?`,
        lines: [`I'll own a broad fund with hundreds of companies.`, `I'll only buy one company I'm sure about.`, `I'll hold for decades.`],
        bug: 1,
        fix: `I'll own enough companies that the rare big winner is in my pile.`,
        explanation: `With one company, you're betting it's a star. Most aren't.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the fact to what it means for you.`,
        pairs: [
          [`Many companies lose most of their value`, `You'll own some losers`],
          [`A small slice drives most gains`, `You need the rare winners in your pile`],
          [`Winners take decades`, `You need to hold on`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why does a broad fund suit ordinary investors?`,
        options: [
          { text: `It only holds winners`, why: `It holds losers too. That's fine.` },
          { text: `It owns so many companies that the rare big winners are included` },
          { text: `It never goes down`, why: `It does go down, sometimes a lot.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the lesson.`,
        tiles: [`You`, `don't`, `need`, `to`, `be`, `right`, `often`],
        distractors: [`always`],
      },
      {
        kind: `sortGroups`,
        prompt: `Tail thinking or average thinking?`,
        groups: [`Tail thinking`, `Average thinking`],
        items: [
          { text: `"Most of my bets won't matter, and that's fine."`, group: 0 },
          { text: `"Every pick must work."`, group: 1 },
          { text: `"Hold the winners; they do the work."`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: look at how your money is invested. If one company failed tomorrow, how much would you lose? Write down whether you're spread wide enough to catch the rare winners.`,
    starters: [`If one company failed, I'd lose...`, `To spread wider, I could...`],
  },
  deepen: {
    title: `Tails everywhere`,
    summary: `It isn't just shares. A film studio's few hits pay for dozens of flops. A big tech company's one or two breakthrough products pay for many failed experiments. A famous art collector bought hundreds of works; a handful turned out to be masterpieces worth more than all the rest. Expecting most things to fail isn't pessimism. It's how big results actually happen.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 6 (tails drive everything; ~40% of listed companies lost most value; a small % drove all gains; art collector, film studio, tech products). Nora's 40 companies are Teyro's illustration.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 7 — respect comes from humility, kindness and empathy, not horsepower. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Respect Isn't for Sale`,
  summary: `At Nora's funeral, 400 people came. Not one mentioned her money. Here's what they did talk about.`,
  minutes: 11,
  outcomes: [
    `Name what really earns people's respect`,
    `Separate wanting respect from wanting things`,
    `Spend on respect the way that works`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two ways to be admired`,
      before: {
        label: `Victor's way (at 44)`,
        text: `The mansion, the nine-car garage, the parties by the pool. Hundreds of guests. When he went bankrupt, almost none of them called.`,
      },
      after: {
        label: `Nora's way`,
        text: `She drove a 14-year-old car. She also unlocked the computer room for two poor kids, sat with the new kitchen staff at lunch, and remembered every child's name. 400 people came to her funeral.`,
      },
      notes: [
        `People want respect. Expensive things buy surprisingly little of it.`,
        `Humility, kindness and empathy earn far more respect than horsepower ever will.`,
      ],
    },
    {
      kind: `reading`,
      title: `What they said at the funeral`,
      html:
        `<p>Maya went to Nora's funeral expecting a small crowd. The church was full. A man stood up: "When I was nine, my mum was sick. Nora made sure I had a hot lunch every day for a year and never told a soul."</p>` +
        `<p>Not one person mentioned her money. Most didn't know about it. They remembered how she made them feel.</p>`,
    },
  ],
  apply: {
    scenario: `Respect, bought and earned.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What happened to Victor's party guests when he went bankrupt?`,
        options: [
          { text: `Almost none of them called` },
          { text: `They all helped him out`, why: `The opposite.` },
          { text: `They lent him money`, why: `Almost none called.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many people came to Nora's funeral? (a number)`,
        answers: [`400`, `four hundred`],
        placeholder: `Number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Earns real respect, or buys attention?`,
        groups: [`Earns respect`, `Buys attention`],
        items: [
          { text: `Remembering people's names`, group: 0 },
          { text: `A nine-car garage`, group: 1 },
          { text: `Quietly helping someone in trouble`, group: 0 },
          { text: `Throwing big parties to show off the pool`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `What earns respect.`,
        template: `Humility, kindness and [[1]] earn more respect than [[2]] ever will.`,
        blanks: [[`empathy`], [`horsepower`]],
        distractors: [`money`, `luck`],
      },
      {
        kind: `mcq`,
        prompt: `What did people talk about at Nora's funeral?`,
        options: [
          { text: `Her investments`, why: `Most didn't know about them.` },
          { text: `How she made them feel` },
          { text: `Her house`, why: `Nobody mentioned it.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan to earn respect at work. Which line won't work?`,
        lines: [`Help the new hires find their feet.`, `Drive an expensive car to the office.`, `Give credit to others when we win.`],
        bug: 1,
        fix: `Be the person people trust.`,
        explanation: `The car buys attention to the car, not respect for Theo.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the action to what it earns.`,
        pairs: [
          [`A hot lunch for a child, every day for a year`, `Lifelong gratitude`],
          [`A pool party for 300`, `Guests who disappear`],
          [`Remembering every child's name`, `400 people at your funeral`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `If you want respect, what's the smart use of money?`,
        options: [
          { text: `Buy the most visible things you can`, why: `That buys attention to the things.` },
          { text: `Borrow to look richer`, why: `That's Victor's way.` },
          { text: `Spend less on showing off and more on time and kindness` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the lesson.`,
        tiles: [`Respect`, `isn't`, `for`, `sale`],
        distractors: [`always`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Quiet kindness nobody hears about`, group: 0 },
          { text: `Showing off the nine-car garage`, group: 1 },
          { text: `Sitting with the new staff at lunch`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write the name of someone you deeply respect. Then write why. Was any of it about what they owned?`,
    starters: [`I respect...`, `Because...`],
  },
  deepen: {
    title: `Wanting the respect, not the thing`,
    summary: `Most of the time, people don't really want the expensive car or the designer jacket. They want what they imagine those things will bring: respect, admiration, belonging. Once you see that, you can go after the real thing directly, and it's usually cheaper.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 8 (people want respect and admiration; humility, kindness and empathy bring more respect than horsepower). Funeral and Victor's guests are Teyro's.`,
};

export default lesson;

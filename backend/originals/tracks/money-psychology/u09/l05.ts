import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 5 (Checkpoint) — doom, slow progress, straight lines, long-run optimism. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Doom and Progress`,
  summary: `Sunday dinner, nine quiet years, the oil line and Nora's list. Check you can hear doom without obeying it.`,
  minutes: 13,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Bring together everything from lessons 1 to 4`,
    `Respond to gloomy forecasts calmly`,
  ],
  learn: [
    {
      kind: `callout`,
      tone: `remember`,
      text: `Doom sounds smart. Progress is slow and quiet. People adapt. Be cautious about next year and optimistic about the next 20.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: everything from Chapter 9 so far.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why do gloomy forecasts sound clever?`,
        options: [
          { text: `They're usually right`, why: `Not over long periods.` },
          { text: `They come from experts only`, why: `Anyone can sound gloomy.` },
          { text: `Gloom sounds careful; optimism sounds like a sales pitch` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the idea to its picture.`,
        pairs: [
          [`Doom sounds smart`, `Sunday dinner at Ray's`],
          [`Straight-line trap`, `2008 oil prices`],
          [`Slow progress`, `Nine quiet years of growth`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The question for any gloomy forecast.`,
        template: `How will [[1]] react?`,
        blanks: [[`people`]],
        distractors: [`markets`, `banks`],
      },
      {
        kind: `sortGroups`,
        prompt: `Fast and loud, or slow and quiet?`,
        groups: [`Fast and loud`, `Slow and quiet`],
        items: [
          { text: `A one-day crash`, group: 0 },
          { text: `Rising life spans`, group: 1 },
          { text: `Compounding savings`, group: 1 },
          { text: `A bank failing overnight`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's Nora's balanced view?`,
        options: [
          { text: `Pessimistic about next year if you like, optimistic about the next 20` },
          { text: `Always expect the worst`, why: `Not for 20 years.` },
          { text: `Ignore the future`, why: `She planned carefully.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years of quiet growth did Maya's fund have before the loud month? (a number)`,
        answers: [`9`, `nine`],
        placeholder: `Years`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's notes. Which line is wrong?`,
        lines: [`Bad years happen.`, `Problems rarely continue in straight lines.`, `Since doom sounds smarter, it must be more likely.`],
        bug: 2,
        fix: `Doom sounds smarter, but that isn't evidence it's more likely.`,
        explanation: `How it sounds isn't how likely it is.`,
      },
      {
        kind: `mcq`,
        prompt: `Why does the news lean towards bad news?`,
        options: [
          { text: `Only bad things happen`, why: `Lots of good happens slowly.` },
          { text: `Setbacks are fast and visible; progress is slow and quiet` },
          { text: `Journalists dislike good news`, why: `Not the main reason.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reminder.`,
        tiles: [`Sounding`, `smart`, `isn't`, `being`, `right`],
        distractors: [`wise`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how the oil line bent.`,
        lines: [`Oil hits records`, `Papers say it'll rise forever`, `People find new ways to drill and use less`, `Prices fall sharply`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Keeping a "felt like the end" list`, group: 0 },
          { text: `Betting everything on one year's boom`, group: 1 },
          { text: `Staying invested through five scares`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one sentence of sensible optimism you can say at the next gloomy dinner.`,
    starters: [`Next time I'll say...`],
  },
  notes: `Checkpoint for Chapter 9, lessons 1–4.`,
};

export default lesson;

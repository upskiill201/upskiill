import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 1 — pessimism sounds smarter than optimism. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Why Doom Sounds Smart`,
  summary: `Ray's morning feed is all collapse and crisis. He sounds wise at dinner. Maya, who says "things will probably be OK", sounds naive. Why?`,
  minutes: 12,
  outcomes: [
    `Explain why gloomy views sound more intelligent`,
    `Notice the pull of doom in your own news`,
    `Hold a sensible optimism without sounding naive`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Sunday dinner`,
      beats: [
        { speaker: `narrator`, text: `Sunday dinner at Dad's. Ray has read three articles that morning: a coming debt crisis, a housing crash, robots taking every job.` },
        { speaker: `narrator`, text: `"The whole thing's built on sand," he says. Uncle Pete nods seriously. Theo looks worried.` },
        { speaker: `narrator`, text: `Maya says, "Things have gone wrong loads of times, and over the long run they've mostly got better." Pete smiles at her like she's a child.` },
        { speaker: `narrator`, text: `Driving home, Maya realises: Dad sounded clever and she sounded naive. But over the last 30 years, people who bet on things getting better did far better than Dad.` },
      ],
      choice: {
        prompt: `Why did Ray sound smarter at dinner?`,
        options: [
          { text: `He was right about the future`, outcome: `Nobody knows yet. He just sounded more serious.` },
          { text: `Gloom sounds wise and careful; optimism sounds like a sales pitch`, outcome: `That's it. Pessimism sounds smarter, even when optimism has been the better bet.`, best: true },
          { text: `He'd read more`, outcome: `Reading more doom doesn't make doom more likely.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The pull of pessimism`,
      html:
        `<p>Say "things will get better" and people hear a salesperson who hasn't noticed the risks. Say "it's all about to collapse" and people hear someone who's done their homework. Pessimism just <strong>sounds</strong> smarter.</p>` +
        `<p>Yet over most long stretches of modern history, the bet that the world would muddle forward has paid. Living standards, life spans and long-run share prices have mostly risen, through wars, crashes and pandemics.</p>` +
        `<p>Sensible optimism isn't believing nothing bad will happen. It's believing that over time, more good things than bad will happen, while preparing for the bad ones.</p>`,
    },
  ],
  apply: {
    scenario: `Sunday dinner at Ray's.`,
    items: [
      {
        kind: `mcq`,
        prompt: `How did Uncle Pete react to Maya's optimism?`,
        options: [
          { text: `He agreed`, why: `He smiled at her like a child.` },
          { text: `He wrote it down`, why: `No.` },
          { text: `He treated it as naive` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `The idea.`,
        template: `Pessimism [[1]] smarter, even when optimism has been the better [[2]].`,
        blanks: [[`sounds`], [`bet`]],
        distractors: [`is`, `story`],
      },
      {
        kind: `sortGroups`,
        prompt: `Sensible optimism or naive optimism?`,
        groups: [`Sensible`, `Naive`],
        items: [
          { text: `"Things will mostly get better, and I'll keep cash for bad years."`, group: 0 },
          { text: `"Nothing bad will ever happen."`, group: 1 },
          { text: `"Crashes come, and the long run has still risen."`, group: 0 },
          { text: `"I don't need savings; it'll all work out."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What is sensible optimism?`,
        options: [
          { text: `Believing more good than bad will happen over time, while preparing for the bad` },
          { text: `Ignoring all risks`, why: `That's naive.` },
          { text: `Expecting a crash every year`, why: `That's pessimism.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many doom articles had Ray read that morning? (a number)`,
        answers: [`3`, `three`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Theo after dinner. Which thought is the pull of pessimism?`,
        lines: [`Dad's worried, and some risks are real.`, `Dad sounded so smart, so I'll stop investing.`, `I'll keep my cash cushion.`],
        bug: 1,
        fix: `Sounding smart isn't the same as being right; I'll keep investing.`,
        explanation: `Doom sounding clever isn't evidence it's correct.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match how it sounds to how it's heard.`,
        pairs: [
          [`"It's all about to collapse."`, `Careful and wise`],
          [`"Things will get better."`, `A sales pitch`],
          [`"Better over time, with bad years too."`, `Sensible, but quiet`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Over most of modern history, which bet has paid?`,
        options: [
          { text: `That everything would collapse`, why: `It hasn't.` },
          { text: `That the world would muddle forward and mostly improve` },
          { text: `That nothing would change`, why: `Lots changed.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reminder.`,
        tiles: [`Sounding`, `smart`, `isn't`, `being`, `right`],
        distractors: [`always`],
      },
      {
        kind: `orderLines`,
        prompt: `Order the dinner.`,
        lines: [`Ray predicts collapse`, `Pete nods seriously`, `Maya says it's mostly got better`, `Pete treats her as naive`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down the last gloomy money prediction you heard. Did it change what you did? Should it have?`,
    starters: [`The prediction:...`, `Did it change what I did? ...`],
  },
  deepen: {
    title: `Optimists sound like salespeople`,
    summary: `A respected historian once observed that he'd never understood why people who say the world will get worse are treated as sages, while those who say it'll get better are treated as fools. The asymmetry is old and strong, and it pushes people to act on gloom that hasn't, over long periods, been the better bet.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 17 (seduction of pessimism; pessimism sounds smarter; reasonable optimism defined; a historian's observation paraphrased, unnamed). Sunday dinner is Teyro's.`,
};

export default lesson;

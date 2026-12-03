import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 6 — the better hamburger: business systems, and the artist's $35,000 ad. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `The Better Hamburger`,
  summary: `Robert asks his classes: "How many of you can cook a better hamburger than McDonald's?" Nearly every hand goes up. Then he asks the next question, and the room goes quiet.`,
  minutes: 12,
  outcomes: [
    `Explain why McDonald's out-earns better cooks`,
    `Tell the story of the artist's advert`,
    `Find the system skill behind a talent`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The question`,
      beats: [
        { speaker: `narrator`, text: `"How many of you can cook a better hamburger than McDonald's?" Almost every hand goes up.` },
        { speaker: `narrator`, text: `"So if most of you can cook a better hamburger, how come McDonald's makes more money than you?"` },
      ],
      choice: {
        prompt: `What's the answer?`,
        options: [
          { text: `McDonald's has better ingredients`, outcome: `No. Most people think they can beat McDonald's on the food itself.` },
          { text: `McDonald's is excellent at business systems`, outcome: `That's it. "Maybe McDonald's does not make the best hamburger, but they are the best at selling and delivering a basic average burger." Talented people focus on a better burger and know little about business systems.`, best: true },
          { text: `McDonald's got lucky`, outcome: `Not luck: systems. Selling and delivering the burger, again and again.` },
        ],
      },
    },
    {
      kind: `story`,
      title: `The artist's advert`,
      beats: [
        { speaker: `narrator`, text: `A friend of Robert's in Hawaii is a great artist and makes good money. His mother dies and leaves him $35,000 after the lawyer and the government take their shares.` },
        { speaker: `narrator`, text: `He spends it on a four-colour, full-page advert in an expensive magazine for the very rich. It runs for three months. Not one reply. The inheritance is gone, and he wants to sue the magazine.` },
        { speaker: `narrator`, text: `Robert asks what he learned. "Advertising salespeople are crooks." Would he take a course in sales and direct marketing? "I don't have the time, and I don't want to waste my money."` },
      ],
    },
  ],
  apply: {
    scenario: `The better hamburger.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why does McDonald's make more money than better cooks?`,
        options: [
          { text: `It's excellent at business systems: selling and delivering` },
          { text: `It has the best recipe`, why: `Most people think they can beat it.` },
          { text: `It has no competition`, why: `It has plenty.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did the artist inherit and lose on the advert? (a number, in dollars)`,
        answers: [`35000`, `35,000`, `$35,000`, `$35000`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `A better burger, or a better system?`,
        groups: [`Better burger`, `Better system`],
        items: [
          { text: `Perfecting the recipe for the fifth year`, group: 0 },
          { text: `Learning how customers find you`, group: 1 },
          { text: `Polishing the product nobody's buying`, group: 0 },
          { text: `Making delivery quick and repeatable`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on McDonald's.`,
        template: `They are the best at [[1]] and delivering a basic average burger.`,
        blanks: [[`selling`]],
        distractors: [`cooking`, `pricing`],
      },
      {
        kind: `mcq`,
        prompt: `What did the artist say he learned from the failed advert?`,
        options: [
          { text: `"I need to learn marketing."`, why: `He refused to.` },
          { text: `"Advertising salespeople are crooks."` },
          { text: `"I should have tested a small ad first."`, why: `He blamed the salespeople.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `A baker's plan after a slow year. Which line repeats the artist's mistake?`,
        lines: [`I'll learn how my customers actually find bakeries.`, `Selling courses are a waste of money; my bread speaks for itself.`, `I'll test a small promotion before spending big.`],
        bug: 1,
        fix: `I'll learn to sell what I bake.`,
        explanation: `The artist refused to learn selling and blamed others instead.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line about talented people.`,
        tiles: [`They`, `focus`, `on`, `building`, `a`, `better`, `hamburger.`],
        distractors: [`system.`],
      },
      {
        kind: `mcq`,
        prompt: `Why does Robert say so many talented people are poor?`,
        options: [
          { text: `Because of what they know`, why: `Because of what they don't know.` },
          { text: `Bad luck`, why: `What they don't know.` },
          { text: `Because of what they don't know` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `The artist's story, in order.`,
        lines: [`Inherits $35,000`, `Buys a full-page advert`, `No replies in three months`, `Blames the magazine`, `Refuses to learn selling`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their missing skill.`,
        pairs: [
          [`The artist`, `Sales and direct marketing`],
          [`The reporter`, `Selling her writing`],
          [`The better cook`, `Business systems`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: what's your "better hamburger", the thing you keep perfecting? Write one system skill (selling, delivering, marketing, managing) that would get more people to pay for it.`,
    starters: [`My better hamburger:...`, `The system skill I need:...`],
  },
  deepen: {
    title: `More talented, earning less`,
    summary: `Robert says the world is full of people who earn less than they're capable of, not because of what they know but because of what they don't. They perfect their skill at building a better hamburger instead of the skills of selling and delivering it. The next lesson names the three skills that run any business.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6: "how many of you can cook a better hamburger than McDonald's?", "McDonald's is excellent at business systems", talented people focusing on a better hamburger, the artist in Hawaii and his $35,000 inheritance spent on a four-color full-page ad in a magazine for the very rich, three months with no replies, wanting to sue, "advertising salespeople are crooks", refusing a sales and direct-marketing course, "the best at selling and delivering a basic average burger". Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 1 — Ray Kroc: "I'm not in the hamburger business. My business is real estate." */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Not in the Hamburger Business`,
  summary: `Austin, Texas, 1974. The founder of McDonald's has a beer with a room full of MBA students and asks a simple question: "What business am I in?" They laugh. Everyone knows the answer. Everyone's wrong.`,
  minutes: 12,
  outcomes: [
    `Tell the Ray Kroc story`,
    `Explain what "mind your own business" means`,
    `Find the real business hiding behind a company`,
  ],
  learn: [
    {
      kind: `story`,
      title: `A bar in Austin, 1974`,
      beats: [
        { speaker: `narrator`, text: `Ray Kroc, the founder of McDonald's, has just given a talk to the MBA class at the University of Texas. The students invite him to their favourite bar, and he says yes.` },
        { speaker: `narrator`, text: `Beers in hand, he asks: "What business am I in?" They laugh. He asks again. Finally one brave student shouts, "Ray, who in the world doesn't know you're in the hamburger business?"` },
        { speaker: `narrator`, text: `Ray chuckles. "That's what I thought you'd say."` },
      ],
      choice: {
        prompt: `What does Ray Kroc say his business really is?`,
        options: [
          { text: `Franchising`, outcome: `Close: he sold franchises. But he said the real business was under them.` },
          { text: `Real estate`, outcome: `"Ladies and gentlemen, I'm not in the hamburger business. My business is real estate." Every franchise buyer was also buying the land under it, for his organisation.`, best: true },
          { text: `Fast food`, outcome: `That's what the students thought too. He said his business was the land under each restaurant.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Mind your own business`,
      html:
        `<p>Kroc knew the land and its location were the biggest factors in each franchise's success. Robert writes that McDonald's became the largest single owner of real estate in the world, owning some of the most valuable street corners on the planet.</p>` +
        `<p>The friend who told Robert this story was in that MBA class. Today he owns car washes, but his business is the real estate under them.</p>` +
        `<p>That's rich dad's lesson 3: <strong>mind your own business.</strong> Money struggle is often the direct result of working all your life for someone else, and having nothing to show for it at the end. "The rich focus on their asset columns, while everyone else focuses on their income statements."</p>`,
    },
  ],
  apply: {
    scenario: `The hamburger business.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why did Ray Kroc say he was in the real estate business?`,
        options: [
          { text: `He'd sold McDonald's`, why: `He still ran it.` },
          { text: `The land under each franchise was the real asset` },
          { text: `He was joking`, why: `He meant it, and explained it at length.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's lesson 3.`,
        template: `Mind your own [[1]].`,
        blanks: [[`business`]],
        distractors: [`money`, `manners`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each business to the real business underneath.`,
        pairs: [
          [`McDonald's`, `The land under each restaurant`],
          [`The friend's car washes`, `The real estate they sit on`],
          [`The comic library`, `Free comics, run by someone else`],
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the line.`,
        tiles: [`The`, `rich`, `focus`, `on`, `their`, `asset`, `columns.`],
        distractors: [`income`, `paychecks.`],
      },
      {
        kind: `typeAnswer`,
        prompt: `In what year did Ray Kroc talk to the MBA class? (a number)`,
        answers: [`1974`],
        placeholder: `Year`,
      },
      {
        kind: `sortGroups`,
        prompt: `Income column focus, or asset column focus?`,
        groups: [`Income column`, `Asset column`],
        items: [
          { text: `"I need a raise."`, group: 0 },
          { text: `"I'll buy the land my shop sits on."`, group: 1 },
          { text: `"Maybe I can get a second job."`, group: 0 },
          { text: `"Which asset can I add this year?"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say is often the result of working all your life for someone else?`,
        options: [
          { text: `A big pension`, why: `He said nothing to show for it.` },
          { text: `Promotion to the top`, why: `Not his point.` },
          { text: `Money struggle, and nothing to show for it at the end` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `A café owner's plan. Which line misses the Kroc lesson?`,
        lines: [`Make great coffee and serve customers well.`, `Rent forever; the building doesn't matter.`, `Save to buy the building the café is in.`],
        bug: 1,
        fix: `Look at owning the building as the real long-term business.`,
        explanation: `Kroc's insight: the location under the business can be the most valuable asset of all.`,
      },
      {
        kind: `mcq`,
        prompt: `Who told Robert this story?`,
        options: [
          { text: `A friend who was in that MBA class, and now owns car washes` },
          { text: `Ray Kroc himself`, why: `A friend in the class told him.` },
          { text: `Rich dad`, why: `Rich dad taught the same lesson, but didn't tell this story.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `How the Kroc model worked.`,
        lines: [`Find a great location`, `Sell a franchise`, `The franchisee buys the land for the organisation`, `The land grows in value`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick a business you use every week. Write the "real business" underneath it: the asset that's quietly making the owner rich.`,
    starters: [`A business I use every week:...`, `The real business underneath:...`],
  },
  deepen: {
    title: `No McDonald's in sight`,
    summary: `There was no McDonald's near Robert as a boy, but rich dad taught the boys the same lesson Kroc taught the MBA students. He called it secret number three of the rich. Remember the three bosses from Chapter 3? This chapter is how you start working for a fourth one: yourself.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3: Ray Kroc at the University of Texas at Austin in 1974, "what business am I in?", "I'm not in the hamburger business. My business is real estate.", franchisees buying the land, McDonald's as the largest single owner of real estate, the friend with car washes, "mind your own business", working for someone else and having nothing to show, "the rich focus on their asset columns while everyone else focuses on their income statements". Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 4 — see it with your mind: the spooky house with four extra lots, and the Peruvian gold miner. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `See It With Your Mind`,
  summary: `A friend of Robert's bought a run-down, spooky old house. Everyone wondered why. Two months later he'd made $75,000 from it. What did he see that nobody else did?`,
  minutes: 12,
  outcomes: [
    `Explain how the friend found what others missed`,
    `Say what the Peruvian gold miner meant`,
    `Practise looking past the obvious in a listing`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The spooky house`,
      beats: [
        { speaker: `narrator`, text: `A friend of Robert's bought a run-down old house. It was spooky to look at. Everyone wondered why on earth he'd bought it.` },
        { speaker: `narrator`, text: `He'd gone to the title company and read the records. What he found there, nobody else had bothered to look for.` },
      ],
      choice: {
        prompt: `What had he found?`,
        options: [
          { text: `Hidden gold in the walls`, outcome: `Not gold. Something more boring, and more valuable.` },
          { text: `The house came with four extra empty lots`, outcome: `Exactly. He tore the house down and sold all five lots to a builder for three times what he'd paid for the whole package. $75,000 for two months' work. "It sure beats minimum wage."`, best: true },
          { text: `A famous person had lived there`, outcome: `No. The records showed four extra empty lots came with it.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `There is gold everywhere`,
      html:
        `<p>In Peru, Robert asked a gold miner of 45 years how he was so confident of finding gold. The miner said: <strong>"There is gold everywhere. Most people are not trained to see it."</strong></p>` +
        `<p>Robert says it's true of money too. In real estate, he can go out and find four or five great potential deals in a day, while someone else in the same neighbourhood finds nothing. The difference isn't the neighbourhood. It's a trained financial genius.</p>` +
        `<p>Skill one of the type-2 investor: <strong>"You see with your mind what others miss with their eyes."</strong> And it's not technically difficult. It's mostly knowing where to look, and bothering to look.</p>`,
    },
  ],
  apply: {
    scenario: `Seeing what others miss.`,
    items: [
      {
        kind: `mcq`,
        prompt: `How did Robert's friend find out about the extra lots?`,
        options: [
          { text: `He went to the title company and read the records` },
          { text: `The seller told him`, why: `He found it himself.` },
          { text: `He guessed`, why: `He did his homework.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many empty lots came with the spooky house? (a number)`,
        answers: [`4`, `four`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `The gold miner.`,
        template: `There is gold [[1]]. Most people are not [[2]] to see it.`,
        blanks: [[`everywhere`], [`trained`]],
        distractors: [`nowhere`, `allowed`],
      },
      {
        kind: `mcq`,
        prompt: `How much did the friend make, and how long did it take?`,
        options: [
          { text: `$7,500 in a year`, why: `Much more, much faster.` },
          { text: `$75,000 in two months` },
          { text: `$750,000 in ten years`, why: `$75,000 in two months.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Seeing with your eyes, or with your mind?`,
        groups: [`Eyes`, `Mind`],
        items: [
          { text: `"What an ugly house."`, group: 0 },
          { text: `"What's on the land records?"`, group: 1 },
          { text: `"Nobody wants that shop."`, group: 0 },
          { text: `"What could this space be worth to someone else?"`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build skill one.`,
        tiles: [`See`, `with`, `your`, `mind`, `what`, `others`, `miss`, `with`, `their`, `eyes.`],
        distractors: [`hands.`],
      },
      {
        kind: `findBug`,
        prompt: `Three people look at the same run-down listing. Which one is seeing with their eyes only?`,
        lines: [`I'll check the plot size and what the zoning allows.`, `It's ugly, so it's worthless.`, `I'll ask what a builder would pay for the land.`],
        bug: 1,
        fix: `It's ugly, so what's it hiding?`,
        explanation: `Everyone else saw a spooky house. The friend saw five lots.`,
      },
      {
        kind: `mcq`,
        prompt: `How many good potential deals does Robert say he can find in a day?`,
        options: [
          { text: `None, they're rare`, why: `He said four or five.` },
          { text: `One a year`, why: `Four or five a day.` },
          { text: `Four or five` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `The friend's deal, in order.`,
        lines: [`Notice the ugly house`, `Read the title records`, `Buy it`, `Tear it down`, `Sell five lots to a builder`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to what they saw.`,
        pairs: [
          [`Everyone else`, `A spooky house`],
          [`Robert's friend`, `Five valuable lots`],
          [`The gold miner`, `Gold everywhere`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: look at three listings (property, a business for sale, or second-hand equipment) near you. For one of them, write what someone seeing with their mind might notice.`,
    starters: [`The listing:...`, `What most people see:...`, `What a trained eye might see:...`],
  },
  deepen: {
    title: `Not technically difficult`,
    summary: `Robert stresses that his friend's deal wasn't technically difficult. "It's not a lot of money, but it sure beats minimum wage." The hard part wasn't the maths. It was being the one person who went to the title company. Most opportunities, he says, are hidden in plain sight behind a little homework.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5 and Getting Started: the friend's run-down spooky house with four extra empty lots found at the title company, torn down, five lots sold to a builder for three times the price, $75,000 for two months' work, "it sure beats minimum wage", "see with your mind what others miss with their eyes"; the Peruvian gold miner of 45 years ("there is gold everywhere, most people are not trained to see it"), four or five deals in a day. Retold in our own words.`,
};

export default lesson;

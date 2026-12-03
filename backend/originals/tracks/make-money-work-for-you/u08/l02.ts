import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 2 — "one skill away from great wealth". */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `One Skill Away`,
  summary: `A consultant who worked with doctors and dentists told Robert many of them struggled with money. He gave Robert a phrase that explains the reporter, the mechanic, and maybe you: "They are one skill away from great wealth."`,
  minutes: 11,
  outcomes: [
    `Explain "one skill away from great wealth"`,
    `Plan the reporter's path the way Robert would`,
    `Name the one skill that would multiply your income`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `The reporter's two paths`,
      before: {
        label: `Stay as she is`,
        text: `Keep the newspaper job. Keep writing excellent novels at night. Hope someone notices. Nothing happens.`,
      },
      after: {
        label: `Robert's plan for her`,
        text: `Take courses in sales and advertising copywriting. Move to an advertising agency, even for less pay, to learn to communicate in short-cuts. Learn public relations: millions in free publicity. Write the novel at night and weekends. Then sell it herself.`,
      },
      notes: [
        `"Most people need only to learn and master one more skill and their income would jump exponentially."`,
        `When it comes to money, the only skill most people know is to work hard.`,
      ],
    },
    {
      kind: `reading`,
      title: `Synergy`,
      html:
        `<p>Robert reminds readers that financial intelligence is a synergy of accounting, investing, marketing and law. Combine skills and money becomes easier than most people believe.</p>` +
        `<p>The reporter was the classic case: a brilliant skill (writing) waiting for its partner (selling). <strong>Neither skill alone made a best-seller. Together they would.</strong></p>`,
    },
  ],
  apply: {
    scenario: `One skill away.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `The consultant's phrase.`,
        template: `They are one [[1]] away from great [[2]].`,
        blanks: [[`skill`], [`wealth`]],
        distractors: [`job`, `luck`],
      },
      {
        kind: `mcq`,
        prompt: `What's the only money skill most people know, according to Robert?`,
        options: [
          { text: `Investing`, why: `He said working hard.` },
          { text: `Working hard` },
          { text: `Selling`, why: `That's the one most are missing.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's plan for the reporter.`,
        lines: [`Take sales and copywriting courses`, `Work at an advertising agency`, `Learn public relations`, `Write the novel at night`, `Sell it herself`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the one skill they're missing.`,
        pairs: [
          [`A brilliant writer nobody reads`, `Selling and marketing`],
          [`A great cook with an empty café`, `Business systems`],
          [`A genius who can't explain ideas`, `Communication`],
          [`A high earner who keeps nothing`, `Financial literacy`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert said the reporter should learn to get millions in free publicity. What skill is that? (two words)`,
        answers: [`public relations`, `pr`],
        placeholder: `Two words`,
      },
      {
        kind: `mcq`,
        prompt: `Why might the reporter take a pay cut at an advertising agency?`,
        options: [
          { text: `To learn to communicate in the short-cuts that sell` },
          { text: `Because writers earn too much`, why: `It was about learning.` },
          { text: `To retire early`, why: `To learn a skill.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `A skill that multiplies others, or more of the same?`,
        groups: [`More of the same`, `Multiplies others`],
        items: [
          { text: `Working longer hours at what you already do`, group: 0 },
          { text: `Learning to sell what you make`, group: 1 },
          { text: `Another certificate in your own speciality`, group: 0 },
          { text: `Learning to read financial statements`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`Master`, `one`, `more`, `skill`, `and`, `your`, `income`, `could`, `jump.`],
        distractors: [`fall.`],
      },
      {
        kind: `findBug`,
        prompt: `A struggling dentist's plan. Which line misses the "one skill" idea?`,
        lines: [`Learn how to run the practice as a business.`, `Just work more hours on more patients.`, `Learn to market the practice.`],
        bug: 1,
        fix: `Learn the business skill I'm missing.`,
        explanation: `More hours is the one skill everyone already has: working hard.`,
      },
      {
        kind: `mcq`,
        prompt: `Who told Robert many doctors and dentists struggle with money?`,
        options: [
          { text: `Rich dad`, why: `A business consultant.` },
          { text: `The reporter`, why: `A consultant to the medical trade.` },
          { text: `A business consultant who worked with the medical trade` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: name the one skill that would multiply what you already earn. Find one course, book or mentor for it and write it down with a start date.`,
    starters: [`The one skill I'm missing:...`, `Where I'll learn it:...`, `Start date:...`],
  },
  deepen: {
    title: `Talented and poor`,
    summary: `"The world is filled with talented poor people," Robert writes. All too often they struggle not because of what they know, but because of what they don't know. Later in this chapter you'll meet an artist who lost his whole inheritance because he knew everything about art and nothing about selling it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6: the business consultant to the medical trade and "they are one skill away from great wealth", "most people need only to learn and master one more skill and their income would jump exponentially", financial intelligence as a synergy of accounting, investing, marketing and law, "the only skill most people know is to work hard", Robert's plan for the reporter (sales and advertising copywriting courses, an ad agency job even at a cut in pay, short-cuts, public relations and free publicity, writing at night and weekends, a best-selling author), "the world is filled with talented poor people". Retold in our own words.`,
};

export default lesson;

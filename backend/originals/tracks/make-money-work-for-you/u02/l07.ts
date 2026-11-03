import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 7 — follow the arrows: a high earner's statement, and financial aptitude (what you do with money once you have it). */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Follow the Arrows`,
  summary: `A surgeon earning $25,000 a month, and nothing to show for it. How? Robert says a person can be highly educated, professionally successful and financially illiterate, all at once. Read her statement like rich dad would.`,
  minutes: 12,
  outcomes: [
    `Read the story in a high earner's statement`,
    `Define financial aptitude in Robert's words`,
    `Explain how someone can earn a lot and still struggle`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Dr. Hale's month`,
      text: `Income: salary $25,000. Expenses: taxes $9,000, mortgage $6,000, two car payments $2,200, private school $3,000, cards and holidays $4,500. Assets: none that pay her. Liabilities: a big house, two cars, credit cards. She works 70 hours a week and says she needs a raise.`,
      hotspots: [
        { phrase: `salary $25,000`, note: `One line of income, and it all comes from her own hours. Stop working, and it stops.` },
        { phrase: `taxes $9,000`, note: `The biggest bill. Earned income is taxed hardest, a theme for Chapter 5.` },
        { phrase: `Assets: none that pay her`, note: `The empty box is the whole story. All that income, and nothing flowing back up from the asset column.` },
        { phrase: `a big house, two cars, credit cards`, note: `The middle-class pattern at a surgeon's salary: liabilities she probably calls assets.` },
        { phrase: `she needs a raise`, note: `The usual answer. But her problem isn't how much she makes. It's what happens to it.` },
      ],
    },
    {
      kind: `reading`,
      title: `Financial aptitude`,
      html:
        `<p>Students leave school without money skills, so millions of educated people succeed in their profession and still struggle financially. <strong>They work harder but don't get ahead.</strong></p>` +
        `<p>What's missing isn't how to <em>make</em> money. It's how to manage it. Robert calls it <strong>financial aptitude</strong>: what you do with money once you make it, how to keep people from taking it, how to keep it longer, and how to make it work hard for you.</p>` +
        `<p>"A person can be highly educated, professionally successful, and financially illiterate." Such people often work harder than they need to, because they learned how to work hard, but not how to make their money work hard for them.</p>`,
    },
  ],
  apply: {
    scenario: `Reading the plot in the numbers.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's the real story of Dr. Hale's statement?`,
        options: [
          { text: `She doesn't earn enough`, why: `She earns $25,000 a month.` },
          { text: `Big income, and none of it turned into assets that pay her` },
          { text: `Her taxes are unfair`, why: `Taxes are big, but the empty asset box is the plot.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's warning about smart people.`,
        template: `A person can be highly educated, professionally successful, and financially [[1]].`,
        blanks: [[`illiterate`]],
        distractors: [`secure`, `free`],
      },
      {
        kind: `sortGroups`,
        prompt: `Making money, or financial aptitude?`,
        groups: [`Making money`, `Financial aptitude`],
        items: [
          { text: `Getting promoted`, group: 0 },
          { text: `Keeping money longer`, group: 1 },
          { text: `Working overtime`, group: 0 },
          { text: `Making your money work for you`, group: 1 },
          { text: `Keeping people from taking it`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many dollars a month were working for Dr. Hale? (a number)`,
        answers: [`0`, `$0`, `zero`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Dr. Hale's plan to fix things. Which line repeats the problem?`,
        lines: [`Track where every dollar goes for a month.`, `Ask the hospital for a raise and work more shifts.`, `Start moving some income into assets that pay me.`],
        bug: 1,
        fix: `Keep my hours and change what I do with the money.`,
        explanation: `More income into the same pattern gives the same result, faster.`,
      },
      {
        kind: `mcq`,
        prompt: `Why do educated professionals often work harder than they need to?`,
        options: [
          { text: `They learned to work hard, but not to make money work hard for them` },
          { text: `Their jobs demand it`, why: `Robert's point is what they never learned.` },
          { text: `They enjoy it`, why: `It's what's missing from their education.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the missing skill.`,
        tiles: [`Not`, `how`, `to`, `make`, `money,`, `but`, `how`, `to`, `manage`, `it.`],
        distractors: [`spend`],
      },
      {
        kind: `orderLines`,
        prompt: `How to read any statement, rich dad's way.`,
        lines: [`Find where the income comes from`, `Follow where it goes`, `Check the asset column`, `Tell the story in one sentence`],
      },
      {
        kind: `mcq`,
        prompt: `Two people each earn $5,000 a month. Which detail tells you who'll be richer in ten years?`,
        options: [
          { text: `Who has the better job title`, why: `Titles don't show on the statement.` },
          { text: `Who works more hours`, why: `Hours are still money for time.` },
          { text: `Whose money is flowing into assets` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each line on Dr. Hale's statement to what it tells you.`,
        pairs: [
          [`One salary line`, `All income needs her hours`],
          [`Empty asset column`, `Nothing working for her`],
          [`Two car payments`, `Liabilities, not assets`],
          [`"I need a raise"`, `Thinking the problem is income`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own statement's story in one sentence, the way you'd describe Dr. Hale's. Be honest.`,
    starters: [`The story my numbers tell is...`],
  },
  deepen: {
    title: `Doctors used to be the dream`,
    summary: `When Robert was in high school, the brightest students were expected to become doctors, the profession that promised the biggest financial reward. By the time he wrote the book, he said doctors faced money challenges he wouldn't wish on his worst enemy. Professional success, he noticed, was no longer the same thing as financial success.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: educated people who pursue their profession successfully but struggle financially, "they work harder but don't get ahead", financial aptitude (what you do with money once you make it, keeping people from taking it, keeping it longer, making it work for you), "a person can be highly educated, professionally successful, and financially illiterate", doctors in the 1960s and later. Dr. Hale's statement is our worked example. Retold in our own words.`,
};

export default lesson;

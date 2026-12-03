import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 2 — the history of taxes as rich dad told it. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `How Taxes Began`,
  summary: `Rich dad fancied himself an expert on the history of taxes. His version: taxes started small and temporary, were sold to people as a way to punish the rich, and ended up landing on the very people who voted for them.`,
  minutes: 12,
  outcomes: [
    `Tell the history of income tax as rich dad did`,
    `Explain why "tax only the rich" was popular`,
    `Say why government spending keeps growing, in rich dad's view`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Rich dad's history of taxes`,
      steps: [
        { title: `Once, no regular taxes`, body: `In England and America there were no permanent income taxes. Temporary ones paid for wars: Britain against Napoleon (1799 to 1816), America's Civil War (1861 to 1865).` },
        { title: `Taxes become permanent`, body: `England made income tax permanent in 1874. The United States followed in 1913, with the 16th Amendment. Americans had once been fiercely anti-tax: a tax on tea started the Boston Tea Party.` },
        { title: `Sold as a tax on the rich`, body: `It took about 50 years in both countries to sell the idea. What the dates don't show: both taxes were first aimed only at the rich. That's how the majority voted for them.` },
        { title: `The appetite grows`, body: `"Once government got a taste of money, its appetite grew," said rich dad. Spending rose, more money was needed, and the tax spread to lower incomes.` },
        { title: `It lands on the voters`, body: `Meant to punish the rich, it ended up punishing the people who voted for it: the poor and the middle class.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Rich dad's history in one line: taxes were sold as a punishment for the rich, and ended up landing on the middle class.`,
    },
  ],
  apply: {
    scenario: `How taxes began.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Put rich dad's history in order.`,
        lines: [`Temporary taxes for wars`, `Taxes made permanent`, `Sold as a tax on the rich`, `Government's appetite grows`, `Taxes reach the middle class`],
      },
      {
        kind: `mcq`,
        prompt: `Who were income taxes first levied against, in both England and the United States?`,
        options: [
          { text: `Everyone equally`, why: `Rich dad's point was that they started with the rich.` },
          { text: `Only the rich` },
          { text: `Only businesses`, why: `He said the rich.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `In what year did income tax become permanent in the United States? (a number)`,
        answers: [`1913`],
        placeholder: `Year`,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on government.`,
        template: `Once government got a taste of money, its [[1]] grew.`,
        blanks: [[`appetite`]],
        distractors: [`debt`, `budget`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each date to its event.`,
        pairs: [
          [`1799 to 1816`, `British tax to fight Napoleon`],
          [`1861 to 1865`, `American Civil War tax`],
          [`1874`, `England's permanent income tax`],
          [`1913`, `The 16th Amendment`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did the majority vote for income tax, in rich dad's telling?`,
        options: [
          { text: `They were told it would punish only the rich` },
          { text: `They wanted to pay more`, why: `They thought someone else would pay.` },
          { text: `They were forced to`, why: `They voted for it.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `A friend summarises the history. Which line is wrong, by rich dad's account?`,
        lines: [`Early taxes paid for wars and were temporary.`, `The income tax was always meant for everyone.`, `It spread to the middle class as spending grew.`],
        bug: 1,
        fix: `The income tax was first aimed only at the rich.`,
        explanation: `That's how it won votes, rich dad said.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `Which drink's tax sparked a famous protest in Boston Harbor? (one word)`,
        answers: [`tea`],
        placeholder: `One word`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's conclusion.`,
        tiles: [`It`, `punished`, `the`, `people`, `who`, `voted`, `for`, `it.`],
        distractors: [`rich`],
      },
      {
        kind: `mcq`,
        prompt: `Roughly how long did it take to sell the idea of a regular income tax, in both countries?`,
        options: [
          { text: `About five years`, why: `Much longer.` },
          { text: `About 200 years`, why: `Shorter.` },
          { text: `About 50 years` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: look at your last payslip or tax return. Write the percentage of your income that went to tax. Does it surprise you?`,
    starters: [`About ...% of my income went to tax`, `My reaction:...`],
  },
  deepen: {
    title: `Two experts`,
    summary: `Robert's highly educated dad was an expert on the history of education. His rich dad made himself an expert on the history of taxes. Each studied what mattered to his world. Rich dad's point: to understand how things happen with money, look at where the rules came from.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 4: rich dad's history of taxes (temporary war taxes: Britain vs Napoleon 1799–1816, U.S. Civil War 1861–1865; England permanent 1874; U.S. 1913 and the 16th Amendment; the Boston Tea Party; about 50 years to sell the idea; initially levied only against the rich; "once government got a taste of money, its appetite grew"; ended up punishing the poor and middle class who voted for it), poor dad as expert on the history of education. Retold in our own words.`,
};

export default lesson;

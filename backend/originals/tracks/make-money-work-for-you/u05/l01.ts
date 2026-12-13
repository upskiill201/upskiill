import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 1 — Robin Hood: Mr. Grant called him a crook, and the "take from the rich" idea backfired on the middle class. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Was Robin Hood a Hero?`,
  summary: `At school, Leo's teacher loved Robin Hood: the hero who robbed the rich to give to the poor. Mr. Grant called Robin Hood a crook. Not because he hated the poor, but because of who he said ends up paying.`,
  minutes: 12,
  outcomes: [
    `Explain why Mr. Grant called Robin Hood a crook`,
    `Say who Mr. Grant believed really pays for "tax the rich"`,
    `See why the uninformed lose the tax battle`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Two views of Robin Hood`,
      beats: [
        { speaker: `narrator`, text: `Leo's teacher told the story of Robin Hood and his Merry Men: a romantic hero who robbed from the rich and gave to the poor.` },
        { speaker: `narrator`, text: `Mr. Grant didn't see a hero. He called Robin Hood a crook. And he said Robin Hood's followers live on: "Why don't the rich pay for it?" "The rich should pay more tax and give it to the poor."` },
      ],
      choice: {
        prompt: `According to Mr. Grant, who actually ends up paying when people try to "take from the rich"?`,
        options: [
          { text: `The rich`, outcome: `That's the idea. Mr. Grant said the rich don't simply comply: they react, find legal ways round it, and the bill lands somewhere else.` },
          { text: `The middle class, especially the educated, higher-earning middle class`, outcome: `That's Mr. Grant's view. "The reality is that the rich are not taxed. It's the middle class, especially the educated upper-income middle class, who pays for the poor."`, best: true },
          { text: `Nobody: the money comes from the government`, outcome: `The government's money comes from taxes. Mr. Grant's point was about whose taxes.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The uninformed lose`,
      html:
        `<p>Mr. Grant said this battle between the haves and the have-nots has raged for hundreds of years, wherever laws are made. <strong>The people who lose are the uninformed</strong>: those who get up every day, work diligently and pay their taxes. "If they only understood the way the rich play the game, they could play it too."</p>` +
        `<p>Every time people try to punish the rich, he said, the rich react. They have the money, the power and the intent to change things. They hire smart lawyers and accountants, and persuade politicians to change laws or create legal loopholes.</p>` +
        `<p>That's why Leo cringes when parents tell their children to go to school and find a safe, secure job. <strong>"An employee with a safe, secure job, without financial aptitude, has no escape."</strong></p>`,
    },
  ],
  apply: {
    scenario: `Robin Hood and who pays.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Mr. Grant call Robin Hood?`,
        options: [
          { text: `A hero`, why: `That was the teacher.` },
          { text: `A crook` },
          { text: `A businessman`, why: `Not his word.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Mr. Grant's view.`,
        template: `It's the [[1]] class, especially the educated upper-income one, who pays for the [[2]].`,
        blanks: [[`middle`], [`poor`]],
        distractors: [`upper`, `rich`],
      },
      {
        kind: `sortGroups`,
        prompt: `Robin Hood thinking, or Mr. Grant thinking?`,
        groups: [`Robin Hood thinking`, `Mr. Grant thinking`],
        items: [
          { text: `"The rich should just pay for it."`, group: 0 },
          { text: `"Learn how the rich play the game, then play it too."`, group: 1 },
          { text: `"Take from the rich and give to everyone else."`, group: 0 },
          { text: `"Know the law, because not knowing it is expensive."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Who loses the battle over taxes, according to Mr. Grant?`,
        options: [
          { text: `The rich`, why: `He said they react and find a way.` },
          { text: `Politicians`, why: `Not his point.` },
          { text: `The uninformed who work hard and pay` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Leo's warning.`,
        tiles: [`An`, `employee`, `without`, `financial`, `aptitude`, `has`, `no`, `escape.`],
        distractors: [`job`],
      },
      {
        kind: `typeAnswer`,
        prompt: `What do the rich do when people try to punish them with taxes? (one word: they "______")`,
        answers: [`react`, `reacted`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's view of taxes. Which line would Mr. Grant say keeps Sam losing?`,
        lines: [`I'll learn how the tax rules work where I live.`, `It's not my business: the rich should handle it.`, `I'll find out how business owners are taxed differently.`],
        bug: 1,
        fix: `It is my business: I'll learn the rules.`,
        explanation: `The uninformed lose. Learning the rules is how you stop losing.`,
      },
      {
        kind: `mcq`,
        prompt: `How do the rich respond to higher taxes, in Mr. Grant's telling?`,
        options: [
          { text: `They hire smart lawyers and accountants and influence the laws` },
          { text: `They pay more without complaint`, why: `He said they don't just comply.` },
          { text: `They leave the country immediately`, why: `He described lawyers, accountants and loopholes.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `How "tax the rich" played out, in Mr. Grant's story.`,
        lines: [`People vote to tax the rich`, `The rich react and find ways round it`, `Government needs more money`, `Taxes reach the middle class`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their view.`,
        pairs: [
          [`The teacher`, `Robin Hood is a hero`],
          [`Mr. Grant`, `Robin Hood is a crook`],
          [`Leo's dad`, `The rich should pay more`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down how much tax you paid last year (roughly), and one thing you don't know about how taxes work where you live.`,
    starters: [`Last year I paid roughly $... in tax`, `Something I don't know about taxes here:...`],
  },
  deepen: {
    title: `Two dads, again`,
    summary: `From about age ten, Leo heard Mr. Grant call government workers lazy, and heard Leo's dad call the rich greedy crooks who should pay more. "Both sides had valid points," he writes. It wasn't easy to know which dad to believe. When he studied the history of taxes, though, one view made more financial sense to him. That history is the next lesson.`,
  },
  notes: `Source: source book, Lesson 4: the teacher's Robin Hood, Mr. Grant calling him a crook, "why don't the rich pay for it?", "the rich are not taxed; it's the middle class, especially the educated upper-income middle class, who pays for the poor", the war between haves and have-nots, the uninformed losing, the rich reacting (attorneys, accountants, politicians, loopholes), "an employee with a safe, secure job, without financial aptitude, has no escape", both dads having valid points. Retold in our own words.`,
};

export default lesson;

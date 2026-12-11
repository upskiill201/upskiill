import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 1 — Nora and Victor: money success is mostly behaviour, not intelligence. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `The Caretaker's Notebook`,
  summary: `Nora cleaned a school for 38 years and left $2.4 million. Victor ran a fund in Chicago and went bankrupt. Maya opens Nora's notebook to find out how.`,
  minutes: 12,
  outcomes: [
    `Explain why money success is mostly about behaviour`,
    `Tell the story of Nora and Victor in your own words`,
    `Spot the one behaviour that separated them`,
  ],
  learn: [
    {
      kind: `story`,
      title: `$2.4 million in a green notebook`,
      beats: [
        { speaker: `narrator`, text: `Maya Collins is 28, a physical therapist in Denver, and three days ago she got her first real raise: $68,000 a year. Then the lawyer called.` },
        { speaker: `narrator`, text: `Her great-aunt Nora had died at 91. Nora cleaned the same school in Dayton, Ohio, for 38 years, worked Saturdays at a hardware store, and drove a 14-year-old car.` },
        { speaker: `narrator`, text: `"Your aunt's estate is worth about $2.4 million," the lawyer said. "Most of it goes to the town library and the school. She left you $20,000. And this." He slid across a worn green notebook.` },
        { speaker: `narrator`, text: `No lottery. No inheritance. No secret business. Just 40 years of plain notes: what Nora saved, what she bought, and what she never sold.` },
        { speaker: `narrator`, text: `One name kept coming up. Victor Hale, a boy from Nora's school who became a star fund manager in Chicago. He earned more in one year than Nora earned in her whole life. He borrowed to build a lakefront mansion. In 2009, he went bankrupt.` },
        { speaker: `narrator`, text: `On the first page, in Nora's tidy handwriting: "Victor was smarter than me. That was never the point."` },
      ],
      choice: {
        prompt: `How do you think a school caretaker ended up so much richer than a fund manager?`,
        options: [
          { text: `She must have found a secret investment`, outcome: `There was no secret. She saved what she could, bought ordinary shares in big companies, and waited for decades.` },
          { text: `She behaved better with money for a very long time`, outcome: `That's it. Nora was patient; Victor was greedy. That alone was enough to beat a huge gap in education and pay.`, best: true },
          { text: `She was just lucky`, outcome: `Luck matters, and this course will show you how much. But Nora's notebook shows 40 years of the same boring choices, not one lucky break.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Only in money`,
      html:
        `<p>Think of any other field. A school caretaker can't out-operate a top heart surgeon. A hardware-store clerk can't out-design the best architects. Skill and training win, almost every time.</p>` +
        `<p>Money is different. Here, someone with no degree and no connections can beat someone with the best education and the best contacts. That happens because <strong>doing well with money has a little to do with how smart you are and a lot to do with how you behave.</strong></p>` +
        `<p>Most money advice is taught like physics: save 10%, keep six months of expenses, here's the formula. Nothing wrong with that. But knowing what to do tells you nothing about what happens in your head when you try to do it.</p>` +
        `<p>A genius who loses control of their emotions can be a money disaster. An ordinary person with a few good habits can become wealthy. That's what this course is about: the soft skills of money.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Doing well with money is less about what you know and more about how you behave.`,
    },
  ],
  apply: {
    scenario: `Nora, Victor, and the question in the notebook.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Nora do to build $2.4 million?`,
        options: [
          { text: `Saved what she could, bought shares in big companies, and waited for decades` },
          { text: `Won a lottery and kept it quiet`, why: `There was no win and no inheritance.` },
          { text: `Traded stocks every day on her lunch break`, why: `Her notebook shows the opposite: she bought and almost never sold.` },
        ],
        answer: 0,
        explanation: `Small savings, ordinary investments, decades of patience. That's the whole story.`,
      },
      {
        kind: `fillBlank`,
        prompt: `The big idea of this course.`,
        template: `Doing well with money has a little to do with how [[1]] you are and a lot to do with how you [[2]].`,
        blanks: [[`smart`], [`behave`]],
        distractors: [`rich`, `earn`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Keeps the same car for 14 years`, group: 0 },
          { text: `Borrows heavily to build a bigger house`, group: 1 },
          { text: `Buys shares and holds them for decades`, group: 0 },
          { text: `Assumes a big salary will always keep coming`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why can a caretaker beat a fund manager with money, when she could never beat a surgeon at surgery?`,
        options: [
          { text: `Money rules are easier to learn than surgery`, why: `The rules are simple. Following them is the hard part.` },
          { text: `Fund managers are bad at maths`, why: `Victor was brilliant with numbers. That didn't save him.` },
          { text: `With money, behaviour matters more than training` },
        ],
        answer: 2,
        explanation: `In surgery, skill decides the outcome. In money, patience, fear and greed often decide it.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the first line of Nora's notebook.`,
        tiles: [`Victor`, `was`, `smarter`, `than`, `me.`],
        distractors: [`richer`, `luckier`],
      },
      {
        kind: `findBug`,
        prompt: `Maya's first thoughts. Which one misses the point of Nora's notebook?`,
        lines: [`Nora didn't earn much, but she kept most of it.`, `If I just learn the right formula, I'll be fine.`, `She was patient for a really long time.`],
        bug: 1,
        fix: `Knowing the formula isn't enough; I have to behave well for years.`,
        explanation: `Knowing what to do tells you nothing about what happens in your head when you try to do it.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years did Nora clean the same school? (a number)`,
        answers: [`38`, `thirty-eight`],
        placeholder: `A number`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their story.`,
        pairs: [
          [`Nora`, `Cleaned a school, left $2.4 million`],
          [`Victor`, `Star fund manager, went bankrupt`],
          [`Maya`, `Just got her first real raise`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Maya says: "So I just need to be more like Nora and less like Victor." What's the bigger lesson?`,
        options: [
          { text: `Fund managers can't be trusted`, why: `It's not about his job.` },
          { text: `Money is a soft skill: how you behave beats what you know` },
          { text: `Only old people get rich`, why: `Time helps, but that isn't the lesson here.` },
        ],
        answer: 1,
        explanation: `The surprise isn't who won. It's that this can happen at all, and it happens in money more than anywhere else.`,
      },
      {
        kind: `sortGroups`,
        prompt: `Knowing or behaving?`,
        groups: [`Knowing`, `Behaving`],
        items: [
          { text: `Reading that you should keep six months of expenses`, group: 0 },
          { text: `Not selling when your shares drop 30%`, group: 1 },
          { text: `Learning what an index fund is`, group: 0 },
          { text: `Saying no to a car you could easily borrow for`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down one money decision you made this month. Was it driven more by what you know, or by how you felt?`,
    starters: [`This month I decided to...`, `What was really driving it was...`],
  },
  deepen: {
    title: `Money is the biggest show on earth`,
    summary: `Everyone deals with money, whether they care about it or not. Over the years we've become better farmers, plumbers and chemists through trial and error. But there's little sign we've become better at saving, avoiding debt or knowing what money does for our happiness. Part of the reason: we're taught money like physics, with laws, when it behaves more like psychology, with emotions. To understand why people bury themselves in debt, study greed and hope, not interest rates.`,
  },
  notes: `Source: founder-supplied money-psychology book, Introduction (the janitor who left a fortune vs the finance executive who went bankrupt; behaviour over intelligence; money taught like physics, not psychology). Nora and Victor are Teyro characters; names, places and numbers are ours.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 3 — step 3: choose friends carefully (the power of association). */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Choose Your Friends`,
  summary: `Robert has friends who've made over a billion dollars. They all report the same strange thing: their friends with no money never ask how they did it. They ask for one of two things instead.`,
  minutes: 11,
  outcomes: [
    `Explain step three: the power of association`,
    `Learn from rich and struggling friends alike`,
    `Spot when the crowd is too late`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `Robert chooses his friends by how much money they have.`, isFact: false, explain: `"I do not choose my friends by their financial statements." He has friends who've taken vows of poverty and friends who earn millions, and learns from all of them.` },
        { text: `Friends with no money usually ask billionaires how they did it.`, isFact: false, explain: `His billionaire friends say they're asked for a loan or a job, never how.` },
        { text: `If a great deal is on the front page, it's usually too late.`, isFact: true, explain: `"It is usually the crowd that shows up late that is slaughtered."` },
        { text: `When TV experts disagree, the smart thing is to listen to both.`, isFact: true, explain: `"Keep your mind open, because both have valid points." Poor people, Robert says, tend to listen only to Chicken Little.` },
      ],
    },
    {
      kind: `reading`,
      title: `Birds of a feather`,
      html:
        `<p>Robert's friends with money talk about money. Not to brag: they're interested. So he learns from them and they learn from him. His friends who struggle don't like talking about money; they find it rude. He learns from them too: what <em>not</em> to do.</p>` +
        `<p><strong>"Don't listen to poor or frightened people."</strong> He loves those friends, but to them the sky is always falling. A friend once excitedly told him about a 6% savings deposit. Robert said he earned 16%. The next day the friend sent him an article on why that was dangerous. Years later, Robert still earns 16%, and his friend still earns 6%.</p>` +
        `<p>Wise investors, he says, buy when an investment isn't popular, like surfers getting into position for the next wave. Information is where money is made, and that's what good friends share. "The sooner you know, the better your chances."</p>`,
    },
  ],
  apply: {
    scenario: `The power of association.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What do Robert's billionaire friends say their broke friends ask them for?`,
        options: [
          { text: `A loan or a job` },
          { text: `How they did it`, why: `That's what they never ask.` },
          { text: `Advice on books`, why: `A loan or a job.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's warning.`,
        template: `Don't listen to [[1]] or frightened people.`,
        blanks: [[`poor`]],
        distractors: [`rich`, `old`],
      },
      {
        kind: `sortGroups`,
        prompt: `Good association habit, or bad?`,
        groups: [`Bad`, `Good`],
        items: [
          { text: `Dropping a plan because a worried friend said so`, group: 0 },
          { text: `Learning what not to do from friends who struggle`, group: 1 },
          { text: `Only listening to the expert who agrees with you`, group: 0 },
          { text: `Talking money with friends who are interested in it`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert earned 16%. What did his worried friend's deposit pay? (a number, percent)`,
        answers: [`6`, `6%`, `six`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `Who usually gets hurt in a market, according to Robert?`,
        options: [
          { text: `The first buyers`, why: `They buy when it's unpopular.` },
          { text: `The crowd that shows up late` },
          { text: `Nobody`, why: `Late crowds get hurt.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the surfers' saying.`,
        tiles: [`There`, `is`, `always`, `another`, `wave.`],
        distractors: [`last`],
      },
      {
        kind: `findBug`,
        prompt: `Jamal's plan for good money friends. Which line breaks step three?`,
        lines: [`I'll learn from friends at every income level.`, `I'll only trust the friend who says everything will crash.`, `I'll find people who are interested in money and talk with them.`],
        bug: 1,
        fix: `I'll listen to both sides and then analyse.`,
        explanation: `That's Chicken Little. Robert says listen to both, then think.`,
      },
      {
        kind: `mcq`,
        prompt: `Where does Robert say money is really made?`,
        options: [
          { text: `In the bank`, why: `On information.` },
          { text: `By working longer`, why: `On information.` },
          { text: `On information: the sooner you know, the better` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `How a wise investor rides a wave.`,
        lines: [`Notice what's unpopular`, `Get in position`, `Buy before the crowd`, `Leave before the crowd arrives late`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each friend to what you learn from them.`,
        pairs: [
          [`Friends with money`, `How money works`],
          [`Friends who struggle`, `What not to do`],
          [`Frightened friends`, `Noise to ignore`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list the five people you talk to most about money. Next to each, write whether they're interested in it, afraid of it, or avoid it. Who could you add?`,
    starters: [`1:...`, `2:...`, `3:...`, `Someone I could add:...`],
  },
  deepen: {
    title: `How far from the inside?`,
    summary: `Robert says it's all, in a sense, "insider trading": some forms are illegal, some are perfectly legal, and the only question is how far from the inside you are. He isn't saying do anything illegal. He's saying the people around you decide how early you hear things, and that's what friends are for.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started step 3 "Choose friends carefully: the power of association": not choosing friends by financial statements, friends with money talk about money, learning what not to do from struggling friends, billionaire friends asked only for a loan or a job, "don't listen to poor or frightened people", listening to both TV experts, the 6% CD vs 16%, the late crowd, front-page deals too late, surfers and another wave, buying when unpopular, legal and illegal "insider trading" and how far from the inside you are. Retold in our own words.`,
};

export default lesson;

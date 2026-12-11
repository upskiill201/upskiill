import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 3 — things never worth risking; "enough" isn't too little. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Never Risk What You Need`,
  summary: `Some things are never worth risking, however good the odds: your home, your reputation, your freedom, the people you love. Nora kept a list.`,
  minutes: 11,
  outcomes: [
    `Name the things that are never worth risking`,
    `Explain why "enough" doesn't mean too little`,
    `Turn down a "great deal" that risks what you need`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Sam's "can't lose" deal`,
      before: {
        label: `Sam's pitch`,
        text: `"My cousin's opening a gym franchise. Put in $15,000 and you'll double it in two years. You could borrow against your car, or use your emergency fund. Can't lose!"`,
      },
      after: {
        label: `Nora's test`,
        text: `What do I need that this risks? My emergency fund and my car to get to work. What do I get if it works? Money I don't need. Then the answer is no, even if the odds are good.`,
      },
      notes: [
        `Good odds aren't enough when the downside is losing what you need.`,
        `Maya can still invest in things she likes, with money she can afford to lose.`,
      ],
    },
    {
      kind: `reading`,
      title: `Nora's "never" list`,
      html:
        `<p>Inside the back cover of Nora's notebook was a short list headed <strong>"Never worth it"</strong>: my good name, my freedom, my independence, my family and friends, being loved by the people I love, my peace of mind.</p>` +
        `<p>"No amount of money is worth gambling these," she wrote. "And the best way to keep them safe is to know when to stop."</p>` +
        `<p>One more thing: "enough" doesn't mean too little. It means realising that the opposite, an endless hunger for more, will push you to the point of regret. The only way to know where your edge is, is to sometimes go past it. Enough is choosing not to.</p>`,
    },
  ],
  apply: {
    scenario: `Things that are never worth the bet.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `On Nora's "never worth it" list?`,
        groups: [`Never risk it`, `Fine to risk a little`],
        items: [
          { text: `Your good name`, group: 0 },
          { text: `$200 on a hobby you enjoy`, group: 1 },
          { text: `Your family and friends`, group: 0 },
          { text: `Your freedom`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Sam's gym deal has good odds. Why should Maya still say no?`,
        options: [
          { text: `Gyms always fail`, why: `Not true, and not the point.` },
          { text: `It risks her emergency fund and car for money she doesn't need` },
          { text: `Sam is a bad friend`, why: `Sam means well.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Complete Nora's line.`,
        template: `No amount of money is worth [[1]] these.`,
        blanks: [[`gambling`, `risking`]],
        distractors: [`saving`, `spending`],
      },
      {
        kind: `mcq`,
        prompt: `What does "enough" really mean?`,
        options: [
          { text: `Living on as little as possible`, why: `Enough isn't too little.` },
          { text: `Never buying anything nice`, why: `You can enjoy money and still have enough.` },
          { text: `Knowing where to stop before hunger for more leads to regret` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Maya's reasoning about the gym deal. Which line is the trap?`,
        lines: [`I'd like more money one day.`, `The odds look good, so the downside doesn't matter.`, `My emergency fund keeps me safe.`],
        bug: 1,
        fix: `The odds look good, but the downside is losing what I need.`,
        explanation: `When the downside is ruin, the odds don't matter.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the bet to what it really risks.`,
        pairs: [
          [`Borrow against your car`, `How you get to work`],
          [`Lie on a loan form`, `Your good name`],
          [`Use your emergency fund`, `Your peace of mind`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much does Sam want Maya to put into the gym, in dollars?`,
        answers: [`15000`, `15,000`, `$15,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's two questions.`,
        tiles: [`What`, `do`, `I`, `need`, `that`, `this`, `risks?`],
        distractors: [`want`],
      },
      {
        kind: `mcq`,
        prompt: `Maya wants to invest something in Sam's cousin to be supportive. What fits Nora's rules?`,
        options: [
          { text: `A small amount she could lose without any harm` },
          { text: `Her whole emergency fund`, why: `That's money she needs.` },
          { text: `A loan against her car`, why: `That risks how she gets to work.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Enough thinking or never-enough thinking?`,
        groups: [`Enough`, `Never enough`],
        items: [
          { text: `"I'm fine. I don't need to bet the house."`, group: 0 },
          { text: `"Double or nothing."`, group: 1 },
          { text: `"Just a little more and then I'll stop."`, group: 1 },
          { text: `"That's not worth the risk to me."`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own "never worth it" list: at least four things you'd never risk for more money.`,
    starters: [`Never worth it:...`, `The one I'm most likely to forget is...`],
  },
  deepen: {
    title: `How smart people talk themselves past the edge`,
    summary: `Very few people set out to risk everything. It happens slowly: a bit more debt, a slightly riskier bet, a rule bent once. Each step feels small. That's why having a written "never" list before you need it is so powerful. It's a decision made calmly, ready for the day you're not calm.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 3 (things never worth risking: reputation, freedom, independence, family and friends, being loved, happiness; "enough" is not too little; the edge). Gym scene is Teyro's.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 3 — we learn by imitation, but wealth is invisible, so we copy the wrong thing. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `What the Feed Hides`,
  summary: `Sam follows 200 people who look rich. He can't see a single one of their bank balances. So what is he actually learning from them?`,
  minutes: 11,
  outcomes: [
    `Explain why it's hard to learn wealth by copying others`,
    `Spot what social media shows and hides`,
    `Find better role models for money`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `You can tell who's wealthy by looking at their posts.`, isFact: false, explain: `Posts show spending: cars, holidays, homes. Wealth is money not spent, so it never appears.` },
        { text: `People learn a lot about money by copying others.`, isFact: true, explain: `We learn by watching. The trouble is that with money, the wise part is invisible, so we copy the visible spending instead.` },
        { text: `Someone with a huge house is probably wealthy.`, isFact: false, explain: `They might be. They might also owe more than it's worth. The house tells you what they spent, not what they have.` },
        { text: `It's hard to find wealthy role models because their wealth is hidden.`, isFact: true, explain: `The quiet savers don't post their savings. You have to look for behaviour, not stuff.` },
      ],
    },
    {
      kind: `reading`,
      title: `Copying the wrong thing`,
      html:
        `<p>We learn most things by watching other people. That works for cooking or football. It works badly for wealth, because the wealthy part (saving, not spending, holding on) is invisible.</p>` +
        `<p>So we copy what we can see: the car, the house, the holidays. And we end up copying the spending of people who may not be wealthy at all.</p>` +
        `<p>Maya's fix: she stops asking "who looks rich?" and starts asking "who seems calm about money, never stressed, never in debt?" Those people are harder to spot, and much better to learn from.</p>`,
    },
  ],
  apply: {
    scenario: `What the feed shows, and what it hides.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What do social media posts mostly show about money?`,
        options: [
          { text: `How much people have saved`, why: `Almost never.` },
          { text: `What people spent` },
          { text: `How much debt they have`, why: `Rarely shown.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Shows up on the feed, or hidden?`,
        groups: [`Shows up`, `Hidden`],
        items: [
          { text: `A beach holiday`, group: 0 },
          { text: `A credit card balance`, group: 1 },
          { text: `A new car`, group: 0 },
          { text: `Ten years of steady investing`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The problem with copying.`,
        template: `With money, the wise part is [[1]], so we copy the visible [[2]] instead.`,
        blanks: [[`invisible`, `hidden`], [`spending`]],
        distractors: [`obvious`, `saving`],
      },
      {
        kind: `mcq`,
        prompt: `What does Maya start asking instead of "who looks rich?"`,
        options: [
          { text: `"Who has the most followers?"`, why: `Followers don't mean wealth.` },
          { text: `"Who earns the most?"`, why: `That's income, not wealth.` },
          { text: `"Who seems calm about money and never in debt?"` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many rich-looking accounts does Sam follow? (a number)`,
        answers: [`200`, `two hundred`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's reasoning. Which line copies the wrong thing?`,
        lines: [`These people seem successful.`, `So I should buy what they buy.`, `I can't see their savings, though.`],
        bug: 1,
        fix: `So I should look at how they behave, not what they buy.`,
        explanation: `Copying purchases copies spending, not wealth.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match what you see to what it might really mean.`,
        pairs: [
          [`A huge house`, `Possibly a huge mortgage`],
          [`A luxury holiday post`, `Possibly a credit card bill`],
          [`An ordinary car and no stress`, `Possibly real wealth`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do we copy what we can see?`,
        options: [
          { text: `It's the only information in front of us` },
          { text: `It's always accurate`, why: `It's often misleading.` },
          { text: `Experts tell us to`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Maya's new question.`,
        tiles: [`Who`, `seems`, `calm`, `about`, `money?`],
        distractors: [`rich`],
      },
      {
        kind: `sortGroups`,
        prompt: `Good money role model, or poor one?`,
        groups: [`Good role model`, `Poor role model`],
        items: [
          { text: `A friend who's debt-free and never stressed`, group: 0 },
          { text: `An influencer posting a new car every year`, group: 1 },
          { text: `An aunt who quietly saved for 40 years`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: name one person in your life who seems genuinely calm about money. Ask them one question about how they do it this week.`,
    starters: [`The calmest person I know about money:...`, `My question for them:...`],
  },
  deepen: {
    title: `Unfollow, or follow differently`,
    summary: `You don't have to quit social media. But it's worth noticing that almost everything it shows about money is spending. Following a few people who talk honestly about saving, mistakes and patience, and muting a few who post nothing but stuff, can quietly shift what "normal" looks like to you.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 9 (we learn by imitation but wealth is invisible, so it's hard to learn from; we judge by what we see). Teyro characters.`,
};

export default lesson;

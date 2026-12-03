import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 7 — the cure for laziness: a little greed (WII-FM); guilt is worse than greed. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `A Little Greed`,
  summary: `"Do you think money grows on trees?" Most of us grew up hearing that wanting nice things is selfish. Robert says that guilt keeps people stuck, and that the best cure for laziness is a radio station called WII-FM.`,
  minutes: 11,
  outcomes: [
    `Explain why Robert calls a little greed the cure for laziness`,
    `Spot money guilt from childhood`,
    `Use "What's in it for me?" to get moving`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Tune in to WII-FM`,
      html:
        `<p>"Greedy people are bad people," Robert's mother used to say. Parents suppress desire with guilt: "You only think about yourself." "Do you think we're made of money?" Or the reverse: "I'm sacrificing my life to buy this for you."</p>` +
        `<p>So how do you beat laziness? <strong>"A little greed."</strong> It's the radio station <strong>WII-FM: What's In It For Me?</strong> Sit down and ask: "What would my life be like if I never had to work again?" "What would I do if I had all the money I needed?"</p>` +
        `<p>Without that little greed, that desire for something better, no progress happens. New inventions come because people want something better. We study hard because we want something better. Whenever you're avoiding something you know you should do, ask: <strong>"What's in it for me?"</strong></p>` +
        `<p>Rich dad: <strong>"Guilt is worse than greed, for guilt robs the body of its soul."</strong> Too much greed isn't good, Robert adds, like too much of anything.</p>`,
    },
    {
      kind: `compare`,
      title: `The neighbour's garage`,
      before: {
        label: `Guilt in action`,
        text: `Robert's stone-broke neighbour can't park in his garage: it's full of toys for his kids. "I don't want them to know the feeling of want." A new credit card arrives and he takes them to Las Vegas. "I'm doing it for the kids." Nothing set aside for college or retirement.`,
      },
      after: {
        label: `A little greed, used well`,
        text: `Robert's friend tells his son: here's $3,000 for your car, but first you have to double it in the stock market. The boy's desire for a car turns into hunger to learn.`,
      },
      notes: [
        `Desire isn't the enemy. Using it badly is. Chapter 10 returns to the friend's son.`,
      ],
    },
  ],
  apply: {
    scenario: `A little greed.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `What WII-FM stands for.`,
        template: `What's [[1]] It For [[2]]?`,
        blanks: [[`In`], [`Me`]],
        distractors: [`On`, `You`],
      },
      {
        kind: `mcq`,
        prompt: `What's Robert's cure for laziness?`,
        options: [
          { text: `A little greed` },
          { text: `More discipline`, why: `He said a little greed.` },
          { text: `Guilt`, why: `He said guilt is worse.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's line.`,
        tiles: [`Guilt`, `is`, `worse`, `than`, `greed.`],
        distractors: [`better`],
      },
      {
        kind: `sortGroups`,
        prompt: `Childhood money guilt, or healthy desire?`,
        groups: [`Guilt`, `Healthy desire`],
        items: [
          { text: `"Do you think money grows on trees?"`, group: 0 },
          { text: `"What would my life be if I never had to work?"`, group: 1 },
          { text: `"You only think about yourself."`, group: 0 },
          { text: `"I want something better for my family, so what's the plan?"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What was in the broke neighbour's garage?`,
        options: [
          { text: `A boat`, why: `Toys for his kids.` },
          { text: `Toys for his kids` },
          { text: `Nothing`, why: `It was full of toys.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `Finish rich dad's line: "Guilt is worse than greed, for guilt robs the body of its ____." (one word)`,
        answers: [`soul`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Which line is guilt, not desire, talking?`,
        lines: [`I'd love to stop working by 55. What would it take?`, `Wanting that is selfish; I should just be grateful.`, `What's in it for me if I learn this?`],
        bug: 1,
        fix: `Wanting that is fine. What's the plan?`,
        explanation: `Robert says millions feel guilty about desire, and it stops them trying.`,
      },
      {
        kind: `orderLines`,
        prompt: `Using WII-FM.`,
        lines: [`Notice you're avoiding something`, `Ask "What's in it for me?"`, `Picture the better life`, `Take the next step`],
      },
      {
        kind: `mcq`,
        prompt: `Does Robert say more greed is always better?`,
        options: [
          { text: `Yes, the more the better`, why: `He says too much isn't good.` },
          { text: `Yes, it's the only motivator`, why: `He says a little.` },
          { text: `No: too much greed isn't good, as with anything in excess` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the saying to who said it.`,
        pairs: [
          [`"Greedy people are bad people."`, `Robert's mother`],
          [`"Guilt is worse than greed."`, `Rich dad`],
          [`"I'm doing it for the kids."`, `The broke neighbour`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: answer Robert's question honestly: what would your life be like if you never had to work again? Write at least three specific things. That's your WII-FM.`,
    starters: [`If I never had to work again, I would...`, `What's in it for me to keep going:...`],
  },
  deepen: {
    title: `Damned if you do`,
    summary: `Robert ends with Eleanor Roosevelt: do what you feel in your heart to be right, because you'll be criticised anyway. People will call you greedy if you try and foolish if you fail. He says the hardest part of leaving the Rat Race was fighting his parents' "We can't afford that" and "Stop thinking only about yourself" in his own head.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Overcoming Laziness: "greedy people are bad people", parents' guilt lines, the reverse guilt trip, the stone-broke neighbour's garage full of toys and Las Vegas on a new credit card, "a little greed", WII-FM ("What's in it for me?"), "what would my life be like if I never had to work again?", progress from desire, "guilt is worse than greed, for guilt robs the body of its soul", too much greed not good, Eleanor Roosevelt; compare also uses Getting Started step 8 (the $3,000 for a car). Retold in our own words.`,
};

export default lesson;

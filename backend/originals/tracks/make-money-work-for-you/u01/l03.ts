import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 3 — working for free, the climbing pay offer, and the two emotions that set a person's price. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `What's Your Price?`,
  summary: `Three weeks of dusting cans for nothing. Then rich dad buys the boys an ice cream, sits them at a picnic table and starts offering money. Twenty-five cents an hour. A dollar. Two dollars. How high would you let him go?`,
  minutes: 12,
  outcomes: [
    `Name the two emotions that run most people's money lives`,
    `Explain why a bigger offer can be a trap`,
    `Notice the pull of an offer before you answer it`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The picnic table`,
      beats: [
        { speaker: `narrator`, text: `Three more Saturdays dusting cans, now for nothing. Then rich dad pulls up, buys two ice creams and walks the boys to a picnic table in the park, where grown-ups are playing softball.` },
        { speaker: `narrator`, text: `"Those are good, hardworking people. They work hard for little money, hold on to the idea of job security, and look forward to a three-week holiday and maybe a small pension. If that excites you, I'll give you a raise to 25 cents an hour."` },
        { speaker: `narrator`, text: `The boys say nothing. "Okay. A dollar an hour." Robert's heart races. "Two dollars an hour." It's 1956. Two dollars would make him the richest kid in town. The ice cream is melting down his hand.` },
      ],
      choice: {
        prompt: `Two dollars an hour. What's going on inside Robert?`,
        options: [
          { text: `He's calm: money doesn't tempt him`, outcome: `Not at all. His brain is screaming "Take it! Take it!" He pictures a new bike and a baseball glove, and nobody calling him poor again.`, best: false },
          { text: `He badly wants it, but keeps his mouth shut`, outcome: `Exactly. Part of him is desperate to say yes. Somehow his mouth stays shut, and rich dad keeps going.`, best: true },
          { text: `He's angry: it's an insult`, outcome: `No. It's more money than he's ever imagined, and every part of him wants it. He just doesn't say so.` },
        ],
      },
    },
    {
      kind: `story`,
      title: `Five dollars`,
      beats: [
        { speaker: `narrator`, text: `"Okay. Five dollars an hour." In 1956, not many grown-ups earn that.` },
        { speaker: `narrator`, text: `And suddenly the offer is so big it's ridiculous, and something changes. The temptation goes quiet. Robert looks at Mike. Mike looks back. The needy part of them has gone silent, and the part with no price has taken over.` },
        { speaker: `narrator`, text: `"Good," says rich dad softly. "Most people have a price. And they have a price because of two emotions: fear and greed."` },
      ],
    },
    {
      kind: `reading`,
      title: `Fear first, then greed`,
      html:
        `<p>Rich dad explained the pattern. <strong>First, the fear of being without money</strong> makes us work hard. Then the paycheck arrives, and <strong>greed, or desire,</strong> starts us thinking about all the wonderful things money can buy.</p>` +
        `<p>Get up, go to work, pay bills. Get up, go to work, pay bills. Offer people more money and they just keep the cycle going, at a higher level of spending. <strong>He called it the Rat Race.</strong></p>` +
        `<p>Every person has a weak, needy part that can be bought, he said, and a part that can never be bought. The question is only which one is stronger.</p>` +
        `<p>That's why he tempted the boys. When they stopped reacting and stayed quiet, they were thinking in spite of strong emotions. "That's the first step."</p>`,
    },
  ],
  apply: {
    scenario: `Fear, greed and the offer at the picnic table.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Put rich dad's offers in order.`,
        lines: [`25 cents an hour`, `1 dollar an hour`, `2 dollars an hour`, `5 dollars an hour`],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's diagnosis.`,
        template: `Most people have a price, because of two emotions: [[1]] and [[2]].`,
        blanks: [[`fear`], [`greed`, `desire`]],
        distractors: [`pride`, `love`],
      },
      {
        kind: `mcq`,
        prompt: `In rich dad's pattern, which emotion pushes people out the door to work first?`,
        options: [
          { text: `Greed`, why: `Greed comes second, once the paycheck arrives.` },
          { text: `Boredom`, why: `Not part of his pattern.` },
          { text: `Fear of being without money` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Fear talking, or greed talking?`,
        groups: [`Fear`, `Greed`],
        items: [
          { text: `"What if I can't make rent?"`, group: 0 },
          { text: `"With this raise I can finally get the bigger car."`, group: 1 },
          { text: `"I'd better not complain, they might let me go."`, group: 0 },
          { text: `"Payday! Let's book that trip."`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the Rat Race.`,
        tiles: [`Get`, `up,`, `go`, `to`, `work,`, `pay`, `bills.`],
        distractors: [`invest,`, `relax.`],
      },
      {
        kind: `mcq`,
        prompt: `Why did rich dad keep raising the offer?`,
        options: [
          { text: `To test whether the boys' emotions or their heads would answer` },
          { text: `He'd decided to pay them after all`, why: `He wanted to see if they could think in spite of temptation.` },
          { text: `To show off his money`, why: `It was a test, not a boast.` },
        ],
        answer: 0,
        explanation: `"By not giving in to your emotions, you were able to delay your reactions and think."`,
      },
      {
        kind: `typeAnswer`,
        prompt: `What name did rich dad give the get-up, work, pay-bills cycle? (two words)`,
        answers: [`rat race`, `the rat race`],
        placeholder: `Two words`,
      },
      {
        kind: `findBug`,
        prompt: `Leo gets a 20% raise. Which step keeps him in the Rat Race?`,
        lines: [`Notice the excitement and wait a day before deciding anything.`, `Upgrade the flat and the car the same week.`, `Put part of the raise toward something that earns.`],
        bug: 1,
        fix: `Keep my spending where it was for now.`,
        explanation: `More money, more spending: the cycle just runs at a higher level.`,
      },
      {
        kind: `mcq`,
        prompt: `You're offered a big pay rise to move to a job you'd hate. Your heart is racing. What's rich dad's first step?`,
        options: [
          { text: `Say yes before they change their mind`, why: `That's the emotion answering.` },
          { text: `Admit to yourself what you feel, then think before you answer` },
          { text: `Say no: money is the root of evil`, why: `Avoiding money is just as emotional as grabbing it.` },
        ],
        answer: 1,
        explanation: `"The first step is telling the truth" about how you feel, to yourself. Then use your head.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each moment to what it showed.`,
        pairs: [
          [`Robert's heart racing at $2`, `The part of us that can be bought`],
          [`Silence at $5`, `The part with no price`],
          [`The softball players`, `Hard work for little money`],
          [`A raise spent on a bigger car`, `The cycle at a higher level`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: what's your price? Write the pay rise that would make you take a job you'd hate. Then write what fear or desire is behind that number.`,
    starters: [`I'd take a job I hate for...`, `The feeling behind that number is...`],
  },
  deepen: {
    title: `Tell the truth`,
    summary: `"Any hints?" Mike asked. "The first step is telling the truth," said rich dad. Not to anyone else: to yourself. Most people feel the fear of not having money and react instead of thinking. They go to work hoping the paycheck will calm the fear, and it never does. Next lesson: what happens when you name the feeling before you act on it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 1: working for free, the picnic table and ice cream, the softball players, offers of 25 cents/$1/$2/$5, "most people have a price" because of fear and greed, the get-up-go-to-work-pay-bills pattern called the Rat Race, the weak needy part vs the part that can't be bought, "the first step is telling the truth". Retold in our own words.`,
};

export default lesson;

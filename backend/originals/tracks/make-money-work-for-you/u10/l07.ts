import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 7 — step 8: use assets to buy luxuries (the power of focus); the $3,000 car deal; 100 people with $10,000. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Let Assets Buy Your Luxuries`,
  summary: `A friend's 16-year-old wanted a car and planned to raid his college savings for it. His dad asked Robert whether to just buy one. Robert asked a better question, and the boy ended up more excited about something other than the car.`,
  minutes: 12,
  outcomes: [
    `Explain step eight: use desire to fuel investing`,
    `Tell the $3,000 car story`,
    `Explain Robert's "100 people with $10,000" prediction`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `The $3,000 deal`,
      text: `My friend gave his son $3,000 for a car, with a catch: he couldn't spend it on a car directly. First they played a money game and talked. Then the boy had to use the $3,000 to buy and sell shares until he'd made $6,000. Then he could buy the car, and the original $3,000 would go back to his college fund. He got lucky early, lost money, and now reads the business pages hungrily.`,
      hotspots: [
        { phrase: `he couldn't spend it on a car directly`, note: `Robert's question to the father: "Can you use this desire to own a car to inspire your son to learn something?"` },
        { phrase: `until he'd made $6,000`, note: `The asset buys the luxury, the same as Kim's Mercedes. Desire becomes the fuel for learning to invest.` },
        { phrase: `He got lucky early, lost money`, note: `Down $2,000, with $1,000 left. He knew if he lost it all, he'd walk for two more years, and didn't seem to mind: he'd found a game more fun than the car.` },
        { phrase: `reads the business pages hungrily`, note: `His father: "That is the best $3,000 I've ever spent on his education." Better to lose $3,000 at 16 than everything at 50.` },
      ],
    },
    {
      kind: `reading`,
      title: `100 people, $10,000 each`,
      html:
        `<p>Give 100 people $10,000 at the start of the year, Robert predicts, and by the end:</p>` +
        `<p><strong>80</strong> would have nothing left, many with more debt after using it as a deposit on a car, appliances or a holiday.<br><strong>16</strong> would have grown it by 5 to 10 percent.<br><strong>4</strong> would have turned it into $20,000, or into millions.</p>` +
        `<p>The difference isn't the money. It's the mental strength to direct money to the right use. "As a habit, I use my desire to consume to inspire and motivate my financial genius to invest." <strong>"The easy road often becomes hard, and the hard road often becomes easy."</strong></p>`,
    },
  ],
  apply: {
    scenario: `Assets buy the luxuries.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What was the catch on the son's $3,000?`,
        options: [
          { text: `He had to turn it into $6,000 through investing before buying the car` },
          { text: `He had to pay it back`, why: `He had to double it.` },
          { text: `He could only spend half`, why: `He had to double it first.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's 100 people, from most to fewest.`,
        lines: [`80: nothing left`, `16: up 5 to 10 percent`, `4: doubled or more`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Out of 100 people given $10,000, how many does Robert predict would end with nothing? (a number)`,
        answers: [`80`, `eighty`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's line.`,
        template: `The easy road often becomes [[1]], and the hard road often becomes [[2]].`,
        blanks: [[`hard`], [`easy`]],
        distractors: [`long`, `short`],
      },
      {
        kind: `mcq`,
        prompt: `What did the father call the $3,000?`,
        options: [
          { text: `A mistake`, why: `He called it the best money he'd spent.` },
          { text: `The best $3,000 he'd ever spent on his son's education` },
          { text: `A loan`, why: `He called it education.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Which of the 100 is this person likely to be?`,
        groups: [`The 80`, `The 4`],
        items: [
          { text: `Puts the $10,000 down on a new car`, group: 0 },
          { text: `Uses it to buy an asset that pays monthly`, group: 1 },
          { text: `Books a big holiday`, group: 0 },
          { text: `Turns desire into a plan to invest`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's habit.`,
        tiles: [`I`, `use`, `my`, `desire`, `to`, `consume`, `to`, `inspire`, `me`, `to`, `invest.`],
        distractors: [`borrow.`],
      },
      {
        kind: `findBug`,
        prompt: `A parent's plan for a teenager who wants a phone. Which step misses the lesson?`,
        lines: [`Give her some money to invest first.`, `Just buy the phone so she stops asking.`, `Let her buy it once her investment has paid for it.`],
        bug: 1,
        fix: `Use the want to teach her to make money work.`,
        explanation: `Robert to the father: "It might relieve the pressure in the short term, but what have you taught him in the long term?"`,
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say happens if your financial intelligence is low?`,
        options: [
          { text: `Money obeys you`, why: `The opposite.` },
          { text: `Nothing changes`, why: `Money runs over you.` },
          { text: `Money runs all over you, and you work for it all your life` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to who paid for their luxury.`,
        pairs: [
          [`Kim's Mercedes`, `Her apartment buildings`],
          [`The son's car`, `His share trading, if he makes $6,000`],
          [`Robert's Porsche`, `His corporation's property cash flow`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: pick one thing you really want to buy. Set the rule: an investment has to make the money for it first. Write the want, the investment, and the target.`,
    starters: [`What I want:... costs $...`, `The investment that must pay for it:...`, `My target:...`],
  },
  deepen: {
    title: `Master of money`,
    summary: `"To be the master of money, you need to be smarter than it," Robert writes. "Then money will do as it is told. It will obey you. Instead of being a slave to it, you will be the master of it." If money is smarter than you, he says, you'll work for it all your life.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started step 8 "Use assets to buy luxuries: the power of focus": the friend's 16-year-old and the car, "can you use this desire… to inspire your son to learn something?", $3,000 with a catch (the money game, the Wall Street Journal, double it to $6,000, the $3,000 back to college), lucky early then down $2,000 with $1,000 left, "best $3,000 I've ever spent on his education", self-discipline, 100 people with $10,000 (80/16/4), using desire to consume to inspire investing, the Porsche, "the easy road often becomes hard", master of money. Retold in our own words.`,
};

export default lesson;

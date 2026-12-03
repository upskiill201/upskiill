import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 4 — the Rat Race on a real month's statement: fear pushes, desire pulls, and a raise just speeds the wheel. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Fear Pushes, Desire Pulls`,
  summary: `Rich dad said fear pushes you out the door and desire calls you back to the shops. Watch it happen to one month of a real paycheck, and see why the people who earn more often feel the most afraid.`,
  minutes: 13,
  outcomes: [
    `Trace the Rat Race on a monthly statement`,
    `Explain why rich people can be just as afraid as poor people`,
    `Spot fear doing the thinking in a money decision`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Dana's month`,
      owner: `Dana, 29, office manager`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3200 },
        { section: `expenses`, label: `Rent`, amount: 1300 },
        { section: `expenses`, label: `Food and bills`, amount: 900 },
        { section: `expenses`, label: `Car payment`, amount: 350 },
        { section: `expenses`, label: `Card payment`, amount: 250 },
        { section: `liabilities`, label: `Car loan`, amount: 11000 },
        { section: `liabilities`, label: `Credit card`, amount: 4000 },
      ],
      moves: [
        {
          prompt: `Rumours of layoffs at Dana's company. She lies awake. What does fear tell her to do?`,
          options: [
            { text: `Work every Saturday for overtime`, changes: [{ section: `income`, label: `Overtime`, amount: 500 }], note: `Fear pushed her out the door. More money is coming in, so surely the fear goes away now?` },
            { text: `Sit down and ask what this fear is really about`, changes: [], note: `That's the rare move. Most people don't stop to think: fear sends them straight to work. Let's watch what usually happens next.` },
          ],
        },
        {
          prompt: `The layoffs don't come. Instead, Dana gets a raise. Desire wakes up. What happens?`,
          options: [
            { text: `A nicer flat and a newer car`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 400 }, { section: `expenses`, label: `Rent`, amount: 350 }, { section: `expenses`, label: `Car payment`, amount: 200 }, { section: `liabilities`, label: `Car loan`, amount: 9000 }], note: `Income up, spending up more, debt up. Rich dad: "Offer them more money and they continue the cycle by increasing their spending."` },
            { text: `Keep life the same and park the raise`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 400 }, { section: `assets`, label: `Savings`, amount: 400 }], note: `Better. But notice that "Money working for you" is still $0. Savings alone don't get her off the wheel.`, best: true },
          ],
        },
        {
          prompt: `Look at the top two numbers. Which one decides whether Dana can ever stop working?`,
          options: [
            { text: `Cash flow`, changes: [], note: `Cash flow is what's left after bills. It matters, but it all still comes from her job. If she stops working, it goes negative overnight.` },
            { text: `Money working for you`, changes: [], note: `Right. Every dollar here comes from Dana's own hours. Until that second box grows, fear and desire will keep running her month.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `Even the rich are afraid`,
      html:
        `<p>"Even rich people do this?" Mike asked. "Rich people included," said rich dad.</p>` +
        `<p>Many people get rich <em>because</em> of fear. They believe money will end the fear of being poor, so they pile it up, and the fear gets worse: now they're afraid of losing it. He knew millionaires more frightened than when they were poor, terrified of losing the big house and the cars and what their friends would think.</p>` +
        `<p>The joy money brings is often short-lived, he said. So people need more money for more joy, more comfort, more security, and keep working, hoping money will soothe a soul troubled by fear and desire. It can't.</p>` +
        `<p>"I don't just want to teach you to be rich," he told the boys. "If you get rich without first handling fear and desire, you'll only be a highly paid slave."</p>`,
    },
  ],
  apply: {
    scenario: `Fear, desire and Dana's month.`,
    items: [
      {
        kind: `mcq`,
        prompt: `On Dana's statement, the raise went on a nicer flat and car. What did rich dad call that?`,
        options: [
          { text: `A smart reward for hard work`, why: `It just made the wheel spin faster.` },
          { text: `Continuing the cycle by increasing spending` },
          { text: `Investing in herself`, why: `A bigger flat takes money out every month.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Fear pushing, or desire pulling?`,
        groups: [`Fear pushes`, `Desire pulls`],
        items: [
          { text: `Taking every overtime shift after layoff rumours`, group: 0 },
          { text: `Upgrading your phone the day the bonus lands`, group: 1 },
          { text: `Staying in a job you hate because it feels safe`, group: 0 },
          { text: `Buying a bigger house to impress friends`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's warning.`,
        template: `If you get rich without handling fear and desire, you'll only be a highly paid [[1]].`,
        blanks: [[`slave`]],
        distractors: [`boss`, `winner`],
      },
      {
        kind: `mcq`,
        prompt: `Why did some of rich dad's millionaire friends feel more afraid than when they were poor?`,
        options: [
          { text: `Taxes went up`, why: `It wasn't about taxes.` },
          { text: `They had nothing left to buy`, why: `It was fear, not boredom.` },
          { text: `Now they feared losing it all` },
        ],
        answer: 2,
        explanation: `The fear that drove them to get rich got worse. Money didn't fix the feeling.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `At the end of Dana's statement, how much money was working for her, in dollars? (a number)`,
        answers: [`0`, `$0`, `zero`],
        placeholder: `A number`,
      },
      {
        kind: `orderLines`,
        prompt: `Put the trap in order.`,
        lines: [`Fear of not having money`, `Go to work`, `Get paid`, `Desire for things money can buy`, `Spend it, and feel the fear again`],
      },
      {
        kind: `findBug`,
        prompt: `Jon's plan to feel secure. Which step is fear doing the thinking?`,
        lines: [`I feel anxious about money, and I'll admit that.`, `So I'll take the first job offer that pays more, today.`, `Then I'll ask whether a job is really the answer to this fear.`],
        bug: 1,
        fix: `So I'll stop and ask what would really fix this long term.`,
        explanation: `Grabbing the first paycheck is fear deciding. Rich dad wanted the boys to think first.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's line about joy.`,
        tiles: [`The`, `joy`, `money`, `brings`, `is`, `often`, `short-lived.`],
        distractors: [`forever.`],
      },
      {
        kind: `mcq`,
        prompt: `Dana could quit tomorrow and her cash flow would stay positive. True?`,
        options: [
          { text: `False: every dollar of her income comes from her job` },
          { text: `True: she has savings`, why: `Savings run out. They don't pay her every month.` },
          { text: `True: her car is worth something`, why: `The car costs her money every month.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each line to its meaning.`,
        pairs: [
          [`Fear pushes you out the door`, `Working to calm the worry`],
          [`Desire calls to you`, `Spending to feel good`],
          [`A highly paid slave`, `Rich, but still run by emotions`],
          [`Money working for you`, `Income that doesn't need your hours`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: take out your last month's bank statement. Circle one payment that fear made (you were worried) and one that desire made (you wanted to feel good). Write what each cost.`,
    starters: [`A payment fear made:...`, `A payment desire made:...`, `Together they cost...`],
  },
  deepen: {
    title: `"I'm not interested in money"`,
    summary: `A man rummaging in a rubbish bin walked past the picnic table. Rich dad gave him a dollar, and he hurried off delighted. "He's not much different from most of my employees," rich dad said. People who say "I'm not interested in money" still work eight hours a day for it. Avoiding money, he said, is just as unhealthy as being attached to it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 1: fear and desire, "offer them more money and they continue the cycle by increasing their spending", rich people included, millionaires more afraid than when poor, short-lived joy, "highly paid slave", the derelict and the dollar, "I'm not interested in money" as a denial of truth. Dana's month is our worked example. Retold in our own words.`,
};

export default lesson;

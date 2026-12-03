import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 3 — net worth is often "worth less": the padded loan form, the car and the golf club. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Worth Less Than You Think`,
  summary: `Robert once padded a loan application with his golf clubs, art, Armani suits and watches. He was turned down anyway, and the reason was so backwards it's funny. Here's why "net worth" so often means "worth less".`,
  minutes: 12,
  outcomes: [
    `Explain why net worth often overstates real wealth`,
    `Re-price "assets" at what they'd actually sell for`,
    `Tell personal effects from real assets`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The padded loan form`,
      owner: `A typical "net worth" form`,
      period: `today`,
      start: [
        { section: `assets`, label: `New car (just bought)`, amount: 40000 },
        { section: `assets`, label: `Golf clubs`, amount: 1000 },
        { section: `assets`, label: `Designer suits and watches`, amount: 8000 },
        { section: `assets`, label: `Electronics`, amount: 4000 },
        { section: `liabilities`, label: `Car loan`, amount: 36000 },
      ],
      moves: [
        {
          prompt: `Drive the car off the lot. What does Robert say happens to its value?`,
          options: [
            { text: `It loses nearly 25%`, changes: [{ section: `assets`, label: `New car (just bought)`, amount: -10000 }], note: `"A new car loses nearly 25 percent of the price you pay for it the moment you drive it off the lot." The loan didn't shrink with it.`, best: true },
            { text: `Nothing, it's still new`, changes: [{ section: `assets`, label: `New car (just bought)`, amount: -10000 }], note: `Robert says it loses nearly 25 percent the moment it leaves the lot.` },
          ],
        },
        {
          prompt: `Robert's $400 titanium golf driver. One swing later, what's it worth?`,
          options: [
            { text: `About $150`, changes: [{ section: `assets`, label: `Golf clubs`, amount: -600 }], note: `"My $400 new titanium driver was worth $150 the moment I teed off." Most personal effects sell for a fraction of what you paid.`, best: true },
            { text: `Still $400`, changes: [{ section: `assets`, label: `Golf clubs`, amount: -600 }], note: `Only on the form. Robert said $150, after one swing.` },
          ],
        },
        {
          prompt: `Need cash fast? Sell the suits, watches and electronics. What do they really fetch?`,
          options: [
            { text: `A fraction of what's on the form`, changes: [{ section: `assets`, label: `Designer suits and watches`, amount: -6000 }, { section: `assets`, label: `Electronics`, amount: -3000 }], note: `That's why Robert says net worth is often "worth less" than people think. And none of it ever sent an arrow into income.`, best: true },
            { text: `Full price`, changes: [{ section: `assets`, label: `Designer suits and watches`, amount: -6000 }, { section: `assets`, label: `Electronics`, amount: -3000 }], note: `Personal effects can usually be sold for only a fraction of the value people list.` },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `Turned down for the wrong reason`,
      html:
        `<p>Robert's loan application was rejected, but not because of the golf clubs. <strong>He had too much investment real estate.</strong> The loan committee didn't like that so much of his income came from rent. They wanted to know why he didn't have a normal job with a salary. They never questioned the suits or the art.</p>` +
        `<p>"Life is sometimes tough when you don't fit the standard profile."</p>` +
        `<p>Two more reasons net worth misleads: when you sell an asset at a gain, you're usually taxed on the gain. And people short of cash sell their "assets" for a fraction of the listed value. <strong>Net worth is often worth less than you think.</strong></p>`,
    },
  ],
  apply: {
    scenario: `Net worth vs real worth.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why was Robert's loan application turned down?`,
        options: [
          { text: `His golf clubs weren't worth enough`, why: `They never questioned the clubs.` },
          { text: `Too much income from investment real estate, and no normal salary` },
          { text: `His credit was bad`, why: `It was about not fitting the standard profile.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The new car.`,
        template: `A new car loses nearly [[1]] percent of its price the moment you drive it off the lot.`,
        blanks: [[`25`, `twenty-five`]],
        distractors: [`5`, `50`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert's $400 driver was worth how many dollars after one swing? (a number)`,
        answers: [`150`, `$150`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Real asset, or personal effect?`,
        groups: [`Real asset`, `Personal effect`],
        items: [
          { text: `Designer watch`, group: 1 },
          { text: `Shares paying dividends`, group: 0 },
          { text: `Golf clubs`, group: 1 },
          { text: `A property rented out at a profit`, group: 0 },
          { text: `The latest laptop`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is net worth often "worth less", according to Robert?`,
        options: [
          { text: `Banks always undervalue it`, why: `Banks often let people overvalue it.` },
          { text: `Inflation`, why: `He gave other reasons.` },
          { text: `Things sell for a fraction of their listed value, and gains get taxed` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Ana's net worth list. Which item tells you least about her real wealth?`,
        lines: [`Rental flat: $900 a month rent, $600 costs`, `Wardrobe: $12,000`, `Dividend shares: $40 a month`],
        bug: 1,
        fix: `Leave the wardrobe off: it pays nothing and resells for little.`,
        explanation: `Clothes are personal effects. They don't send an arrow into income.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line about net worth.`,
        tiles: [`Net`, `worth`, `is`, `often`, `worth`, `less`, `than`, `you`, `think.`],
        distractors: [`more`],
      },
      {
        kind: `mcq`,
        prompt: `What did the loan committee never question?`,
        options: [
          { text: `The suits, golf clubs and art` },
          { text: `His rental income`, why: `That's exactly what they questioned.` },
          { text: `His lack of a salary`, why: `They questioned that too.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `What happens when someone short of cash sells their "assets".`,
        lines: [`Income runs short`, `Sell personal effects`, `Get a fraction of the value`, `Pay tax on any gains`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each item to what really happens to it.`,
        pairs: [
          [`New car`, `Loses about a quarter on day one`],
          [`$400 driver`, `Worth $150 after one swing`],
          [`Designer suits`, `Resell for a fraction`],
          [`Asset sold at a gain`, `Tax on the gain`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list three expensive things you own. Write what you paid and what they'd honestly sell for today. Do any of them put money in your pocket?`,
    starters: [`1:... paid $..., would sell for $...`, `2:...`, `3:...`, `Do any pay me?...`],
  },
  deepen: {
    title: `When downsizing came`,
    summary: `When companies started cutting jobs, Robert says, millions of workers found that their biggest "asset", their home, was eating them alive. The car was eating them alive. The $1,000 golf clubs weren't worth $1,000 any more. With no job security, what they'd called assets couldn't help them survive.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3: the net-worth section of credit applications, Robert adding golf clubs, art, books, electronics, Armani suits, wristwatches, shoes; turned down for too much investment real estate and no normal salaried job; "life is sometimes tough when you do not fit the standard profile"; net worth "worth less" (taxed on gains, personal assets sold for a fraction); new car loses nearly 25%; $400 titanium driver worth $150; downsizing and homes eating people alive. The form values are our worked example. Retold in our own words.`,
};

export default lesson;

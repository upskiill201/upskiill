import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 10 (Unit Challenge) — play by the rules, smarter; all of Chapter 5. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: Play by the Rules`,
  summary: `A promotion into a higher tax band, a side business, a property that's gone up, and a scary letter from the tax office. Every Chapter 5 lesson shows up once. Play it smart and play it legal.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every Chapter 5 lesson in one month`,
    `Choose the rich dad order under pressure`,
    `Update your Freedom Days`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Your month at tax time`,
      owner: `You`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4200 },
        { section: `income`, label: `Small rental flat`, amount: 400, passive: true },
        { section: `expenses`, label: `Living costs`, amount: 3600 },
        { section: `assets`, label: `Small rental flat`, amount: 120000 },
        { section: `liabilities`, label: `Rental mortgage`, amount: 90000 },
      ],
      moves: [
        {
          prompt: `Your boss offers a promotion: +$800 a month before tax, but it pushes you into a higher band. Who gets the biggest share of the extra?`,
          options: [
            { text: `Take it and spend it all`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 480 }, { section: `expenses`, label: `Living costs`, amount: 480 }], note: `After tax, $480 of the $800 reached you, and it all went into expenses. The government and the shops got the raise.` },
            { text: `Take it, and send the after-tax extra into assets`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 480 }, { section: `assets`, label: `Saving for the next asset`, amount: 480 }], note: `"Who are you making rich?" Now at least part of the answer is you.`, best: true },
          ],
        },
        {
          prompt: `Your rental flat has gone up to $180,000. Selling means tax on the gain. Rich dad's way?`,
          options: [
            { text: `Sell, pay the tax, enjoy the cash`, changes: [], note: `Legal, but the tax comes out of your asset column, and the cash stops working.` },
            { text: `Trade up to a bigger property using the rules that delay tax on the gain`, changes: [{ section: `assets`, label: `Small rental flat`, amount: -120000 }, { section: `liabilities`, label: `Rental mortgage`, amount: -90000 }, { section: `income`, label: `Small rental flat`, amount: -400 }, { section: `assets`, label: `Bigger rental property`, amount: 300000 }, { section: `liabilities`, label: `Bigger rental mortgage`, amount: 210000 }, { section: `income`, label: `Bigger rental property`, amount: 900, passive: true }], note: `Robert's strategy: start small, keep trading up, and let the value grow while tax is delayed. In the US that's a 1031 exchange; ask what your country allows.`, best: true },
          ],
        },
        {
          prompt: `A letter from the tax office questions one of your deductions. It's a legitimate one. You feel sick.`,
          options: [
            { text: `Pay whatever they ask to make it go away`, changes: [{ section: `expenses`, label: `Paid out of fear`, amount: 300 }], note: `Robert was shocked how many people pay more simply because they're afraid of the government.` },
            { text: `Send it to your accountant with the receipts`, changes: [{ section: `expenses`, label: `Accountant's fee`, amount: 100 }], note: `"If you know you're right, you're not afraid of fighting back." Knowledge is power; paying a good accountant is cheaper than paying out of fear.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 5 in one line: the uninformed lose. Learn the rules, use the legal ones, and pay for good advice.`,
    },
  ],
  apply: {
    scenario: `Chapter 5 challenge.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `The business owner's order.`,
        lines: [`Earn`, `Spend`, `Pay taxes`],
      },
      {
        kind: `mcq`,
        prompt: `Who did rich dad say ends up paying for the Robin Hood idea?`,
        options: [
          { text: `The rich`, why: `They react.` },
          { text: `The middle class` },
          { text: `Nobody`, why: `Someone always pays.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each lesson to its idea.`,
        pairs: [
          [`Sailing ships`, `Corporations limit risk`],
          [`File folder`, `A legal body without a soul`],
          [`Control everything, own nothing`, `Protection from lawsuits`],
          [`Why not own the ladder?`, `Build your own company`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on power.`,
        template: `If money works for you, you keep the [[1]] and control it.`,
        blanks: [[`power`]],
        distractors: [`job`],
      },
      {
        kind: `sortGroups`,
        prompt: `Smart and legal, or pushed around?`,
        groups: [`Smart and legal`, `Pushed around`],
        items: [
          { text: `Trading up a property under the rules`, group: 0 },
          { text: `Paying a tax bill you don't owe, out of fear`, group: 1 },
          { text: `Paying a good accountant`, group: 0 },
          { text: `Never learning how business income is taxed`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `In what year did Robert form his first corporation? (a number)`,
        answers: [`1974`],
        placeholder: `Year`,
      },
      {
        kind: `mcq`,
        prompt: `Which is NOT one of the four pillars of financial IQ?`,
        options: [
          { text: `Accounting`, why: `It's one.` },
          { text: `The law`, why: `It's one.` },
          { text: `Luck` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 5 is wrong?`,
        lines: [`Taxes began as temporary war taxes.`, `Rich dad avoided the law to save tax.`, `Government is rewarded for spending, business for efficiency.`],
        bug: 1,
        fix: `Rich dad knew and used the law, legally.`,
        explanation: `He was law-abiding: "it was expensive to not know the law."`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's question.`,
        tiles: [`Who`, `are`, `you`, `making`, `rich?`],
      },
      {
        kind: `mcq`,
        prompt: `Who was the biggest bully, according to rich dad?`,
        options: [
          { text: `The tax man` },
          { text: `The boss`, why: `Not the boss.` },
          { text: `The landlord`, why: `He named the tax man.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Employee order, or business-owner order?`,
        groups: [`Employee`, `Business owner`],
        items: [
          { text: `Tax taken from the paycheck`, group: 0 },
          { text: `Genuine costs paid before tax`, group: 1 },
          { text: `Everything bought with after-tax money`, group: 0 },
          { text: `Tax on what's left`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Why did Robert become a better employee after starting his corporation?`,
        options: [
          { text: `He was scared of being fired`, why: `He had a purpose.` },
          { text: `Every extra commission meant more money for his asset column` },
          { text: `Xerox paid him more for owning a company`, why: `They didn't know.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: update your statement and Freedom Days. Then write the one thing you'll learn about tax where you live in the next month.`,
    starters: [`My Freedom Days today: ...`, `The tax rule I'll learn about:...`],
  },
  deepen: {
    title: `Next: money is an idea`,
    summary: `Chapter 6 opens with a TV show about Alexander Graham Bell, and the news story that came on straight after it. Together they made Robert ask why some people turn change into fortunes while others beg for their jobs.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 4 (whole chapter): Robin Hood, history of taxes, the two scoreboards, earn-spend-tax, corporations, protection from lawsuits, "who are you making rich?", knowledge is power, the tax man as bully, 1031, the four pillars. The month is our challenge scenario; rules vary by country. Retold in our own words.`,
};

export default lesson;

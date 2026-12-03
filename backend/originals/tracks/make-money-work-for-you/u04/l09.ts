import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 9 (Pressure) — the bonus and the car showroom. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `The Bonus`,
  summary: `A $15,000 bonus. Your car is old, your colleague just bought a new one, and the dealer is offering "0% for 12 months". Every lesson from this chapter is about to be tested at once.`,
  minutes: 13,
  outcomes: [
    `Handle a windfall using Chapter 4's rules`,
    `Hire dollar employees instead of spending them`,
    `Get the luxury the rich dad way`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The bonus`,
      owner: `Rafa, 36, engineer`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4800 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 2200 },
        { section: `assets`, label: `Cash from the bonus`, amount: 15000 },
      ],
      moves: [
        {
          prompt: `The dealer: "Put the bonus down on a $45,000 car, and it's only $600 a month." What does Rafa do?`,
          options: [
            { text: `Buy the car`, changes: [{ section: `assets`, label: `Cash from the bonus`, amount: -15000 }, { section: `assets`, label: `New car`, amount: 34000 }, { section: `liabilities`, label: `Car loan`, amount: 30000 }, { section: `expenses`, label: `Car payment`, amount: 600 }], note: `The car lost about a quarter of its value as he drove away, and the bonus became a liability with a $600 monthly arrow out.` },
            { text: `Keep his old car and put the bonus to work`, changes: [], note: `Mind your own business. The bonus is fifteen thousand potential employees. Hire them, don't spend them.`, best: true },
          ],
        },
        {
          prompt: `Which job does he give the $15,000?`,
          options: [
            { text: `Buy a small share in a laundrette run by a manager, paying $200 a month`, changes: [{ section: `assets`, label: `Cash from the bonus`, amount: -15000 }, { section: `assets`, label: `Laundrette share`, amount: 15000 }, { section: `income`, label: `Laundrette income`, amount: 200, passive: true }], note: `A business that doesn't need him: on Robert's list of real assets.`, best: true },
            { text: `Leave it in the current account`, changes: [], note: `It's safe there, but it isn't doing any work. In Robert's terms, these employees haven't been hired yet.` },
          ],
        },
        {
          prompt: `Three years later, the laundrette pays $200 a month, and Rafa still wants a better car. Rich dad's way?`,
          options: [
            { text: `A modest car whose $200 payment the laundrette covers`, changes: [{ section: `expenses`, label: `Car payment`, amount: 200 }, { section: `liabilities`, label: `Car loan`, amount: 9000 }], note: `Luxuries last. The asset pays for the car, and the $15,000 is still working.`, best: true },
            { text: `Sell the laundrette share for a deposit`, changes: [{ section: `assets`, label: `Laundrette share`, amount: -15000 }, { section: `income`, label: `Laundrette income`, amount: -200 }], note: `That's firing your dollar employees for a toy. "Once a dollar goes in, never let it come out."` },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `A bonus is not spending money. It's hiring money.`,
    },
  ],
  apply: {
    scenario: `The bonus, under pressure.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What happened to the new car's value as Rafa drove it away, by Robert's rule?`,
        options: [
          { text: `It went up`, why: `New cars lose value.` },
          { text: `It lost nearly 25%` },
          { text: `Nothing`, why: `Robert says nearly a quarter, immediately.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Hiring dollar employees, or spending them?`,
        groups: [`Hiring them`, `Spending them`],
        items: [
          { text: `Laundrette share`, group: 0 },
          { text: `Car deposit`, group: 1 },
          { text: `Dividend shares`, group: 0 },
          { text: `A designer wardrobe`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many dollars a month did the laundrette share pay Rafa? (a number)`,
        answers: [`200`, `$200`],
        placeholder: `A number`,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's asset-column rule.`,
        template: `Once a dollar goes in, never let it come [[1]].`,
        blanks: [[`out`]],
        distractors: [`back`],
      },
      {
        kind: `mcq`,
        prompt: `Why is the laundrette share a real asset by Robert's rule?`,
        options: [
          { text: `It's run by a manager, so it doesn't need Rafa's presence` },
          { text: `Laundrettes are always profitable`, why: `It's the not-needing-him part.` },
          { text: `It cost $15,000`, why: `Price isn't the test.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Rafa's colleague's bonus plan. Which step fires the dollar employees?`,
        lines: [`Put the bonus into an asset that pays monthly.`, `Sell that asset next year for a holiday.`, `Let the asset's income pay for treats.`],
        bug: 1,
        fix: `Keep the asset; let its income pay for the holiday.`,
        explanation: `Selling the asset turns working dollars back into spent dollars.`,
      },
      {
        kind: `orderLines`,
        prompt: `The rich dad way to a better car.`,
        lines: [`Keep the old car`, `Put the bonus into an asset`, `Let it pay for a few years`, `Its income covers the car payment`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the line.`,
        tiles: [`A`, `bonus`, `is`, `hiring`, `money.`],
        distractors: [`spending`],
      },
      {
        kind: `mcq`,
        prompt: `His colleague says: "Life's short, buy the car!" Best reply from this chapter?`,
        options: [
          { text: `"You're right."`, why: `That's the luxuries-first trap.` },
          { text: `"Cars are evil."`, why: `Robert has a Porsche. Order is the point.` },
          { text: `"I'll get it, after my assets can pay for it."` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each choice to the Chapter 4 lesson behind it.`,
        pairs: [
          [`Keeping the old car`, `Luxuries last`],
          [`Laundrette run by a manager`, `A business that doesn't need you`],
          [`Not selling the share`, `Never let a dollar come out`],
          [`New car's value drop`, `Net worth is worth less`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your bonus plan in advance. If you received a bonus equal to one month's pay, which asset would you hire it into, and which luxury would that asset one day pay for?`,
    starters: [`I'd hire my bonus into...`, `One day it could pay for...`],
  },
  deepen: {
    title: `Robert's Porsche`,
    summary: `Robert loves luxuries as much as anyone, he says. When he wanted a Porsche, the easy road was a bank loan. Instead he focused on the asset column, and in Chapter 5 you'll see how his own company ended up buying the car.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3 (applied): new car loses nearly 25%, businesses that don't require your presence, never let a dollar come out of the asset column, dollars as employees, luxuries last; deepen from Getting Started step 8 and Lesson 4 (the Porsche). Rafa's bonus is our pressure scenario. Retold in our own words.`,
};

export default lesson;

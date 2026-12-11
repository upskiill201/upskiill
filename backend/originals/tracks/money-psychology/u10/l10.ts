import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 10 (Unit Challenge, course finale) — the whole course in one month. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Final Challenge: Nora Would Be Proud`,
  summary: `One last month, with a bit of everything: a raise, a crash, a flashy temptation and a chance to buy time. Every idea in the course, in Maya's hands.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use ideas from all ten chapters in one month`,
    `Show that you can behave well with money under pressure`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `Maya's final month`,
      owner: `Maya, age 30`,
      period: `a month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4800 },
        { section: `expenses`, label: `Rent`, amount: 1500 },
        { section: `expenses`, label: `Living costs`, amount: 1830 },
        { section: `expenses`, label: `Saving`, amount: 1470 },
        { section: `assets`, label: `Emergency cash`, amount: 18000 },
        { section: `assets`, label: `Index fund`, amount: 24000 },
      ],
      moves: [
        {
          prompt: `She's promoted: +$600 a month after tax.`,
          options: [
            { text: `Spending stays put; save the whole raise`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 600 }, { section: `expenses`, label: `Saving`, amount: 600 }], note: `The goalpost stays still. The gap grows.`, best: true },
            { text: `Bigger flat to match the new title`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 600 }, { section: `expenses`, label: `Rent`, amount: 600 }], note: `Ego took the whole raise.` },
          ],
        },
        {
          prompt: `The market drops 20% the same week. Sam: "Told you, get out!"`,
          options: [
            { text: `Pay the ticket and keep investing`, changes: [{ section: `assets`, label: `Index fund`, amount: -4800 }], note: `Room for error means she never has to sell. Drops are the fee.`, best: true },
            { text: `Sell and wait`, changes: [{ section: `assets`, label: `Index fund`, amount: -24000 }, { section: `assets`, label: `Emergency cash`, amount: 19200 }], note: `She locked in the loss and skipped the ride.` },
          ],
        },
        {
          prompt: `Theo: "You've got a promotion! Get the convertible, you deserve it." $780 a month.`,
          options: [
            { text: `Buy it`, changes: [{ section: `expenses`, label: `Car payment`, amount: 780 }, { section: `expenses`, label: `Saving`, amount: -780 }], note: `The man in the car paradox: nobody admires the driver.` },
            { text: `Pass, and spend $150 a month on a dance class she's always wanted`, changes: [{ section: `expenses`, label: `Living costs`, amount: 150 }, { section: `expenses`, label: `Saving`, amount: -150 }], note: `Money spent on her own life, not on being seen.`, best: true },
          ],
        },
        {
          prompt: `Her clinic offers a four-day week at 85% pay.`,
          options: [
            { text: `Take it: she can afford it`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -810 }, { section: `expenses`, label: `Saving`, amount: -810 }], note: `Money's highest use: control over her time. Her saving is still above what it was a year ago.`, best: true },
            { text: `Turn it down to save more`, changes: [], note: `Fine too, if more saving is what she values. But "never enough" has a cost.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Final Challenge: the whole course.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Maya gets a $600 raise. Which chapter's idea does saving all of it use?`,
        options: [
          { text: `Stories We Believe`, why: `That's about checking stories.` },
          { text: `The Price of Admission`, why: `That's about drops.` },
          { text: `The Wealth You Can't See: savings are the gap, and the goalpost stays still` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Which idea does each choice use?`,
        groups: [`Behaviour with money`, `What money is for`],
        items: [
          { text: `Holding through the 20% drop`, group: 0 },
          { text: `Taking the four-day week`, group: 1 },
          { text: `Saving the whole raise`, group: 0 },
          { text: `A dance class instead of a convertible`, group: 1 },
        ],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each character to their biggest lesson.`,
        pairs: [
          [`Nora`, `Quiet wealth, held for decades`],
          [`Victor`, `Getting rich isn't staying rich`],
          [`Ray`, `Your experience isn't the whole world`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The course in one line.`,
        template: `Doing well with money has less to do with how [[1]] you are and more to do with how you [[2]].`,
        blanks: [[`smart`, `clever`], [`behave`]],
        distractors: [`rich`, `earn`],
      },
      {
        kind: `mcq`,
        prompt: `Why could Maya hold through the 20% drop without stress?`,
        options: [
          { text: `She had months of cash and no debt, so she'd never need to sell` },
          { text: `She predicted it`, why: `Nobody did.` },
          { text: `Her fund didn't fall`, why: `It fell 20%.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `What percent of her pay would the four-day week give Maya? (a number)`,
        answers: [`85`, `85%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's final review. Which line goes against the course?`,
        lines: [`I saved my raise.`, `I held through the drop.`, `I'll take the convertible next month, since nobody can see my savings anyway.`],
        bug: 2,
        fix: `Nobody can see my savings. That's the point.`,
        explanation: `Wealth is what you don't see.`,
      },
      {
        kind: `mcq`,
        prompt: `What does Theo's convertible offer teach?`,
        options: [
          { text: `Cars are always bad`, why: `Not the lesson.` },
          { text: `Nobody admires the driver; they imagine themselves in the car` },
          { text: `Promotions must be celebrated with big purchases`, why: `That's ego.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Saving the raise`, group: 0 },
          { text: `Bigger home to match the title`, group: 1 },
          { text: `Trading pay for time`, group: 0 },
          { text: `Borrowing to look successful`, group: 1 },
        ],
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's final month.`,
        lines: [`She's promoted`, `She saves the whole raise`, `The market drops 20%`, `She keeps investing`, `She takes the four-day week`],
      },
      {
        kind: `mcq`,
        prompt: `Is turning down the four-day week wrong?`,
        options: [
          { text: `Yes, always take time`, why: `It depends on what she values.` },
          { text: `Yes, saving is pointless`, why: `Saving matters.` },
          { text: `Not wrong, if saving more is what she values, but "never enough" has a cost` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's goal, now Maya's.`,
        tiles: [`Do`, `what`, `I`, `want,`, `every`, `day`],
        distractors: [`show`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did Maya's raise add each month, after tax, in dollars?`,
        answers: [`600`, `$600`],
        placeholder: `Dollars`,
      },
      {
        kind: `mcq`,
        prompt: `Which sums up the whole course?`,
        options: [
          { text: `Money success is mostly about behaviour: patience, room for error, enough, and using money to own your time` },
          { text: `Find the best stock and you'll be rich`, why: `Behaviour beats picking.` },
          { text: `Earn more and everything else follows`, why: `Earning helps; behaviour decides.` },
        ],
        answer: 0,
      },
    ],
  },
  reflect: {
    prompt: `Final money move: write the first page of your own money notebook: your five rules, your "enough" number and what you want your money to buy you most, in time.`,
    starters: [`My five rules:...`, `My enough number:...`, `The time I want to own:...`],
  },
  deepen: {
    title: `Start your own notebook`,
    summary: `Nora's notebook mattered because she wrote in it for 65 years: totals, mistakes, crashes and the things she learned. You don't need a green notebook. A note on your phone works. Write your rules, your numbers once a year and what each scare taught you. One day, someone may be glad you did.`,
  },
  notes: `Course finale (Unit Challenge for Chapter 10, whole course). Fund move: -20% of 24,000 = -4,800. Four-day week: 85% of 5,400 = 4,590, i.e. -810.`,
};

export default lesson;

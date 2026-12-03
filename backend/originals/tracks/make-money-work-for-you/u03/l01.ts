import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 1 — the young couple: two incomes, a dream home, a credit card and a bill-consolidation loan. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `The Dream Couple`,
  summary: `Newly married, well educated, two good incomes. They do everything right, and every step pulls them deeper into the race. Robert says he meets this couple all the time. Only their names change.`,
  minutes: 13,
  outcomes: [
    `Tell the young couple's story step by step`,
    `Explain why their raises made things worse`,
    `Spot the "smart" move that folds debt into the house`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Two can live as cheaply as one`,
      beats: [
        { speaker: `narrator`, text: `A happy, highly educated young couple move into a small rented flat. Two incomes, one rent: they're saving money. But the flat is cramped, so they save for their dream home, and focus on their careers. Their incomes rise.` },
        { speaker: `narrator`, text: `They buy the dream house. Now there's property tax. Then a new car, new furniture, new appliances to match the house. A baby arrives, so they work harder. Higher incomes mean higher taxes. A credit card comes in the post. They use it. They max it out.` },
        { speaker: `narrator`, text: `Then a loan company calls. Their greatest "asset", the house, has gone up in value. Their credit is good. Why not roll the high-interest card debt into a home loan? Lower payments, spread over 30 years, and the interest is tax-deductible. "It's the smart thing to do."` },
      ],
      choice: {
        prompt: `They take the loan. Their cards are clear. What happens next?`,
        options: [
          { text: `They stay debt-free from then on`, outcome: `Not quite. A neighbour invites them to a holiday sale. They promise they'll only window-shop, but they take a card, just in case.` },
          { text: `They go shopping "just to look", and take a card just in case`, outcome: `That's how Robert tells it. The cards fill up again, and now the old card debt is also tied to their house for 30 years.`, best: true },
          { text: `They start investing the money they saved`, outcome: `If only. With nothing in the asset column and new payments on everything, there's nothing left to invest.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `"Can you tell us how to make more money?"`,
      html:
        `<p>They come to Robert's talks and ask the same question: how to make more money.</p>` +
        `<p>But their trouble isn't how much they earn. It's <strong>how they choose to spend the money they have.</strong> It comes from not knowing the difference between an asset and a liability.</p>` +
        `<p>Every raise in the story went straight into something with an arrow pointing out: a bigger house, a car, furniture, card payments. The incomes went up; the expenses went up as well. That's the race.</p>`,
    },
  ],
  apply: {
    scenario: `The dream couple.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Put the couple's story in order.`,
        lines: [`Small rented flat`, `Careers and rising incomes`, `Dream house and new car`, `Cards maxed out`, `Card debt rolled into the house`, `"Just window-shopping"`],
      },
      {
        kind: `mcq`,
        prompt: `What was the couple's real problem?`,
        options: [
          { text: `Their incomes were too low`, why: `Their incomes kept rising.` },
          { text: `How they spent the money they had` },
          { text: `Bad luck with the economy`, why: `Every step was their own choice.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `In their story, asset or liability?`,
        groups: [`Asset`, `Liability`],
        items: [
          { text: `The dream house they live in`, group: 1 },
          { text: `The new car`, group: 1 },
          { text: `A rental flat they don't own`, group: 0 },
          { text: `The home-equity loan`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `What happened as their incomes rose.`,
        template: `As their incomes go up, their [[1]] go up as well.`,
        blanks: [[`expenses`]],
        distractors: [`assets`, `savings`],
      },
      {
        kind: `mcq`,
        prompt: `Why did the bill-consolidation loan feel smart?`,
        options: [
          { text: `It made the debt disappear`, why: `It moved the debt into the house.` },
          { text: `It came with free money`, why: `It was a loan.` },
          { text: `Lower payments spread over 30 years, and tax-deductible interest` },
        ],
        answer: 2,
        explanation: `It looked smart. But the debt didn't go away; it got longer, and the spending habit stayed.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `Over how many years did they spread the consolidated debt? (a number)`,
        answers: [`30`, `thirty`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `A couple's plan after a raise. Which step is the dream-couple trap?`,
        lines: [`Write down where the raise will go before it arrives.`, `Buy furniture to match the new house on store credit.`, `Put part of the raise into an asset that pays.`],
        bug: 1,
        fix: `Keep the old furniture until an asset can pay for new.`,
        explanation: `The raise turns into new payments before anything is working for them.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the couple's question to Robert.`,
        tiles: [`Can`, `you`, `tell`, `us`, `how`, `to`, `make`, `more`, `money?`],
        distractors: [`keep`],
      },
      {
        kind: `mcq`,
        prompt: `Which new tax arrived with the dream house?`,
        options: [
          { text: `Property tax` },
          { text: `Sales tax`, why: `The house brought a tax every year: property tax.` },
          { text: `No new tax`, why: `Owning a home comes with property tax.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each step to what it really did.`,
        pairs: [
          [`Bigger salaries`, `Higher taxes`],
          [`Dream house`, `Mortgage, tax, upkeep`],
          [`Consolidation loan`, `Card debt tied to the house`],
          [`"Just window-shopping"`, `The habit starts again`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: think of your last pay rise or extra income. List every new monthly payment that appeared within a year of it.`,
    starters: [`My last raise or extra income was...`, `New payments that showed up after it:...`],
  },
  deepen: {
    title: `Stop digging`,
    summary: `A friend of Robert's has a saying for people in debt: "If you find you have dug yourself into a hole... stop digging." More money rarely solves money problems, Robert says. Intelligence does. You'll see the rest of the couple's trap through the rest of this chapter.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2, "How the Quest for a Financial Dream Turns into a Financial Nightmare": the highly educated young couple, two can live as cheaply as one, dream home, property tax, new car/furniture/appliances, baby, bracket creep, maxed card, the loan company and the bill-consolidation loan (30 years, tax-deductible interest), the holiday sale "just in case", "can you tell us how to make more money?", "if you find you have dug yourself into a hole, stop digging". Retold in our own words.`,
};

export default lesson;

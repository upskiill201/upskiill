import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 6 — step 7: "How fast do I get my money back?" and getting something for free. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `How Fast Do I Get My Money Back?`,
  summary: `Robert says a sophisticated investor's first question isn't "How much will I make?" It's "How fast do I get my money back?" The second question is "What do I get for free?" Here's a condominium that answered both.`,
  minutes: 13,
  outcomes: [
    `Ask the sophisticated investor's first question`,
    `Calculate how fast an asset pays back its cost`,
    `Explain owning an asset "for free"`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The vacation condo`,
      owner: `Robert's investment company`,
      period: `one year`,
      start: [
        { section: `assets`, label: `Cash`, amount: 50000 },
      ],
      moves: [
        {
          prompt: `A small condominium a few blocks away is in foreclosure. The bank wants $60,000. Robert bids $50,000, with a cashier's check for the full amount attached. Would most investors do this?`,
          options: [
            { text: `No: most would say "Get a loan, don't tie up your cash"`, changes: [{ section: `assets`, label: `Cash`, amount: -50000 }, { section: `assets`, label: `Vacation condo`, amount: 50000 }], note: `"Not in this case," says Robert. The bank took $50,000 because the cashier's check showed he was serious.`, best: true },
            { text: `Yes, everyone pays cash`, changes: [{ section: `assets`, label: `Cash`, amount: -50000 }, { section: `assets`, label: `Vacation condo`, amount: 50000 }], note: `Most investors would ask, "Aren't you tying up a lot of cash?" The bank accepted $50,000 because the check proved he was serious.` },
          ],
        },
        {
          prompt: `He rents it to winter visitors for $2,500 a month for four months, and $1,000 a month the rest of the year. What's the year's rent, roughly?`,
          options: [
            { text: `About $18,000`, changes: [{ section: `income`, label: `Rent (winter and off-season)`, amount: 18000, passive: true }], note: `$10,000 in winter plus $8,000 the rest of the year. After costs, Robert says he had his money back in about three years.`, best: true },
            { text: `About $30,000`, changes: [{ section: `income`, label: `Rent (winter and off-season)`, amount: 18000, passive: true }], note: `Four months at $2,500 is $10,000, plus eight at $1,000 is $8,000: about $18,000.` },
          ],
        },
        {
          prompt: `Three years later, the $50,000 is back. What does Robert own now?`,
          options: [
            { text: `A condo that pays him every month, and cost him nothing net`, changes: [{ section: `assets`, label: `Cash`, amount: 50000 }], note: `"Now I own this asset, which pumps money out for me, month in and month out." His money is back, ready for the next asset.`, best: true },
            { text: `Nothing: he's just broken even`, changes: [{ section: `assets`, label: `Cash`, amount: 50000 }], note: `Broken even on the cash, and he still owns the condo and its rent. That's the "something for free".` },
          ],
        },
      ],
    },
    {
      kind: `reading`,
      title: `Something for free`,
      html:
        `<p>"The sophisticated investor's first question is: <strong>How fast do I get my money back?</strong>" Robert writes. They also want to know what they get for free, "a piece of the action".</p>` +
        `<p>He does it with shares too: when his broker spots a company about to make a move, he puts money in for a week or a month while it rises, then pulls his original amount out. What's left is an asset that was "technically free", and his starting money is ready for the next one.</p>` +
        `<p>He's honest that he loses sometimes. On ten investments he says he hits home runs on two or three, five or six do nothing, and he loses on two or three. <strong>"I only play with money I can afford to lose."</strong> Ray Kroc's real estate, he adds, was the same idea: sell the franchise, get the land for free.</p>`,
    },
  ],
  apply: {
    scenario: `Getting your money back.`,
    items: [
      {
        kind: `tapBuild`,
        prompt: `Build the sophisticated investor's first question.`,
        tiles: [`How`, `fast`, `do`, `I`, `get`, `my`, `money`, `back?`],
        distractors: [`much`],
      },
      {
        kind: `typeAnswer`,
        prompt: `An asset costs $12,000 and pays $4,000 a year after costs. How many years to get your money back? (a number)`,
        answers: [`3`, `three`],
        placeholder: `Years`,
      },
      {
        kind: `mcq`,
        prompt: `Why did the bank accept $50,000 instead of $60,000?`,
        options: [
          { text: `The cashier's check for the full amount showed he was serious` },
          { text: `The condo was damaged`, why: `It was a serious cash offer.` },
          { text: `Robert knew the bank manager`, why: `The check did it.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's rule on risk.`,
        template: `I only play with money I can afford to [[1]].`,
        blanks: [[`lose`]],
        distractors: [`borrow`, `spend`],
      },
      {
        kind: `mcq`,
        prompt: `On ten investments, what does Robert say usually happens?`,
        options: [
          { text: `All ten win`, why: `He's honest about losses.` },
          { text: `Two or three home runs, five or six do nothing, two or three lose` },
          { text: `Most lose`, why: `Two or three lose.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Thinking like a sophisticated investor, or not?`,
        groups: [`Not yet`, `Sophisticated`],
        items: [
          { text: `"How much could it make me one day?"`, group: 0 },
          { text: `"How fast do I get my money back?"`, group: 1 },
          { text: `"What do I own for free once I'm paid back?"`, group: 1 },
          { text: `Putting in money you can't afford to lose`, group: 0 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Ade's stock plan, Robert-style. Which step breaks it?`,
        lines: [`Buy into a company before an expected move.`, `Keep all the money in, whatever happens.`, `Once it rises, take my original amount out.`],
        bug: 1,
        fix: `Take my starting money back out once it has risen.`,
        explanation: `Pulling the original out is what leaves the rest "technically free".`,
      },
      {
        kind: `mcq`,
        prompt: `How does Ray Kroc fit this lesson?`,
        options: [
          { text: `He never wanted his money back`, why: `He wanted something free.` },
          { text: `He only sold hamburgers`, why: `He wanted the land.` },
          { text: `He sold franchises to get the real estate under them for free` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Owning something "for free".`,
        lines: [`Buy the asset`, `Let it pay you`, `Get your money back`, `Keep owning it`, `Use the money again`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each number to the condo.`,
        pairs: [
          [`$60,000`, `The bank's asking price`],
          [`$50,000`, `Robert's cash bid`],
          [`$2,500`, `Monthly winter rent`],
          [`About three years`, `Money back`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: take any asset you own or are considering. Write what it costs, what it pays a year after costs, and how many years until you get your money back.`,
    starters: [`The asset:...`, `Cost: $... Pays: $... a year`, `Years to get my money back:...`],
  },
  deepen: {
    title: `More than ROI`,
    summary: `"Wise investors must look at more than ROI," Robert says. They look at the assets they get for free once their money is back. Every one of his investments, he says, needs an upside (something for free, like a condo or a piece of land) and limited risk. "That is financial intelligence."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Getting Started step 7 (the book's own label is replaced by its question, "How fast do I get my money back?"): the sophisticated investor's first question, something for free / a piece of the action, ROI, the foreclosed condo ($60,000 asked, $50,000 bid with a cashier's check), winter rent $2,500 for four months and $1,000 off-season, money back in about three years, "pumps money out for me", moving money in and out of stocks, ten investments (two or three home runs, five or six nothing, two or three losses), "only play with money I can afford to lose", Ray Kroc's free real estate, upside and limited risk. Retold in our own words.`,
};

export default lesson;

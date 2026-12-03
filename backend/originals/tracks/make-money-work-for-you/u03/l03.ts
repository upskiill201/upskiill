import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 3 — is your house an asset? Teenage Robert vs his father, and the arguments. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Is Your House an Asset?`,
  summary: `One day Robert's father told him their home was his greatest investment. Sixteen-year-old Robert drew him a picture showing why it wasn't. It didn't go well. People still argue with Robert about it today.`,
  minutes: 13,
  outcomes: [
    `Draw the arrows for the house you live in`,
    `Give Robert's reasons a home isn't an asset`,
    `Say what Robert does before buying a bigger house`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two dads, one house`,
      before: {
        label: `Poor dad's balance sheet`,
        text: `Home: in the asset column. "Our home is our largest investment and our greatest asset."`,
      },
      after: {
        label: `Rich dad's balance sheet`,
        text: `Home: in the liability column. Follow the arrows: mortgage payment, property tax, insurance, maintenance, utilities, all flowing out every month. A bigger home means bigger expenses.`,
      },
      notes: [
        `"If your house is your largest investment, you're in trouble," said rich dad.`,
        `Robert isn't saying don't buy a house. He's saying know which column it's in.`,
      ],
    },
    {
      kind: `reading`,
      title: `Robert's argument`,
      html:
        `<p>He knows most people won't agree: a home is emotional, and when it comes to money, high emotions lower financial intelligence. Here's his case:</p>` +
        `<p><strong>You pay for a home you never really own.</strong> Many people move every few years, each time taking a new 30-year loan to pay off the old one.</p>` +
        `<p><strong>The tax deduction only covers the interest.</strong> Everything else is paid with after-tax money, even after the mortgage is gone.</p>` +
        `<p><strong>Costs keep rising.</strong> His wife's parents saw the property tax on their home climb to $1,000 a month after they'd retired, and felt forced to move.</p>` +
        `<p><strong>Houses don't always go up.</strong> He had friends owing a million dollars on homes worth far less.</p>` +
        `<p><strong>The biggest loss is the missed opportunity.</strong> Money tied up in the house keeps flowing out of the expense column instead of building the asset column.</p>` +
        `<p>His rule: <strong>"When I want a bigger house, I first buy assets that will generate the cash flow to pay for the house."</strong></p>`,
    },
  ],
  apply: {
    scenario: `The house debate.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Which arrows flow out of the house you live in?`,
        groups: [`Flows out monthly`, `Doesn't apply`],
        items: [
          { text: `Mortgage payment`, group: 0 },
          { text: `Property tax`, group: 0 },
          { text: `Rent from a tenant`, group: 1 },
          { text: `Insurance and maintenance`, group: 0 },
          { text: `Utilities`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `By rich dad's rule, where does the house you live in usually go?`,
        options: [
          { text: `Assets: it's worth a lot`, why: `Value isn't the test. The arrows are.` },
          { text: `Liabilities: it takes money out every month` },
          { text: `Neither`, why: `It moves money every month, out.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's warning.`,
        template: `If your house is your largest [[1]], you're in trouble.`,
        blanks: [[`investment`]],
        distractors: [`expense`, `loan`],
      },
      {
        kind: `mcq`,
        prompt: `What happened to the property tax on Robert's wife's parents' home?`,
        options: [
          { text: `It went away when they retired`, why: `It rose after they retired.` },
          { text: `It stayed the same`, why: `It climbed.` },
          { text: `It rose to $1,000 a month and they felt forced to move` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's rule for a bigger house.`,
        tiles: [`First`, `buy`, `assets`, `that`, `pay`, `for`, `the`, `house.`],
        distractors: [`loans`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How old was Robert when he argued with his father about the house? (a number)`,
        answers: [`16`, `sixteen`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `A family's plan. Which line treats the home the way poor dad did?`,
        lines: [`We'll buy a home we can afford comfortably.`, `The house is our retirement plan, so we'll stretch for the biggest one we can get.`, `Before upgrading, we'll buy an asset that pays for the difference.`],
        bug: 1,
        fix: `Our retirement plan is assets that pay us.`,
        explanation: `Stretching for the biggest house puts the most money in the expense column, for decades.`,
      },
      {
        kind: `mcq`,
        prompt: `Is Robert telling you not to buy a house?`,
        options: [
          { text: `No: he says understand the difference between an asset and a liability` },
          { text: `Yes: never own a home`, why: `He says owning is better than nothing.` },
          { text: `Yes: only rent forever`, why: `Not his advice.` },
        ],
        answer: 0,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's order for a bigger house.`,
        lines: [`Build assets`, `Let their cash flow grow`, `Use that cash flow for the bigger house`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each argument to its point.`,
        pairs: [
          [`A new 30-year loan every move`, `You never really own it`],
          [`Only interest is deductible`, `The rest is after-tax money`],
          [`Million-dollar loans on cheaper homes`, `Houses don't always go up`],
          [`Money tied up in the house`, `Missed opportunities`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: add up every monthly cost of where you live (rent or mortgage, tax, insurance, upkeep, utilities). Write the total and which column it belongs in.`,
    starters: [`My home costs me $... a month in total`, `By rich dad's rule, it belongs in...`],
  },
  deepen: {
    title: `Emotions and houses`,
    summary: `Robert says he doesn't expect most people to agree with him, because a home is an emotional thing, and money has a way of making every decision emotional. Owning your home is better than nothing, he says. But if he and his wife bought a bigger, flashier house, they'd know it wasn't an asset. It would be a liability, because it takes money out of their pocket.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: Robert at 16 arguing with his father, the rich dad/poor dad balance sheets with the home, the expense arrows (mortgage, property tax, insurance, maintenance, utilities), the bullet arguments (new 30-year loans, interest deduction vs after-tax dollars, his wife's parents' $1,000-a-month property tax, houses not always going up, missed opportunities), "when I want a bigger house, I first buy assets", "owning your own home is better than nothing", "if your house is your largest investment, you're in trouble". Retold in our own words.`,
};

export default lesson;

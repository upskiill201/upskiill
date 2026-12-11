import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 1 — rich is what you spend and show; wealth is what you don't spend and can't see. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Rich vs Wealthy`,
  summary: `Sam's colleague drives a $90,000 car. Nora drove a 14-year-old one. Who's wealthier? You genuinely can't tell from the car.`,
  minutes: 12,
  outcomes: [
    `Tell "rich" from "wealthy"`,
    `Explain why wealth is invisible`,
    `Stop judging money by what people show`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two words that aren't the same`,
      before: {
        label: `Rich`,
        text: `A high current income, and the things it buys: the car, the clothes, the holidays you can see. Sam's colleague Jordan earns $180,000 and drives a $90,000 car on a loan.`,
      },
      after: {
        label: `Wealthy`,
        text: `Money you haven't spent: savings and investments that give you options later. You can't see it. Nora's car was old, but her accounts held $2.4 million.`,
      },
      notes: [
        `All the car tells you about Jordan is that he has $90,000 less (or $90,000 more debt) than before he bought it.`,
        `Wealth is the nice cars not bought, the watches not worn, the upgrade not taken. It's hidden by nature.`,
      ],
    },
    {
      kind: `reading`,
      title: `What the car can't tell you`,
      html:
        `<p>When you see someone in a $90,000 car, the only thing you know for sure about their money is that they have $90,000 less than they did, or $90,000 more debt. You know nothing about their wealth.</p>` +
        `<p>We judge money by what we can see, because that's the information in front of us. But wealth is what you <em>don't</em> see: money that stays in the account, turned into options and freedom later.</p>` +
        `<p>Nora's neighbours thought she was poor. In a way that was the proof: <strong>wealth is the money you didn't spend.</strong></p>`,
    },
  ],
  apply: {
    scenario: `Rich and wealthy, side by side.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Rich (visible) or wealthy (invisible)?`,
        groups: [`Rich`, `Wealthy`],
        items: [
          { text: `A $90,000 car`, group: 0 },
          { text: `$200,000 in an index fund`, group: 1 },
          { text: `Designer clothes`, group: 0 },
          { text: `Six months of costs in savings`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does Jordan's $90,000 car tell you for sure about his money?`,
        options: [
          { text: `He's wealthy`, why: `It tells you nothing about his wealth.` },
          { text: `He has $90,000 less, or $90,000 more debt` },
          { text: `He's a good investor`, why: `No information about that.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The definition.`,
        template: `Wealth is the money you didn't [[1]].`,
        blanks: [[`spend`]],
        distractors: [`earn`, `borrow`],
      },
      {
        kind: `mcq`,
        prompt: `Why did Nora's neighbours think she was poor?`,
        options: [
          { text: `She told them she was`, why: `She didn't talk about it.` },
          { text: `They saw her bank statements`, why: `They didn't.` },
          { text: `They judged by what they could see: the old car and plain life` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much does Jordan earn a year, in dollars?`,
        answers: [`180000`, `180,000`, `$180,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's thoughts about Jordan. Which line confuses rich and wealthy?`,
        lines: [`Jordan earns a lot.`, `Jordan has a really nice car.`, `So Jordan must have loads saved.`],
        bug: 2,
        fix: `I have no idea what Jordan has saved.`,
        explanation: `High income and nice things say nothing about savings.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the word to its meaning.`,
        pairs: [
          [`Rich`, `High income you can see`],
          [`Wealthy`, `Money not spent, that you can't see`],
          [`The car`, `Proof of spending, not of wealth`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which person is most likely wealthy?`,
        options: [
          { text: `The one with savings nobody knows about` },
          { text: `The one with the biggest house`, why: `It could be all debt.` },
          { text: `The one with the newest phone`, why: `That's spending, not wealth.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's line.`,
        tiles: [`Wealth`, `is`, `what`, `you`, `don't`, `see`],
        distractors: [`buy`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `An old car and a big account`, group: 0 },
          { text: `A big house and a bigger loan`, group: 1 },
          { text: `Looking poorer than you are`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write two numbers: what you'd guess you're worth from your possessions, and what you actually have saved and invested minus debts. Which is your wealth?`,
    starters: [`What I look like I have:...`, `What I actually have:...`],
  },
  deepen: {
    title: `Rich on paper, broke in reality`,
    summary: `There are famous cases of entertainers who earned hundreds of millions and still ended up nearly broke, because they spent it as fast as it came in. They were rich: huge income, visible luxury. They weren't wealthy. Income can disappear in a year. Wealth is what's still there when it does.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 9 (rich = current income; wealth = income not spent, hidden; the car only tells you what was spent; a wealthy celebrity nearly broke). Jordan is a Teyro character.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 10 · Lesson 7 — boring on purpose: simple, cheap, steady wins. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Boring on Purpose`,
  summary: `Sam asks Maya what her investing secret is. "There isn't one. I put money in a broad fund every month and leave it." He's disappointed. That's the point.`,
  minutes: 11,
  outcomes: [
    `Explain why a boring plan is a strength`,
    `Resist the urge to make investing exciting`,
    `Keep your setup simple and cheap`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The secret is there isn't one`,
      html:
        `<p>Sam has tried coins, hot shares, a trading app and a group chat with "signals". Maya has done one thing for two years: the same amount, into the same broad, low-cost fund, every month.</p>` +
        `<p>Maya is ahead. Not because she's smarter, but because boring has three big advantages:</p>` +
        `<p><strong>It's cheap.</strong> Broad funds cost very little; trading and fancy products eat returns in fees.<br/><strong>It's easy to keep.</strong> Nothing to watch, nothing to decide, nothing to panic about.<br/><strong>It gets the market's return.</strong> Which, over decades, beats most people trying to beat it.</p>` +
        `<p>Nora's version: "If my money's exciting, something's wrong. Excitement belongs in the rest of my life."</p>`,
    },
    {
      kind: `check`,
      question: `Why is Maya ahead of Sam?`,
      options: [`She's a better stock picker`, `Her boring plan is cheap, easy to keep and gets the market's return`, `She got lucky with one share`],
      answer: 1,
      explanation: `Boring is a strength, not a weakness.`,
    },
  ],
  apply: {
    scenario: `Boring on purpose.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What's Maya's investing "secret"?`,
        options: [
          { text: `A private signals group`, why: `That's Sam.` },
          { text: `A clever stock-picking system`, why: `She doesn't pick.` },
          { text: `The same amount into a broad fund every month, left alone` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Boring (good) or exciting (risky)?`,
        groups: [`Boring`, `Exciting`],
        items: [
          { text: `Same fund, every month`, group: 0 },
          { text: `Trading on group-chat signals`, group: 1 },
          { text: `Low-cost broad fund`, group: 0 },
          { text: `A new hot coin every week`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's line.`,
        template: `If my money's [[1]], something's wrong.`,
        blanks: [[`exciting`]],
        distractors: [`boring`, `growing`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each advantage of boring to why it helps.`,
        pairs: [
          [`Cheap`, `Fees don't eat returns`],
          [`Easy to keep`, `Nothing to panic about`],
          [`Market's return`, `Beats most people trying to beat it`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Where does Nora say excitement belongs?`,
        options: [
          { text: `In the rest of her life, not her money` },
          { text: `In her investments`, why: `The opposite.` },
          { text: `Nowhere`, why: `She enjoyed life.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `For how many years has Maya done the same boring thing? (a number)`,
        answers: [`2`, `two`],
        placeholder: `Years`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's new plan. Which line brings the excitement back?`,
        lines: [`One broad, low-cost fund.`, `Same amount every month.`, `Plus a "fun" account where I trade every day.`],
        bug: 2,
        fix: `If I want fun money, I'll keep it small and separate, and never add more after losses.`,
        explanation: `Daily trading is the excitement that eats returns.`,
      },
      {
        kind: `mcq`,
        prompt: `Why was Sam disappointed by Maya's answer?`,
        options: [
          { text: `He wanted a secret; there isn't one, and that's the point` },
          { text: `She refused to tell him`, why: `She told him.` },
          { text: `Her returns were bad`, why: `She was ahead.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's motto.`,
        tiles: [`Boring`, `on`, `purpose`],
        distractors: [`exciting`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Maya's boring month.`,
        lines: [`Payday`, `The usual amount goes to the fund automatically`, `She doesn't check`, `She gets on with her life`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list every money product and app you use. Circle anything that's exciting. Ask whether it's helping.`,
    starters: [`Exciting parts:...`, `Helping? ...`],
  },
  deepen: {
    title: `Fees, quietly`,
    summary: `A difference of 1% a year in fees sounds tiny. Over 30 years of compounding, it can take a fifth or more off the final amount. Boring, low-cost funds win partly because they leave more of the return with you, every single year.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 19–20 (simple index-fund approach; the author's own boring setup). Fee figure is a general illustration.`,
};

export default lesson;

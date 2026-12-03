import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 3 — Rule #1: know the difference between an asset and a liability, and buy assets. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `The Only Rule`,
  summary: `The boys were nearly teenagers, waiting for the secret to getting rich. Rich dad told them, and they thought he was joking. It's one sentence long, and most adults get it wrong.`,
  minutes: 12,
  outcomes: [
    `State Rule #1 in rich dad's words`,
    `Tell an asset from a liability by where the money goes`,
    `Explain why the same thing can be either`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `What makes something an asset is what the dictionary says.`, isFact: false, explain: `Rich dad: "What defines an asset are not words, but numbers." Look the words up and you'll only get more confused.` },
        { text: `An asset puts money in your pocket.`, isFact: true, explain: `Rich dad's definition, exactly. Nice, simple and usable.` },
        { text: `A new car is an asset because it's worth money.`, isFact: false, explain: `If it takes money out of your pocket every month, it's a liability, whatever the bank lets you write on a form.` },
        { text: `Most people struggle with money because they can't tell an asset from a liability.`, isFact: true, explain: `"Most people struggle financially because they do not know the difference."` },
      ],
    },
    {
      kind: `reading`,
      title: `Rule #1`,
      html:
        `<p><strong>"You must know the difference between an asset and a liability, and buy assets."</strong></p>` +
        `<p>"If you want to be rich, this is all you need to know," said rich dad. "It is rule number one. It is the only rule."</p>` +
        `<p>"If it's that simple, how come everyone isn't rich?" Robert asked. "Because people don't know the difference."</p>` +
        `<p>Here's the whole thing:</p>` +
        `<p><strong>An asset puts money in your pocket.<br>A liability takes money out of your pocket.</strong></p>` +
        `<p>"Rich people acquire assets. The poor and middle class acquire liabilities that they think are assets."</p>`,
    },
  ],
  apply: {
    scenario: `Asset or liability? Follow the money.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Asset or liability, by rich dad's rule?`,
        groups: [`Asset`, `Liability`],
        items: [
          { text: `A flat you rent out for more than it costs you`, group: 0 },
          { text: `A car loan`, group: 1 },
          { text: `Shares that pay you dividends`, group: 0 },
          { text: `A credit card balance`, group: 1 },
          { text: `A song that earns you royalties`, group: 0 },
          { text: `A boat you never use`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's definitions.`,
        template: `An asset puts money [[1]] my pocket. A liability takes money [[2]] of my pocket.`,
        blanks: [[`in`, `into`], [`out`]],
        distractors: [`near`, `away`],
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert ask "If it's that simple, how come everyone isn't rich?"`,
        options: [
          { text: `The rule sounded too simple to be the secret` },
          { text: `He thought rich dad was lying`, why: `He thought he might be joking.` },
          { text: `He'd already heard it at school`, why: `School never taught it.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Rich dad said the asset rule is rule number one, and also the only ______. (one word)`,
        answers: [`rule`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `You buy a flat to rent out. Rent is $900; mortgage, tax and repairs are $1,100. Asset or liability?`,
        options: [
          { text: `Asset: property always is`, why: `Follow the money. It takes $200 out every month.` },
          { text: `Liability, by rich dad's rule` },
          { text: `Neither`, why: `It's moving money out of your pocket.` },
        ],
        answer: 1,
        explanation: `Same flat, different numbers, different answer. That's why rich dad said numbers, not words, decide.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's line.`,
        tiles: [`Rich`, `people`, `acquire`, `assets.`],
        distractors: [`liabilities.`, `money.`],
      },
      {
        kind: `findBug`,
        prompt: `Sam lists his assets on a loan form. Which one isn't an asset by rich dad's rule?`,
        lines: [`Shares paying $40 a month in dividends`, `My new car, worth $25,000`, `A garage I rent out for $150 a month`],
        bug: 1,
        fix: `List the car under liabilities: it costs me every month.`,
        explanation: `The bank may let him count it. Rich dad wouldn't: it takes money out of his pocket.`,
      },
      {
        kind: `mcq`,
        prompt: `What do the poor and middle class buy, according to rich dad?`,
        options: [
          { text: `Nothing`, why: `They buy plenty.` },
          { text: `Assets they think are liabilities`, why: `It's the other way round.` },
          { text: `Liabilities they think are assets` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `How to decide, rich dad's way.`,
        lines: [`Look at the thing`, `Ask where the money goes each month`, `In your pocket: asset`, `Out of your pocket: liability`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each item to the reason.`,
        pairs: [
          [`Rental flat with good tenants`, `Rent beats its costs`],
          [`Holiday home you never rent`, `Costs with no income`],
          [`Dividend shares`, `Pays you to own it`],
          [`Car on finance`, `Payment out every month`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list five things you own or owe. Next to each, write "in" or "out": does it put money in your pocket, or take it out each month?`,
    starters: [`1:... (in/out)`, `2:...`, `3:...`, `4:...`, `5:...`],
  },
  deepen: {
    title: `"Look it up and be confused"`,
    summary: `Robert's advice if you really want to be confused: look up "asset" and "liability" in a dictionary. The definitions may sound fine to a trained accountant, he says, but they make no sense to most people, and adults are too proud to admit it. "If you can't read the numbers, you can't tell an asset from a hole in the ground."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 2: Rule #1 ("you must know the difference between an asset and a liability, and buy assets"), "this is all you need to know… the only rule", "if it's that simple, how come everyone is not rich?", "rich people acquire assets; the poor and middle class acquire liabilities they think are assets", asset puts money in my pocket / liability takes it out, numbers not words define an asset, the dictionary, "a hole in the ground". Retold in our own words.`,
};

export default lesson;

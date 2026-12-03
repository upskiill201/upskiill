import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 1 — Bell and Western Union, and the laid-off manager on the news the same night. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `The $100,000 Phone`,
  summary: `One evening Robert watched a programme about Alexander Graham Bell trying to sell his telephone patent. Straight after it, the news showed a man begging security guards to let him keep his job. Two stories, one lesson about change.`,
  minutes: 12,
  outcomes: [
    `Tell the Bell and Western Union story`,
    `Explain what the two stories had in common`,
    `See change as opportunity rather than threat`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Western Union says no`,
      beats: [
        { speaker: `narrator`, text: `Alexander Graham Bell has just patented the telephone, and demand is so strong his tiny company can't keep up. He goes to the giant of the day, Western Union, and offers them the patent and his company.` },
        { speaker: `narrator`, text: `His price: $100,000 for the whole package.` },
      ],
      choice: {
        prompt: `You're the president of Western Union. What do you do?`,
        options: [
          { text: `Buy it: the telephone could be huge`, outcome: `That's what hindsight says. The real president scoffed and turned Bell down, calling the price ridiculous. A multi-billion-dollar industry followed, and AT&T was born.`, best: true },
          { text: `Turn it down: $100,000 is ridiculous`, outcome: `That's exactly what the real president did. "The rest is history." A multi-billion-dollar industry emerged, and AT&T was born, without Western Union.` },
          { text: `Offer $50,000`, outcome: `There was no counter-offer. The president scoffed and said no, and missed one of the biggest opportunities in history.` },
        ],
      },
    },
    {
      kind: `story`,
      title: `The news, straight after`,
      beats: [
        { speaker: `narrator`, text: `The evening news came on. Another round of job cuts at a local company. A manager of about 45 had brought his wife and two babies to the plant. He was begging the guards to let him in to ask the owners to reconsider. He'd just bought a house, and he was afraid of losing it.` },
        { speaker: `narrator`, text: `Robert couldn't stop thinking about the two stories side by side. One man was making the future. The other was being run over by it.` },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Change makes some people rich and leaves others begging for their jobs. Financial intelligence decides which side you're on.`,
    },
  ],
  apply: {
    scenario: `Bell, Western Union and change.`,
    items: [
      {
        kind: `mcq`,
        prompt: `How much did Bell ask for his patent and company?`,
        options: [
          { text: `$1 million`, why: `Far less.` },
          { text: `$100,000` },
          { text: `$10,000`, why: `More than that.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `What came of Bell's invention.`,
        template: `A multi-billion-dollar industry emerged, and [[1]] was born.`,
        blanks: [[`AT&T`, `ATT`, `AT and T`]],
        distractors: [`Xerox`, `Western Union`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their side of change.`,
        pairs: [
          [`Alexander Graham Bell`, `Created the change`],
          [`Western Union's president`, `Missed the change`],
          [`The laid-off manager`, `Run over by the change`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Which giant company turned down the telephone? (two words)`,
        answers: [`western union`],
        placeholder: `Company`,
      },
      {
        kind: `mcq`,
        prompt: `Why was the laid-off manager so desperate?`,
        options: [
          { text: `He'd just bought a house and feared losing it` },
          { text: `He wanted a promotion`, why: `He wanted his job back.` },
          { text: `He'd invented something`, why: `That's Bell.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Seeing change as opportunity, or as threat?`,
        groups: [`Opportunity`, `Threat only`],
        items: [
          { text: `"New tech: what will people need now?"`, group: 0 },
          { text: `"It'll pass. We'll keep doing it the old way."`, group: 1 },
          { text: `"Prices crashed: are there bargains?"`, group: 0 },
          { text: `"My job's at risk, there's nothing I can do."`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `A company boss reacts to a new invention. Which line is the Western Union mistake?`,
        lines: [`Let's study what customers would pay for it.`, `It's overpriced and silly; we'll stick with what we know.`, `Could this replace our main product one day?`],
        bug: 1,
        fix: `It's new; let's work out what it could become.`,
        explanation: `Dismissing the new because it doesn't fit the old way is how Western Union missed the telephone.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's thought.`,
        tiles: [`I'd`, `rather`, `welcome`, `change`, `than`, `dread`, `it.`],
        distractors: [`avoid`],
      },
      {
        kind: `mcq`,
        prompt: `What did the president of Western Union say about Bell's price?`,
        options: [
          { text: `That it was a bargain`, why: `He scoffed.` },
          { text: `That he'd think about it`, why: `He turned it down.` },
          { text: `That it was ridiculous` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's evening, in order.`,
        lines: [`A programme on Bell`, `Western Union says no`, `The evening news`, `A manager begs for his job`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: name one big change happening in your industry or city right now. Write who is losing from it, and who could win.`,
    starters: [`A big change happening now:...`, `Who's losing:...`, `Who could win:...`],
  },
  deepen: {
    title: `The death of the old`,
    summary: `Robert believed he lived in the most exciting time in history: "the death of the old and the birth of the new". There would be more people like Bell and more companies like Microsoft every year, and also more layoffs and bankruptcies. Why develop your financial IQ? "Because if you do, you will prosper greatly. And if you don't, this period of time will be a frightening one."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: the TV programme on Alexander Graham Bell, Western Union turning down the $100,000 patent and company as ridiculous, AT&T born, the evening news on downsizing and the 45-year-old manager with his wife and two babies who had just bought a house, more Bells and Microsofts and more layoffs, "death of the old and birth of the new", why develop financial IQ. Retold in our own words.`,
};

export default lesson;

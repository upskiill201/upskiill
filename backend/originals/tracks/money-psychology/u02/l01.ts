import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 1 — Victor's rise and fall: risking what he had and needed for what he didn't. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Victor's Mansion`,
  summary: `At 44, Victor had $30 million and a job he loved. He borrowed to build a lakefront mansion anyway. Then 2008 arrived.`,
  minutes: 12,
  outcomes: [
    `Tell the story of how Victor lost everything`,
    `Explain what "risking what you need for what you don't" means`,
    `Spot the moment when more stops being worth it`,
  ],
  learn: [
    {
      kind: `story`,
      title: `"I had enough. I just didn't know it."`,
      beats: [
        { speaker: `narrator`, text: `Victor pours Maya a coffee in the back of the bike shop. "By 44 I was worth about $30 million. I could have stopped working that day and lived well for the rest of my life."` },
        { speaker: `narrator`, text: `"But my friends in Chicago had bigger houses. One had a plane. So I bought a lot on the lake and built: twelve bedrooms, two pools, a garage for nine cars. The upkeep alone was $80,000 a month."` },
        { speaker: `narrator`, text: `"To pay for it, I borrowed against everything: the house, my fund shares, the holiday place in Florida. It felt safe. Prices only went up."` },
        { speaker: `narrator`, text: `"Then 2008. My fund dropped by half. The banks wanted their money. I couldn't sell anything fast enough. By 2009 I stood in front of a judge and said, 'I have no income.'"` },
        { speaker: `narrator`, text: `He shrugs. "The mansion sold at auction for a quarter of what it cost. Nora sent me a card. It said: 'You had enough, Victor. You just didn't know it.'"` },
      ],
      choice: {
        prompt: `What was Victor's real mistake?`,
        options: [
          { text: `Not seeing the 2008 crash coming`, outcome: `Almost nobody saw it coming. If he hadn't borrowed so much, the crash would have hurt but not ruined him.` },
          { text: `Risking money he had and needed for money he didn't need`, outcome: `That's it. He already had enough. He bet it all for more house, more status, more of what he didn't need.`, best: true },
          { text: `Working in finance at all`, outcome: `His job wasn't the problem. Plenty of people in finance kept their money.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `There's no reason to risk what you have`,
      html:
        `<p>Victor's story is not about a dumb man. He was brilliant, hard-working and successful. It's about something smart people do all the time: <strong>risking what they have and need to get what they don't have and don't need.</strong></p>` +
        `<p>If you already have enough, there's no upside big enough to justify risking it. Losing the house you live in to get a bigger one is a terrible trade, however good the odds look.</p>` +
        `<p>The hardest money skill isn't earning more. It's knowing when you have enough.</p>`,
    },
  ],
  apply: {
    scenario: `Victor's story, from the inside.`,
    items: [
      {
        kind: `mcq`,
        prompt: `How much was Victor worth at 44?`,
        options: [
          { text: `About $3 million`, why: `Ten times that.` },
          { text: `About $300,000`, why: `Much more.` },
          { text: `About $30 million` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order Victor's fall.`,
        lines: [`Worth $30 million at 44`, `Borrows to build a lakefront mansion`, `2008: his fund drops by half`, `The banks want their money`, `Bankrupt in 2009`],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's card.`,
        template: `You had [[1]], Victor. You just didn't [[2]] it.`,
        blanks: [[`enough`], [`know`]],
        distractors: [`money`, `want`],
      },
      {
        kind: `sortGroups`,
        prompt: `Had and needed, or didn't have and didn't need?`,
        groups: [`Had and needed`, `Didn't have, didn't need`],
        items: [
          { text: `$30 million and a job he loved`, group: 0 },
          { text: `A garage for nine cars`, group: 1 },
          { text: `A paid-off home`, group: 0 },
          { text: `A bigger house than his friends`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why didn't the crash alone ruin Victor?`,
        options: [
          { text: `It did: crashes always ruin people`, why: `Many people lost money in 2008 and recovered.` },
          { text: `The borrowing turned a painful drop into ruin` },
          { text: `He had no investments`, why: `He had plenty, all borrowed against.` },
        ],
        answer: 1,
        explanation: `Without the debt, losing half would have left him with $15 million.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did the mansion's upkeep cost per month, in dollars?`,
        answers: [`80000`, `80,000`, `$80,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Victor's thinking in 2006. Which line is the fatal one?`,
        lines: [`I've built a great career.`, `I could stop working and live well.`, `Borrowing against everything is safe because prices only go up.`],
        bug: 2,
        fix: `Nothing I have is worth risking for a bigger house.`,
        explanation: `"Prices only go up" turned borrowing into a bet with everything he owned.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the hardest money skill.`,
        tiles: [`Knowing`, `when`, `you`, `have`, `enough`],
        distractors: [`more`, `earning`],
      },
      {
        kind: `mcq`,
        prompt: `What pushed Victor to build the mansion?`,
        options: [
          { text: `Comparing himself to friends with more` },
          { text: `He needed more space for his family`, why: `Twelve bedrooms wasn't a need.` },
          { text: `His bank forced him to`, why: `He chose to borrow.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the trade to whether it's worth it.`,
        pairs: [
          [`Risk your home for a bigger home`, `Never worth it`],
          [`Spend a little on something you love`, `Can be worth it`],
          [`Risk your savings for status`, `Never worth it either`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list three things you have and need (a home, savings, a reputation, your health). Next to each, write what you'd never risk it for.`,
    starters: [`I have and need:...`, `I'd never risk it for...`],
  },
  deepen: {
    title: `"He'll never have enough"`,
    summary: `There's an old story of two writers at a party at a billionaire's mansion. One says, "Our host made more yesterday than you've earned from your bestselling novel in its whole life." The other replies, "Yes, but I have something he will never have: enough." It's one of the shortest money lessons ever told.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 3 (wealthy, successful people risking what they have and need for what they don't; "enough"; the party anecdote, paraphrased) and Introduction (the indebted mansion, 2008, foreclosure at a fraction of value). Victor's numbers are Teyro's.`,
};

export default lesson;

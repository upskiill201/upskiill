import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 6 — financial intelligence is having more options; the three ways players get stuck; luck is created. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `More Options`,
  summary: `Robert watched thousands of people play his money game and saw three ways they got stuck. He sees the same three in real life every day. Most people know only one money formula: work hard, save, borrow. Here's what financial intelligence adds.`,
  minutes: 12,
  outcomes: [
    `Define financial intelligence as Robert does`,
    `Name the three ways people get stuck`,
    `Generate options when life hands you a lemon`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `Luck just happens to people.`, isFact: false, explain: `"Few people realise that luck is created, just as money is."` },
        { text: `Financial intelligence is simply having more options.`, isFact: true, explain: `Robert's definition: not what happens, but how many financial solutions you can think of.` },
        { text: `The only real money formula is: work hard, save and borrow.`, isFact: false, explain: `That's the only one most people know. Robert calls limiting your options the same as hanging on to old ideas.` },
        { text: `Waiting for the perfect moment is like waiting for every traffic light to be green for five miles before you set off.`, isFact: true, explain: `Robert's image. If you wait for the right thing to happen, you might wait a long time.` },
      ],
    },
    {
      kind: `reading`,
      title: `Three ways to get stuck`,
      html:
        `<p>In his game and in life, Robert sees people stuck in three ways:</p>` +
        `<p><strong>1. Waiting for the right card.</strong> They complain the right opportunities aren't coming, so they sit there.</p>` +
        `<p><strong>2. The right card, no money.</strong> They see the great deal but can't fund it, and say they'd have escaped if only they'd had more money. So they sit there.</p>` +
        `<p><strong>3. The right card, and blind to it.</strong> They have the money, the timing, the card, read it out loud, and don't see it's a great opportunity. Robert knows more people like this than the other two combined. A year later they hear about it, after everyone else got rich.</p>` +
        `<p>He also has a high-school friend, once the richest in his class, who now works three jobs. When the sugar plantation closed, he saw only one option: work hard. "Financial intelligence is simply having more options."</p>`,
    },
  ],
  apply: {
    scenario: `More options.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's definition.`,
        template: `Financial intelligence is simply having more [[1]].`,
        blanks: [[`options`]],
        distractors: [`money`, `degrees`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each stuck player to the problem.`,
        pairs: [
          [`Waits for the right card`, `No opportunity, so no action`],
          [`Right card, no money`, `Can't fund the deal`],
          [`Reads the card, doesn't see it`, `Can't recognise the opportunity`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which kind of stuck person does Robert say he knows most of?`,
        options: [
          { text: `Those who wait for the right card`, why: `He said the third kind outnumber the rest.` },
          { text: `Those with no money`, why: `He said the third kind.` },
          { text: `Those who have the opportunity in front of them and don't see it` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Robert's high-school friend now works how many jobs? (a number)`,
        answers: [`3`, `three`],
        placeholder: `A number`,
      },
      {
        kind: `mcq`,
        prompt: `What's the one money formula most people know?`,
        options: [
          { text: `Work hard, save and borrow` },
          { text: `Buy assets, reinvest`, why: `That's rich dad's.` },
          { text: `Start a company`, why: `Most people never do.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `One option, or many?`,
        groups: [`One option`, `Many options`],
        items: [
          { text: `"I'll just work harder."`, group: 0 },
          { text: `"Could I sell, rent, partner or license it?"`, group: 1 },
          { text: `"The bank said no, so that's that."`, group: 0 },
          { text: `"Who else could fund this?"`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line about luck.`,
        tiles: [`Luck`, `is`, `created,`, `just`, `as`, `money`, `is.`],
        distractors: [`found,`],
      },
      {
        kind: `findBug`,
        prompt: `A great property deal appears but the bank won't lend. Which response is stuck player number two?`,
        lines: [`Could the seller finance part of it?`, `If only I had more money. Oh well.`, `Could a partner put up the deposit?`],
        bug: 1,
        fix: `How else could this be funded?`,
        explanation: `"If only I had more money" is exactly what Robert hears from people who sit there.`,
      },
      {
        kind: `mcq`,
        prompt: `Why is Robert's school friend overqualified and underpaid?`,
        options: [
          { text: `He refused to work`, why: `He works three jobs.` },
          { text: `When the plantation closed, he saw only one option: work hard` },
          { text: `He was unlucky in the lottery`, why: `It was about options.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Turning a lemon into options.`,
        lines: [`Something goes wrong`, `Resist the one obvious fix`, `List every option you can think of`, `Pick the best and act`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: take your biggest money problem right now. Write at least five different options for solving it, including some that sound silly.`,
    starters: [`My biggest money problem:...`, `Options: 1... 2... 3... 4... 5...`],
  },
  deepen: {
    title: `Players with money`,
    summary: `Some people in Robert's game gain lots of money but don't know what to do with it, and everyone else seems to get ahead of them. "And that is true in real life. There are a lot of people who have a lot of money and do not get ahead financially." Money without options is just a pile.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: players who escape fastest understand numbers and have creative financial minds; players with money who don't get ahead; "limiting your options is the same as hanging on to old ideas"; the high-school friend with three jobs after the sugar plantation closed; the three stuck players (waiting for the card, no money, not seeing it); "financial intelligence is simply having more options"; turning a lemon into millions; "work hard, save, and borrow"; "luck is created, just as money is"; waiting for five miles of green lights. Retold in our own words.`,
};

export default lesson;

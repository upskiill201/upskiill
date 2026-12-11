import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 4 — defining your own "enough" in practical steps. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `What's Enough?`,
  summary: `Maya sits down with Nora's notebook and writes her own "enough": the life she wants, what it costs, and where she'll stop chasing.`,
  minutes: 12,
  outcomes: [
    `Write your own definition of enough`,
    `Put a number on the life you actually want`,
    `Set a stopping rule before you need it`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Maya writes her "enough"`,
      steps: [
        { title: `1. Describe a good ordinary week`, body: `Not a holiday. A normal week you'd be happy to repeat: where you live, how you get around, what you eat, who you see.` },
        { title: `2. Price it`, body: `Maya's good week, as a month: rent $1,500, food and life $1,200, transport $300, fun $400. About $3,400 a month.` },
        { title: `3. Add safety`, body: `Enough also means a cushion: six months of costs in cash ($20,400), no high-interest debt, and steady long-term saving.` },
        { title: `4. Write a stopping rule`, body: `"When I earn more than my good week costs, the extra goes to freedom first, not to a bigger week." That rule stops the goalpost moving.` },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Enough is a decision you make calmly, before the next raise, the next temptation or the next "can't lose" deal.`,
    },
  ],
  apply: {
    scenario: `Maya defines her enough.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order Maya's steps.`,
        lines: [`Describe a good ordinary week`, `Price it`, `Add safety`, `Write a stopping rule`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Maya's good month costs $3,400. Six months of that is how many dollars?`,
        answers: [`20400`, `20,400`, `$20,400`],
        placeholder: `Dollars`,
      },
      {
        kind: `mcq`,
        prompt: `Why does Maya describe an ordinary week, not a dream holiday?`,
        options: [
          { text: `Holidays are a waste`, why: `Not the point.` },
          { text: `Enough is about the life you'll live most days` },
          { text: `It's easier to price`, why: `Maybe, but the real reason is that's your actual life.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Part of Maya's enough, or goalpost creep?`,
        groups: [`Enough`, `Goalpost creep`],
        items: [
          { text: `Six months of costs in cash`, group: 0 },
          { text: `No high-interest debt`, group: 0 },
          { text: `A flat as big as Sam's`, group: 1 },
          { text: `A new car every three years`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Maya's stopping rule.`,
        template: `When I earn more than my good week costs, the extra goes to [[1]] first.`,
        blanks: [[`freedom`, `savings`]],
        distractors: [`fun`, `upgrades`],
      },
      {
        kind: `findBug`,
        prompt: `Theo's "enough" plan. Which step breaks it?`,
        lines: [`My good month costs about $2,800.`, `I'll keep three months of costs in cash.`, `Every raise, I'll upgrade my lifestyle to match.`],
        bug: 2,
        fix: `Every raise, the extra goes to saving first.`,
        explanation: `Upgrading with every raise is the moving goalpost, built in.`,
      },
      {
        kind: `mcq`,
        prompt: `When is the best time to decide your "enough"?`,
        options: [
          { text: `Calmly, before the next temptation arrives` },
          { text: `In the moment you're offered a deal`, why: `That's the worst time to think clearly.` },
          { text: `After you're rich`, why: `By then the goalpost has already moved.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each part of Maya's good month to its cost.`,
        pairs: [
          [`Rent`, `$1,500`],
          [`Food and life`, `$1,200`],
          [`Fun`, `$400`],
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the idea.`,
        tiles: [`Enough`, `is`, `a`, `decision`, `made`, `calmly`],
        distractors: [`number`, `later`],
      },
      {
        kind: `mcq`,
        prompt: `Sam says: "Defining enough is for people with no ambition." What's the best reply?`,
        options: [
          { text: `"You're right, I'll stop."`, why: `Enough doesn't stop ambition.` },
          { text: `"Ambition is fine. Risking what I need for it isn't."` },
          { text: `"I don't want more money."`, why: `Wanting more is fine; it's about not risking what you need.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your good ordinary month and price it. Then write your stopping rule in one sentence.`,
    starters: [`My good month costs about...`, `My stopping rule:...`],
  },
  deepen: {
    title: `Enough isn't forever`,
    summary: `Your "enough" will change as your life changes: a partner, children, a move, caring for a parent. That's fine. The point isn't a number carved in stone. It's that the number moves because your life changed, not because someone else's did.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 3 (applying "enough"; stopping the goalpost). The steps are Teyro's practical framing.`,
};

export default lesson;

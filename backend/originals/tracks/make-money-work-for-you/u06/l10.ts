import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 10 (Unit Challenge) — the lemon month; all of Chapter 6. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: The Lemon Month`,
  summary: `Everything goes wrong at once: a pay cut, a doodad card, a "can't do that here" from a friend, and a strange new opportunity nobody understands. Score yourself on options, not luck.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Use every Chapter 6 lesson in one bad month`,
    `Create options instead of waiting for luck`,
    `Update your Freedom Days`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The lemon month`,
      owner: `You`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 3500 },
        { section: `income`, label: `Small asset income`, amount: 150, passive: true },
        { section: `expenses`, label: `Rent`, amount: 1200 },
        { section: `expenses`, label: `Living costs`, amount: 1800 },
        { section: `assets`, label: `Small asset`, amount: 9000 },
        { section: `assets`, label: `Savings`, amount: 3000 },
      ],
      moves: [
        {
          prompt: `Your employer cuts everyone's pay by 10%. What do you do?`,
          options: [
            { text: `Blame the company and wait for it to get better`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -350 }], note: `Old ideas: the job will look after you. Waiting is one option, and it's fear's.` },
            { text: `Accept it for now, and ask "How can I make up the $350?"`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: -350 }, { section: `income`, label: `Weekend tutoring`, amount: 400 }], note: `"How can I afford it?" turned into a plan. A skill you already had now earns on its own schedule.`, best: true },
          ],
        },
        {
          prompt: `Doodad card! Your friends are all buying a $1,500 home-gym machine. "It'll pay for itself in gym fees!"`,
          options: [
            { text: `Buy it on a payment plan`, changes: [{ section: `expenses`, label: `Gym machine payments`, amount: 125 }], note: `The boat card in disguise. A monthly arrow out, sold as a saving.` },
            { text: `Skip it: nothing pays for it yet`, changes: [], note: `Doodad spotted. You'll get one when an asset can pay for it.`, best: true },
          ],
        },
        {
          prompt: `You mention buying a small rental garage. A friend: "You can't do that in this city, prices are mad."`,
          options: [
            { text: `Drop the idea`, changes: [], note: `"You can't do that here" usually means "I don't know how to do that here — yet."` },
            { text: `Look a short drive out and find a garage that rents for $120`, changes: [{ section: `assets`, label: `Savings`, amount: -3000 }, { section: `assets`, label: `Rental garage (deposit)`, amount: 3000 }, { section: `income`, label: `Garage rent (after its loan)`, amount: 60, passive: true }], note: `Seen with your mind, not your eyes. Bargains hide just outside where everyone's looking.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 6 in one line: money is an idea. A trained mind creates options, and options create luck.`,
    },
  ],
  apply: {
    scenario: `Chapter 6 challenge.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each story to its lesson.`,
        pairs: [
          [`Bell and Western Union`, `Change makes and breaks fortunes`],
          [`The boat card`, `Games are feedback`],
          [`The friend with three jobs`, `One option is a trap`],
          [`Trading-pit hand signals`, `Money is an agreement`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What is financial intelligence, in Robert's words?`,
        options: [
          { text: `A high salary`, why: `He said options.` },
          { text: `Simply having more options` },
          { text: `A finance degree`, why: `He said options.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's four words.`,
        template: `Money is what we [[1]] it is.`,
        blanks: [[`agree`]],
        distractors: [`earn`, `think`],
      },
      {
        kind: `sortGroups`,
        prompt: `Lemon handled well, or badly?`,
        groups: [`Badly`, `Well`],
        items: [
          { text: `Wait for luck to change`, group: 0 },
          { text: `List five options and try two`, group: 1 },
          { text: `Blame the economy`, group: 0 },
          { text: `Ask "How can I make up the difference?"`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Since when has Robert taught with games? (a year)`,
        answers: [`1984`],
        placeholder: `Year`,
      },
      {
        kind: `mcq`,
        prompt: `"You can't do that here." What does Robert say people usually mean?`,
        options: [
          { text: `"It's illegal."`, why: `Usually not.` },
          { text: `"It's too risky."`, why: `He said they don't know how.` },
          { text: `"I don't know how to do that here — yet."` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Where wealth has lived, in order.`,
        lines: [`Land`, `Factories`, `Information`],
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 6 is wrong?`,
        lines: [`Luck is created, like money.`, `Avoiding failure is the safest way to succeed.`, `Old ideas can become liabilities.`],
        bug: 1,
        fix: `People who avoid failure also avoid success.`,
        explanation: `Robert: failure is part of the process of success.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`It's`, `not`, `the`, `smart`, `who`, `get`, `ahead,`, `but`, `the`, `bold.`],
      },
      {
        kind: `mcq`,
        prompt: `Which stuck player has the money, the timing and the card, but doesn't see it?`,
        options: [
          { text: `The third kind, the most common` },
          { text: `The first kind`, why: `The first waits for the card.` },
          { text: `The second kind`, why: `The second has no money.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Lazy mind or spirit?`,
        groups: [`Lazy mind`, `Spirit`],
        items: [
          { text: `"It's too much bother."`, group: 0 },
          { text: `"How can I afford to never work again?"`, group: 1 },
          { text: `"Rich people are greedy."`, group: 0 },
          { text: `"Let's go."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A friend's side business failed and she's ashamed. Which reply is closest to Chapter 6?`,
        options: [
          { text: `"Maybe business isn't for you."`, why: `That's the loser's view of failure.` },
          { text: `"That was your first fall off the bike. What did it teach you?"` },
          { text: `"You were unlucky."`, why: `Luck is created.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: update your statement and Freedom Days. Then write the best option you created this chapter that you wouldn't have thought of before.`,
    starters: [`My Freedom Days today: ...`, `An option I created that I wouldn't have seen before:...`],
  },
  deepen: {
    title: `Next: make deals`,
    summary: `Robert said he'd show you money being invented. Chapter 7 does it: Phoenix in a slump, a $2,000 loan from a friend, a house bought on the courthouse steps, and $40,000 created in five hours.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5 (first half) and Overcoming Laziness: Bell, bold vs smart, "how can I afford it?", the boat card, old ideas, more options, money as an agreement, "I don't know how to do that here—yet", learning by failing. The month is our challenge scenario. Retold in our own words.`,
};

export default lesson;

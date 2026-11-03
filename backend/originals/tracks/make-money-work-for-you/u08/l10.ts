import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 10 (Unit Challenge) — the learning job: choose work by what it teaches; all of Chapter 8. */
const lesson: OriginalLesson = {
  key: 'l10',
  title: `Real Month: The Learning Job`,
  summary: `Two job offers, a skill you've been avoiding, a side gig that scares you, and a friend who needs help. Choose by what each one teaches, not just what it pays. Everything from Chapter 8.`,
  minutes: 15,
  milestone: 'UNIT_CHALLENGE',
  outcomes: [
    `Choose work for learning, using every Chapter 8 lesson`,
    `Add the skill that multiplies your others`,
    `Update your Freedom Days`,
  ],
  learn: [
    {
      kind: `statement`,
      title: `The learning job`,
      owner: `You, a skilled specialist`,
      period: `one month`,
      start: [
        { section: `income`, label: `Salary (after tax)`, amount: 4200 },
        { section: `income`, label: `Asset income`, amount: 250, passive: true },
        { section: `expenses`, label: `Living costs`, amount: 3500 },
      ],
      moves: [
        {
          prompt: `Two offers. A: same job at a rival, +$400 a month. B: a role in a small company where you'd sell and manage a team, same pay as now.`,
          options: [
            { text: `A: more money for the same skill`, changes: [{ section: `income`, label: `Salary (after tax)`, amount: 400 }], note: `Earning over learning. A bit more cash, a deeper specialist trap.` },
            { text: `B: same pay, two new skills`, changes: [], note: `Work to learn. Selling and managing people are the skills that multiply everything else.`, best: true },
          ],
        },
        {
          prompt: `Your friend's weekend market stall needs someone to sell. It pays little, and selling terrifies you.`,
          options: [
            { text: `Say no: too much hassle`, changes: [], note: `Robert: "So you'd rather work all your life giving 50% to the government?"` },
            { text: `Do it for a few months to beat the fear of rejection`, changes: [{ section: `income`, label: `Weekend stall`, amount: 200 }], note: `A second job for a second skill. Even if it paid nothing, Robert says the communication skills would be priceless.`, best: true },
          ],
        },
        {
          prompt: `A colleague is struggling with money and asks for help. You're busy and short of time yourself.`,
          options: [
            { text: `"Sorry, I'm swamped."`, changes: [], note: `The stove: waiting to feel rich in time before giving any.` },
            { text: `Teach her how to build a statement, one evening`, changes: [], note: `Teach, and you shall receive. You'll understand your own numbers better for having explained them.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Chapter 8 in one line: work to learn, not just to earn. Know a little about a lot, learn to sell, and give first.`,
    },
  ],
  apply: {
    scenario: `Chapter 8 challenge.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each story to its lesson.`,
        pairs: [
          [`The Singapore reporter`, `Best-selling, not best-writing`],
          [`The better hamburger`, `Business systems`],
          [`The artist's advert`, `Learn to sell before you spend`],
          [`The man at the stove`, `Give first`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did JOB stand for, in the old saying?`,
        options: [
          { text: `Just Over Broke` },
          { text: `Join Our Business`, why: `Just Over Broke.` },
          { text: `Jobs Of Britain`, why: `Just Over Broke.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's career advice.`,
        template: `Seek work for what you will [[1]], more than what you will [[2]].`,
        blanks: [[`learn`], [`earn`]],
        distractors: [`spend`, `save`],
      },
      {
        kind: `sortGroups`,
        prompt: `Learning move, or earning-only move?`,
        groups: [`Earning only`, `Learning`],
        items: [
          { text: `Same skill, slightly more pay`, group: 0 },
          { text: `A role that teaches selling`, group: 1 },
          { text: `Staying for the promotion in three months`, group: 0 },
          { text: `Leading a team for the first time`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much did the artist lose on his advert, in dollars? (a number)`,
        answers: [`35000`, `35,000`, `$35,000`, `$35000`],
        placeholder: `A number`,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's main management skills.`,
        lines: [`Cash flow`, `Systems`, `People`],
      },
      {
        kind: `mcq`,
        prompt: `What's Robert's rule of thumb for highly specialised people?`,
        options: [
          { text: `"Specialise even more."`, why: `He said: then unionise.` },
          { text: `"Highly specialised; then unionise."` },
          { text: `"Quit and start a company."`, why: `Not his rule.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 8 is wrong?`,
        lines: [`Selling is the base skill of personal success.`, `Talented people are poor because of what they know.`, `Know a little about a lot.`],
        bug: 1,
        fix: `Talented people are often poor because of what they don't know.`,
        explanation: `It's the missing skill, not the talent.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the consultant's phrase.`,
        tiles: [`One`, `skill`, `away`, `from`, `great`, `wealth.`],
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert quit flying, which he loved, for Xerox?`,
        options: [
          { text: `Xerox paid more`, why: `He wanted the sales training.` },
          { text: `He was fired`, why: `He resigned.` },
          { text: `To learn to sell and beat his shyness` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Stove or give first?`,
        groups: [`Stove`, `Give first`],
        items: [
          { text: `"Pay me more, then I'll try harder."`, group: 0 },
          { text: `Helping a colleague with her statement`, group: 1 },
          { text: `"I'll give when I'm rich."`, group: 0 },
          { text: `Referring work to someone else`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. You're the best coder on your team but earn the least of the leads. What does Chapter 8 suggest first?`,
        options: [
          { text: `Code even better`, why: `That's the better hamburger.` },
          { text: `Learn to communicate and sell your ideas: the one skill away` },
          { text: `Demand a raise or quit`, why: `That's ten-cent Robert at rich dad's door.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Chapter review: update your statement and Freedom Days. Then write the one skill you'll start learning this month, and how.`,
    starters: [`My Freedom Days today: ...`, `The skill I'm starting:...`, `How:...`],
  },
  deepen: {
    title: `Next: the five obstacles`,
    summary: `You now know rich dad's six lessons. Robert says even financially literate people can still get stuck, for five reasons. Chapter 9 opens in Texas, at the Alamo.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6 (whole chapter): the Singapore reporter, one skill away, know a little about a lot, Just Over Broke, highly specialized then unionize, the better hamburger, the artist, management skills, learn to sell, give first. The month is our challenge scenario. Retold in our own words.`,
};

export default lesson;

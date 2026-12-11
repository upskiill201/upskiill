import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 9 — build plans that bend: margin plus flexibility for a changing you. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Plans That Bend`,
  summary: `Maya rewrites her money plan so it can survive both a bad year and a different Maya. Four simple moves.`,
  minutes: 12,
  outcomes: [
    `Combine room for error with room to change`,
    `Turn a rigid plan into a flexible one`,
    `Write your own bendable plan`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Making Maya's plan bend`,
      steps: [
        { title: `1. Keep cash for surprises`, body: `Six months of costs, for bad years and for chances. It works whatever the future holds.` },
        { title: `2. Keep big commitments small`, body: `Rent she could still pay on a lower salary. No car loan. No contract longer than she'd bet her tastes will last.` },
        { title: `3. Invest in things you can move`, body: `A broad fund she can sell or redirect, not one property or one company tied to one city or one dream.` },
        { title: `4. Review every birthday`, body: `Read last year's goals. Change what no longer fits. No guilt, no sunk costs.` },
      ],
    },
    {
      kind: `compare`,
      title: `Rigid vs bendable`,
      before: {
        label: `Rigid`,
        text: `Big mortgage on a house in the suburbs because "I'll want kids and a yard by 30". Car loan. Every dollar committed. Works only if nothing goes wrong and nothing changes.`,
      },
      after: {
        label: `Bendable`,
        text: `Renting near work, six months of cash, investing monthly in a broad fund. If she wants the yard at 32, she can buy then. If she wants to move to Spain, she can do that too.`,
      },
      notes: [
        `A bendable plan survives both a bad year and a changed mind.`,
      ],
    },
  ],
  apply: {
    scenario: `Maya bends her plan.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order Maya's four moves.`,
        lines: [`Keep cash for surprises`, `Keep big commitments small`, `Invest in things you can move`, `Review every birthday`],
      },
      {
        kind: `mcq`,
        prompt: `What two things does a bendable plan survive?`,
        options: [
          { text: `A bad year and a changed mind` },
          { text: `Taxes and inflation only`, why: `It's about surprises and change.` },
          { text: `Nothing; it's just flexible`, why: `It's built to survive both.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Bends or snaps?`,
        groups: [`Bends`, `Snaps`],
        items: [
          { text: `Rent you could pay on a lower salary`, group: 0 },
          { text: `A mortgage you can only afford with overtime`, group: 1 },
          { text: `A broad fund you can redirect`, group: 0 },
          { text: `All savings in one property in one city`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Step 2.`,
        template: `Keep big [[1]] small.`,
        blanks: [[`commitments`]],
        distractors: [`savings`, `dreams`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many months of costs does Maya keep for surprises? (a number)`,
        answers: [`6`, `six`],
        placeholder: `Months`,
      },
      {
        kind: `mcq`,
        prompt: `Why does Maya rent instead of buying "for the future kids and yard"?`,
        options: [
          { text: `Renting is always better`, why: `Not always; it fits her now.` },
          { text: `Buying is illegal at 28`, why: `No.` },
          { text: `She might want something different by then, and can still buy later` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Sam's "bendable" plan. Which line snaps?`,
        lines: [`Keep cash for six months.`, `Invest monthly in a broad fund.`, `Sign a five-year lease on a sports car.`],
        bug: 2,
        fix: `Keep transport costs small and short-term.`,
        explanation: `A five-year commitment bets that today's Sam will still want it.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each move to what it protects against.`,
        pairs: [
          [`Six months of cash`, `A bad year`],
          [`Small commitments`, `A changed mind`],
          [`Birthday review`, `Stale goals`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happens at Maya's birthday review?`,
        options: [
          { text: `She changes what no longer fits, without guilt` },
          { text: `She starts a brand-new plan from zero`, why: `She adjusts, not restarts.` },
          { text: `She sells everything`, why: `No.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the goal.`,
        tiles: [`A`, `plan`, `that`, `bends`],
        distractors: [`snaps`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own four-move bendable plan: your cash target, one commitment to keep small, where you invest, and the date of your yearly review.`,
    starters: [`Cash target:...`, `Commitment to keep small:...`, `Where I invest:...`, `Review date:...`],
  },
  deepen: {
    title: `Flexibility is a form of room for error`,
    summary: `Most room-for-error advice is about bad events: crashes, layoffs, illness. But the most common surprise in anyone's life is themselves. A plan with room for a changed mind is just as important as one with room for a bad year, and it's built from the same things: cash, small commitments and things you can move.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 13–14 (room for error and accepting that you'll change, combined). Maya's plan is Teyro's.`,
};

export default lesson;

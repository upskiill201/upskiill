import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 7 · Lesson 7 — avoid the extreme ends of planning. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Avoid Extreme Plans`,
  summary: `Save every dollar and live on noodles until 40? Spend it all now because who knows? Both are extreme, and extreme plans are the ones you'll regret.`,
  minutes: 11,
  outcomes: [
    `Spot extreme money plans at both ends`,
    `Explain why balanced plans age better`,
    `Build a plan with something for today and something for later`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The middle ages well`,
      html:
        `<p>Sam has swung between two extremes. At 25: "Save 70%, eat rice, retire at 35!" He lasted eight months and burned out. At 27: "Life's short, spend it all." Now he's 29 with nothing saved and feels guilty.</p>` +
        `<p>Because you'll change, plans at the extreme ends are the ones you're most likely to regret. A plan that gives up all joy today can feel unbearable a few years in. A plan that saves nothing leaves future you stuck.</p>` +
        `<p>The middle tends to age well: save a solid amount, enjoy some of what you earn, keep your options open. If your goals change, you're not starting from zero, and you haven't wasted your twenties either.</p>` +
        `<p>Nora's version: "Some for now, some for later, some for whatever. Never all of it in one pot."</p>`,
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `Some for now, some for later, some for whatever. Plans in the middle survive you changing your mind.`,
    },
  ],
  apply: {
    scenario: `Sam's swings.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What happened to Sam's "save 70%" plan?`,
        options: [
          { text: `He retired at 35`, why: `He lasted eight months.` },
          { text: `He burned out after eight months` },
          { text: `He doubled his savings`, why: `He gave up.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Extreme or balanced?`,
        groups: [`Extreme`, `Balanced`],
        items: [
          { text: `Save 70% and give up all fun`, group: 0 },
          { text: `Save 20%, enjoy the rest`, group: 1 },
          { text: `Spend everything, life's short`, group: 0 },
          { text: `Some for now, some for later, some for whatever`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's rule.`,
        template: `Some for now, some for later, some for [[1]]. Never all of it in one [[2]].`,
        blanks: [[`whatever`], [`pot`]],
        distractors: [`fun`, `bank`],
      },
      {
        kind: `mcq`,
        prompt: `Why do extreme plans get regretted?`,
        options: [
          { text: `Because you'll change, and extremes don't leave room for that` },
          { text: `They're illegal`, why: `No.` },
          { text: `They always lose money`, why: `Saving 70% doesn't lose money; people just quit it.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many months did Sam's 70% plan last? (a number)`,
        answers: [`8`, `eight`],
        placeholder: `Months`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan. Which line is the extreme?`,
        lines: [`Save 15% of commission.`, `Spend the rest however I like, including the car.`, `Keep three months of cash.`],
        bug: 1,
        fix: `Spend the rest, but keep big commitments modest.`,
        explanation: `Spending everything left over, including a big car loan, leaves no room for a future Theo who wants something else.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each plan to its likely regret.`,
        pairs: [
          [`Save almost everything, no joy`, `Burnout and quitting`],
          [`Spend everything`, `Future you stuck with nothing`],
          [`A balanced middle`, `Few regrets either way`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Sam, now 29, feels guilty about having nothing saved. What's the best next step?`,
        options: [
          { text: `Swing back to 70% saving`, why: `Another extreme, likely to burn out.` },
          { text: `Give up: it's too late`, why: `It's very much not too late.` },
          { text: `Start a balanced plan he can keep` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the idea.`,
        tiles: [`The`, `middle`, `ages`, `well`],
        distractors: [`badly`],
      },
      {
        kind: `sortGroups`,
        prompt: `Nora move or Victor move?`,
        groups: [`Nora move`, `Victor move`],
        items: [
          { text: `Books and train trips, plus steady saving`, group: 0 },
          { text: `All-in on a mansion and maximum returns`, group: 1 },
          { text: `Three pots: now, later, whatever`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: split your monthly money into three: now, later, whatever. Write a rough percentage for each that you could keep for years.`,
    starters: [`Now: ...%`, `Later: ...%`, `Whatever: ...%`],
  },
  deepen: {
    title: `Regret from both ends`,
    summary: `People who spent everything often regret it in their fifties. People who saved so hard they skipped every trip and celebration sometimes regret that too. The plans with the fewest regrets usually sit in between, because they give each future version of you something to work with.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 14 (avoid the extreme ends of financial planning, e.g. very low income or relentless saving, because you'll change and regret extremes most). Sam's swings are Teyro's.`,
};

export default lesson;

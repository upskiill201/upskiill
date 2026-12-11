import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 9 — the most important part of a plan is planning for it not going to plan. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `When the Plan Breaks`,
  summary: `Every money plan meets real life eventually: a layoff, a sick parent, a crash. The most important part of your plan is what happens when it doesn't go to plan.`,
  minutes: 12,
  outcomes: [
    `Plan for your plan going wrong`,
    `Build a simple "if this breaks" list`,
    `Make a plan that bends instead of snapping`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Maya's "if this breaks" list`,
      steps: [
        { title: `1. Write the plan`, body: `Save $600 a month: $300 to her emergency fund, $300 into a broad index fund. Hold for decades.` },
        { title: `2. List what could break it`, body: `Losing her job. An injury (she's on her feet all day). Dad needing help. A crash right when she needs money.` },
        { title: `3. Write the response now`, body: `Job loss: six months of cash covers it. Injury: check her work's disability cover. Dad: a separate $2,000 "family" pot. Crash: she won't need to sell, because cash covers emergencies.` },
        { title: `4. Check it once a year`, body: `On her birthday, Maya reads the list and asks: what's changed, and what new thing could break it?` },
      ],
    },
    {
      kind: `reading`,
      title: `Plans are guesses`,
      html:
        `<p>A plan is only useful if it can survive reality. And reality always includes things nobody saw coming.</p>` +
        `<p>Most people make a plan for the future they expect. The smart move is to plan for a range of futures, including the bad ones, and make sure none of them knocks you out.</p>` +
        `<p>Nora's version: "Planning is fine. Planning for the plan going wrong is what saves you."</p>`,
    },
  ],
  apply: {
    scenario: `Maya's plan meets real life.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order Maya's planning steps.`,
        lines: [`Write the plan`, `List what could break it`, `Write the response now`, `Check it once a year`],
      },
      {
        kind: `mcq`,
        prompt: `What's the most important part of any money plan?`,
        options: [
          { text: `The highest possible return`, why: `Useless if one bad event wipes you out.` },
          { text: `Planning for it not going to plan` },
          { text: `A detailed spreadsheet`, why: `Detail doesn't help if it ignores bad outcomes.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each risk to Maya's response.`,
        pairs: [
          [`Losing her job`, `Six months of cash`],
          [`Dad needing help`, `A separate family pot`],
          [`A market crash`, `Never needing to sell`],
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's line.`,
        template: `Planning for the plan going [[1]] is what saves you.`,
        blanks: [[`wrong`]],
        distractors: [`right`, `faster`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much does Maya plan to save each month, in dollars?`,
        answers: [`600`, `$600`],
        placeholder: `Dollars`,
      },
      {
        kind: `sortGroups`,
        prompt: `Plans that bend, or plans that snap?`,
        groups: [`Bends`, `Snaps`],
        items: [
          { text: `Investing only money you won't need for years`, group: 0 },
          { text: `Every dollar locked up, no cash`, group: 1 },
          { text: `A written list of what to do if you lose your job`, group: 0 },
          { text: `Assuming your income will rise every year`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Theo's plan. Which line makes it snap?`,
        lines: [`Save $200 a month.`, `Car payment of $900 a month, because my commission will keep growing.`, `Keep $1,000 in cash.`],
        bug: 1,
        fix: `A car payment I could still afford if commission dropped.`,
        explanation: `A plan that only works if things go well isn't a plan. It's a hope.`,
      },
      {
        kind: `mcq`,
        prompt: `Why does Maya check her list on her birthday each year?`,
        options: [
          { text: `Because life changes, and new things can break the plan` },
          { text: `To feel good about herself`, why: `It's a practical check.` },
          { text: `Because the law requires it`, why: `No such law.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the idea.`,
        tiles: [`Plan`, `for`, `a`, `range`, `of`, `futures`],
        distractors: [`one`],
      },
      {
        kind: `mcq`,
        prompt: `Most people plan for which future?`,
        options: [
          { text: `The worst one`, why: `Most people don't.` },
          { text: `Every possible one`, why: `Few people do.` },
          { text: `The one they expect` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Money move: write your own "if this breaks" list: three things that could break your money plan, and what you'd do for each.`,
    starters: [`If ... breaks, I'll...`, `If ... breaks, I'll...`],
  },
  deepen: {
    title: `Plans and punches`,
    summary: `There's a well-known saying from boxing: everyone has a plan until they get punched. Money is the same. The plan isn't the problem. The problem is a plan that only works if nobody throws a punch.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 5 ("the most important part of every plan is planning on your plan not going according to plan"; range of outcomes). Maya's list is Teyro's.`,
};

export default lesson;

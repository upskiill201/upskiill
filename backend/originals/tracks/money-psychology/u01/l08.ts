import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 8 — learn from broad patterns, not extreme cases; be careful who you praise or look down on. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Careful Who You Copy`,
  summary: `Sam wants to copy a billionaire's morning routine. Nora's notebook says copy the patterns, not the outliers.`,
  minutes: 11,
  outcomes: [
    `Explain why copying extreme success stories rarely works`,
    `Learn from broad patterns instead`,
    `Be careful who you praise and who you look down on`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The trouble with heroes`,
      html:
        `<p>Sam's feed is full of billionaires: their routines, their books, their 4 a.m. wake-ups. "If I copy what they do, I'll get what they got," he says.</p>` +
        `<p>The trouble: the more extreme the success, the more luck and risk are mixed into it. Extreme outcomes are rarely repeatable, because they usually needed a one-in-a-million break too. Copying the routine doesn't copy the dice.</p>` +
        `<p>Nora's notebook had a different rule. She ignored the stars and watched ordinary people around her for 40 years: who stayed out of debt, who kept saving, who didn't panic. <strong>The closer a pattern is to lots of ordinary people, the more likely it is to work for you.</strong></p>` +
        `<p>And she wrote one more line: "Be careful who you praise and admire. Be careful who you look down on." Neither success nor failure tells the whole story.</p>`,
    },
    {
      kind: `explore`,
      title: `Nora's notebook, page 9`,
      text: `Stop studying the man on the magazine cover. Watch the quiet people who are fine at 70. Saving, no debt, no panic. That's what repeats.`,
      hotspots: [
        { phrase: `the man on the magazine cover`, note: `Extreme success: lots of luck and risk mixed in, hard to repeat.` },
        { phrase: `the quiet people who are fine at 70`, note: `Broad patterns: ordinary people whose results you can actually copy.` },
        { phrase: `Saving, no debt, no panic`, note: `The behaviours that show up again and again in people who do well.` },
        { phrase: `That's what repeats`, note: `Learn from what works for many, not from what worked once.` },
      ],
    },
  ],
  apply: {
    scenario: `Who should you learn from?`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why is copying a billionaire's routine a weak plan?`,
        options: [
          { text: `Billionaires lie about their routines`, why: `Maybe, but that's not the main problem.` },
          { text: `Extreme success usually needed big luck you can't copy` },
          { text: `Routines don't matter at all`, why: `Habits matter. Extreme outcomes just aren't repeatable.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Outlier or broad pattern?`,
        groups: [`Outlier`, `Broad pattern`],
        items: [
          { text: `A founder who became a billionaire at 25`, group: 0 },
          { text: `People who save steadily tend to be fine later`, group: 1 },
          { text: `One trader who turned $1,000 into $10 million`, group: 0 },
          { text: `People without high-interest debt sleep better`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Nora's warning.`,
        template: `Be careful who you [[1]] and admire. Be careful who you look [[2]] on.`,
        blanks: [[`praise`], [`down`]],
        distractors: [`copy`, `up`],
      },
      {
        kind: `findBug`,
        prompt: `Sam's plan. Which step is the weak link?`,
        lines: [`Save 15% of every paycheck.`, `Copy exactly what one billionaire did at my age.`, `Keep three months of costs in cash.`],
        bug: 1,
        fix: `Copy the habits that work for most people.`,
        explanation: `One extreme story is mostly luck and timing; it rarely repeats.`,
      },
      {
        kind: `mcq`,
        prompt: `What did Nora watch for 40 years instead of the stars?`,
        options: [
          { text: `The stock tips on the radio`, why: `She ignored those.` },
          { text: `Ordinary people who were doing fine at 70` },
          { text: `Rich people's houses`, why: `She thought those told you little.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the example to what it really shows.`,
        pairs: [
          [`A lottery winner`, `Luck, not a plan to copy`],
          [`A neighbour debt-free at 60`, `A pattern you can learn from`],
          [`A bankrupt star investor`, `Risk, not proof he was stupid`],
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's rule.`,
        tiles: [`Learn`, `from`, `what`, `works`, `for`, `many`],
        distractors: [`once`, `one`],
      },
      {
        kind: `typeAnswer`,
        prompt: `At what age did Nora judge whether people were "fine"? (a number)`,
        answers: [`70`, `seventy`],
        placeholder: `Age`,
      },
      {
        kind: `mcq`,
        prompt: `Theo says Victor "must have been an idiot" to go broke. What would Nora say?`,
        options: [
          { text: `"Careful who you look down on."` },
          { text: `"Yes, never listen to him."`, why: `Victor has a lot to teach, especially about what went wrong.` },
          { text: `"Smart people never go broke."`, why: `Victor is proof they can.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Worth copying or not?`,
        groups: [`Worth copying`, `Not worth copying`],
        items: [
          { text: `Spending less than you earn, for decades`, group: 0 },
          { text: `Betting everything on one stock because it worked for a famous investor`, group: 1 },
          { text: `Keeping a cash cushion`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: name one person you've been copying with money. Are you copying a pattern that works for many, or one lucky outcome?`,
    starters: [`I've been copying...`, `What actually repeats is...`],
  },
  deepen: {
    title: `Outliers don't teach well`,
    summary: `Business-school case studies and magazine profiles love the extreme winners and losers, because they make great stories. But extremes are where luck and risk are strongest, so they're the least useful to copy. You'll learn more about money from a hundred ordinary people who did fine than from one who did amazingly.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 2 (be careful who you praise and admire, and who you look down on; focus on broad patterns, not individuals or extreme case studies; extreme outcomes are less repeatable). Teyro characters.`,
};

export default lesson;

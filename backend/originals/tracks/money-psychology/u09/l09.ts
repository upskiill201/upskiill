import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 9 — a simple routine for checking any money story. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Check the Story`,
  summary: `Maya builds a five-step check she runs on any money story, gloomy or glowing, before she acts on it.`,
  minutes: 12,
  outcomes: [
    `Use a five-step check on any money story`,
    `Apply it to both doom and too-good stories`,
    `Make acting slower than reacting`,
  ],
  learn: [
    {
      kind: `steps`,
      title: `Maya's story check`,
      steps: [
        { title: `1. Name the feeling`, body: `Am I scared, excited, or desperate? Strong feelings mean slow down.` },
        { title: `2. Ask what I want to be true`, body: `If I badly want this story (or badly fear it), I'll be tempted to skip checks.` },
        { title: `3. Find one checkable fact`, body: `A regulator, a withdrawal rule, a long-term record. Stories don't count.` },
        { title: `4. Ask how people will react`, body: `For doom: will people adapt? For hype: who else is piling in, and why?` },
        { title: `5. Wait 48 hours`, body: `Good opportunities survive two days. Scams and panics usually don't.` },
      ],
    },
    {
      kind: `compare`,
      title: `Without the check vs with it`,
      before: {
        label: `Sam, no check`,
        text: `Hears 40%, feels desperate, joins the same night. Three months later, withdrawals are "paused".`,
      },
      after: {
        label: `Maya, with the check`,
        text: `Hears a crash forecast, feels scared, finds the forecast has been made every year for a decade, waits 48 hours, does nothing. Her fund recovers.`,
      },
      notes: [`The check works on both kinds of story: the glowing ones and the gloomy ones.`],
    },
  ],
  apply: {
    scenario: `Maya's story check.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Order Maya's five steps.`,
        lines: [`Name the feeling`, `Ask what I want to be true`, `Find one checkable fact`, `Ask how people will react`, `Wait 48 hours`],
      },
      {
        kind: `mcq`,
        prompt: `Why wait 48 hours?`,
        options: [
          { text: `Prices always fall after two days`, why: `No.` },
          { text: `It's the law`, why: `It isn't.` },
          { text: `Good opportunities survive two days; scams and panics usually don't` },
        ],
        answer: 2,
      },
      {
        kind: `fillBlank`,
        prompt: `Step 1.`,
        template: `Strong [[1]] mean slow [[2]].`,
        blanks: [[`feelings`], [`down`]],
        distractors: [`profits`, `up`],
      },
      {
        kind: `sortGroups`,
        prompt: `Checkable fact or just a story?`,
        groups: [`Checkable fact`, `Just a story`],
        items: [
          { text: `It's registered with a regulator`, group: 0 },
          { text: `"My cousin made a fortune"`, group: 1 },
          { text: `You can withdraw any time, in writing`, group: 0 },
          { text: `"Experts say it's the next big thing"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Does the check work on gloomy stories too?`,
        options: [
          { text: `Yes: Maya used it on a crash forecast` },
          { text: `No, only on scams`, why: `It works on both.` },
          { text: `Only on good news`, why: `Both kinds.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many hours does Maya wait before acting? (a number)`,
        answers: [`48`, `forty-eight`],
        placeholder: `Hours`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's attempt at the check. Which step did he fake?`,
        lines: [`Feeling: excited.`, `Checkable fact: the members are really nice.`, `Waited 48 hours.`],
        bug: 1,
        fix: `Checkable fact: is it registered, and can I withdraw any time?`,
        explanation: `Nice members are a feeling, not a fact.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the story type to the step-4 question.`,
        pairs: [
          [`A doom forecast`, `Will people adapt?`],
          [`A hyped investment`, `Who's piling in, and why?`],
          [`Any story`, `What do I want to be true?`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happened to Sam three months after joining?`,
        options: [
          { text: `He earned 40%`, why: `Withdrawals were paused.` },
          { text: `Withdrawals were "paused"` },
          { text: `He became a group leader`, why: `No.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the slogan.`,
        tiles: [`Act`, `slower`, `than`, `you`, `react`],
        distractors: [`faster`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write Maya's five steps somewhere you'll see them. Run them on the next money story that makes you feel something strongly.`,
    starters: [`I'll keep the steps...`, `The next story I'll check:...`],
  },
  deepen: {
    title: `Cooling-off periods`,
    summary: `Many countries give buyers a legal "cooling-off" period on some purchases and contracts, because lawmakers know people decide differently once the excitement fades. A personal 48-hour rule is the same idea, applied to every money story.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 18 (be wary of appealing stories; illusion of control/understanding). The five-step check is Teyro's.`,
};

export default lesson;

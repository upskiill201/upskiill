import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 9 · Lesson 7 — spotting a too-good story by its parts. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Wanting It to Be True`,
  summary: `Maya reads the coin group's welcome message line by line. Each sentence is aimed at a want, not at a fact.`,
  minutes: 11,
  outcomes: [
    `Pick apart a too-good pitch line by line`,
    `Tell claims aimed at feelings from claims you can check`,
    `Name the want each line is pressing on`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `The welcome message`,
      text: `Welcome to the family! Our members earn 40% a year, guaranteed. Banks don't want you to know about this. Spots are limited, so act today. Sarah paid off her debts in six months. Don't listen to doubters: they'll stay poor.`,
      hotspots: [
        { phrase: `Welcome to the family!`, note: `Belonging. You feel part of something before you've checked anything.` },
        { phrase: `40% a year, guaranteed`, note: `Hope. A huge number plus a promise nothing can go wrong.` },
        { phrase: `Banks don't want you to know about this`, note: `A secret enemy. Makes doubters look like part of the problem.` },
        { phrase: `Spots are limited, so act today`, note: `Urgency. No time to check.` },
        { phrase: `Sarah paid off her debts in six months`, note: `A story, not evidence. You can't check Sarah.` },
        { phrase: `Don't listen to doubters: they'll stay poor`, note: `Shuts down the questions in advance.` },
      ],
    },
    {
      kind: `callout`,
      tone: `tip`,
      text: `For each line, ask: what does this make me feel, and what could I actually check?`,
    },
  ],
  apply: {
    scenario: `Picking apart the pitch.`,
    items: [
      {
        kind: `matchPairs`,
        prompt: `Match each line to the want it presses.`,
        pairs: [
          [`"Welcome to the family!"`, `Belonging`],
          [`"40% guaranteed"`, `Hope of catching up`],
          [`"Act today"`, `Fear of missing out`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does "Don't listen to doubters" do?`,
        options: [
          { text: `Gives useful advice`, why: `It stops you checking.` },
          { text: `Proves the returns`, why: `It proves nothing.` },
          { text: `Shuts down the questions before you ask them` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Aimed at a feeling, or something you can check?`,
        groups: [`Feeling`, `Checkable`],
        items: [
          { text: `"Spots are limited!"`, group: 0 },
          { text: `Is the company registered with a regulator?`, group: 1 },
          { text: `"Sarah paid off her debts."`, group: 0 },
          { text: `Can you withdraw your money any time?`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `The question for each line.`,
        template: `What does this make me [[1]], and what could I actually [[2]]?`,
        blanks: [[`feel`], [`check`]],
        distractors: [`buy`, `earn`],
      },
      {
        kind: `mcq`,
        prompt: `Why is "Sarah paid off her debts" weak evidence?`,
        options: [
          { text: `You can't check Sarah; it's a story, not proof` },
          { text: `Six months is too short`, why: `The problem is it can't be checked.` },
          { text: `Debts don't matter`, why: `Not the point.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `In how many months did "Sarah" supposedly pay off her debts? (a number)`,
        answers: [`6`, `six`],
        placeholder: `Months`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's checklist for the group. Which item doesn't actually check anything?`,
        lines: [`Is it registered with a regulator?`, `Do the members seem really friendly?`, `Can I withdraw any time?`],
        bug: 1,
        fix: `Is there audited proof of where the returns come from?`,
        explanation: `Friendliness is a feeling, not evidence.`,
      },
      {
        kind: `mcq`,
        prompt: `What's the job of "Banks don't want you to know"?`,
        options: [
          { text: `To share inside information`, why: `It's a hook, not information.` },
          { text: `To make doubters look like the enemy` },
          { text: `To explain the returns`, why: `It explains nothing.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the urgency warning.`,
        tiles: [`Rush`, `is`, `a`, `red`, `flag`],
        distractors: [`green`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how to read a pitch.`,
        lines: [`Read one line at a time`, `Name the feeling it presses`, `Ask what you could check`, `Check before you pay anything`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: find one ad or message about money that's aimed at you. Write the feeling each line presses on.`,
    starters: [`The message:...`, `Feelings it presses:...`],
  },
  deepen: {
    title: `The same script, for centuries`,
    summary: `Belonging, huge promises, a secret enemy, urgency, a success story and a warning against doubters: these six moves appear in money schemes going back hundreds of years. The technology changes. The script barely does, because it's written for the same human wants.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 18 (appealing fictions; we believe stories that match what we want). The pitch breakdown is Teyro's.`,
};

export default lesson;

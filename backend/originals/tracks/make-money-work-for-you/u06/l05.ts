import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 5 (Checkpoint) — land, factories, information: why old ideas become liabilities; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: Old Ideas`,
  summary: `Three hundred years ago, wealth was land. Then it was factories. Robert says now it's information, and it moves at the speed of light. That makes one thing in your head more dangerous than any debt: an idea that used to be true.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Describe how the source of wealth has shifted`,
    `Explain why old ideas can be liabilities`,
    `Bring together lessons 1 to 4`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Yesterday's asset`,
      html:
        `<p>"Land was wealth 300 years ago," Robert writes. Whoever owned the land owned the wealth. Then wealth moved into factories and production, and the industrialists owned it. <strong>Today, wealth is in information,</strong> and whoever has the most timely information owns it.</p>` +
        `<p>The trouble is that information flies round the world at the speed of light. It can't be fenced in like land or factories. Changes will come faster, more people will become very rich, and more will be left behind.</p>` +
        `<p>He sees people struggling, working harder, simply because they cling to old ideas. They lose jobs or homes and blame technology, the economy or their boss. "Old ideas are their biggest liability. It is a liability simply because they fail to realise that while that idea was an asset yesterday, <strong>yesterday is gone.</strong>"</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `An idea that made money yesterday can cost you money today. Old ideas are liabilities.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 6 so far.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Where wealth lived, in Robert's history.`,
        lines: [`Land`, `Factories and production`, `Information`],
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on old ideas.`,
        template: `Old ideas are their biggest [[1]].`,
        blanks: [[`liability`]],
        distractors: [`asset`, `strength`],
      },
      {
        kind: `mcq`,
        prompt: `Who owns the wealth today, in Robert's view?`,
        options: [
          { text: `Whoever owns the most land`, why: `That was 300 years ago.` },
          { text: `Whoever has the most timely information` },
          { text: `Whoever owns factories`, why: `That was the industrial age.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each story to its lesson.`,
        pairs: [
          [`Western Union`, `Missing the new`],
          [`The bold student`, `Courage beats knowledge alone`],
          [`"How can I afford it?"`, `The spirit beats the lazy mind`],
          [`The boat card`, `Games are feedback`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `"Why take risks?" Robert's answer?`,
        options: [
          { text: `"To have more options."` },
          { text: `"To show off."`, why: `Not his answer.` },
          { text: `"Because safe is boring."`, why: `He said options.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `Western Union turned down Bell's patent for how many dollars? (a number)`,
        answers: [`100000`, `100,000`, `$100,000`, `$100000`],
        placeholder: `A number`,
      },
      {
        kind: `sortGroups`,
        prompt: `Old idea or current thinking?`,
        groups: [`Old idea`, `Current thinking`],
        items: [
          { text: `"One job for life will look after me."`, group: 0 },
          { text: `"How fast can I learn this?"`, group: 1 },
          { text: `"Things should stay the way they were."`, group: 0 },
          { text: `"What do people need now?"`, group: 1 },
        ],
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 6 is wrong?`,
        lines: [`The bold often get ahead of the merely smart.`, `"I can't afford it" switches your brain on.`, `Games reflect your real behaviour.`],
        bug: 1,
        fix: `"How can I afford it?" switches your brain on.`,
        explanation: `"I can't afford it" shuts it down.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's line.`,
        tiles: [`Yesterday's`, `asset`, `can`, `be`, `today's`, `liability.`],
        distractors: [`never`],
      },
      {
        kind: `mcq`,
        prompt: `What did the laid-off people Robert describes usually blame?`,
        options: [
          { text: `Themselves`, why: `That's what he says they fail to see.` },
          { text: `Technology, the economy or their boss` },
          { text: `Their parents`, why: `He listed technology, the economy and the boss.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Lazy mind or spirit?`,
        groups: [`Lazy mind`, `Spirit`],
        items: [
          { text: `"It's too much bother."`, group: 0 },
          { text: `"What would it take?"`, group: 1 },
          { text: `"I'm too tired."`, group: 0 },
          { text: `"Let's find a way."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A skilled factory worker's job is automated. Which response treats it as Robert would?`,
        options: [
          { text: `Wait for the old jobs to come back`, why: `That's clinging to yesterday.` },
          { text: `Blame the machines`, why: `That's the blame Robert describes.` },
          { text: `Ask which of his skills the new world needs, and learn the next one fast` },
        ],
        answer: 2,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: write one money idea you grew up with that might be out of date. What would replace it today?`,
    starters: [`An old money idea I grew up with:...`, `What might replace it today:...`],
  },
  deepen: {
    title: `It's fun`,
    summary: `Robert says he develops his financial IQ because it's "the fastest game and the biggest game in the world", the era where people work with their minds, not their bodies. "It's hip. It's scary. And it's fun." He'd rather be with people moving boldly forward than with those left behind.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: land was wealth 300 years ago, then factories and production, today information, timely information owning the wealth, information at the speed of light, more multimillionaires and more left behind, people clinging to old ideas and blaming technology, the economy or the boss, "old ideas are their biggest liability… yesterday is gone", the fastest and biggest game; plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 3 — pay the fee gladly instead of trying to dodge it. */
const lesson: OriginalLesson = {
  key: 'l03',
  title: `Pay It Gladly`,
  summary: `Two coworkers, same fund, same drop. One paid the fee and stayed. One tried to dodge it. Ten years later, the difference is huge.`,
  minutes: 12,
  outcomes: [
    `Compare paying the fee with dodging it`,
    `See how dodging usually costs more`,
    `Build a habit of paying the fee calmly`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Ruth and Gary, after 2008`,
      before: {
        label: `Gary dodged the fee`,
        text: `Gary sold when his fund dropped 40%, planning to buy back "when things calm down". Things calmed down only after prices had risen a long way. He bought back two years later, at a higher price than he sold.`,
      },
      after: {
        label: `Ruth paid the fee`,
        text: `Ruth felt the same fear. She wrote "this is the ticket" on a sticky note and kept investing every month. She bought more shares while they were cheap.`,
      },
      notes: [
        `Ten years on, Ruth's fund was worth roughly twice Gary's, from the same starting amount.`,
        `Gary paid the fee (the fear) anyway. He just didn't get the ride.`,
      ],
    },
    {
      kind: `reading`,
      title: `Gladly`,
      html:
        `<p>Nobody enjoys a drop. "Gladly" doesn't mean happily. It means accepting the fee as part of the deal, the way you accept a ticket price, instead of fighting it.</p>` +
        `<p>Nora's sticky-note habit, copied by Ruth: write "ticket" somewhere you'll see it when the market falls.</p>`,
    },
  ],
  apply: {
    scenario: `Ruth and Gary.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What happened when Gary tried to dodge the fee?`,
        options: [
          { text: `He avoided all losses`, why: `He bought back higher than he sold.` },
          { text: `He felt the fear anyway and bought back at a higher price` },
          { text: `He doubled his money`, why: `Ruth did better.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Ruth's sticky note.`,
        template: `This is the [[1]].`,
        blanks: [[`ticket`]],
        distractors: [`end`, `fine`],
      },
      {
        kind: `sortGroups`,
        prompt: `Paying the fee or dodging it?`,
        groups: [`Paying`, `Dodging`],
        items: [
          { text: `Investing as usual in a drop`, group: 0 },
          { text: `Selling to "buy back later"`, group: 1 },
          { text: `Accepting the fear as the price`, group: 0 },
          { text: `Waiting for things to "calm down"`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What does "pay it gladly" mean?`,
        options: [
          { text: `Enjoy drops`, why: `Nobody enjoys them.` },
          { text: `Celebrate losses`, why: `No.` },
          { text: `Accept the fee as part of the deal, instead of fighting it` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `Roughly how many times bigger was Ruth's fund than Gary's ten years later? (a number)`,
        answers: [`2`, `two`, `twice`],
        placeholder: `Number`,
      },
      {
        kind: `findBug`,
        prompt: `Gary's plan. Which line is the trap?`,
        lines: [`I'll stay invested for the long run.`, `I'll sell now and buy back when it's calm.`, `I'll keep cash for emergencies.`],
        bug: 1,
        fix: `I'll stay in and keep investing monthly.`,
        explanation: `It's usually calm only after prices have already recovered.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the outcome.`,
        pairs: [
          [`Gary`, `Paid the fear, missed the ride`],
          [`Ruth`, `Paid the fear, got the ride`],
          [`Nora`, `Wrote "ticket" in every crash`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did Ruth end up with more shares?`,
        options: [
          { text: `She kept buying monthly while prices were low` },
          { text: `She got a raise`, why: `Not the reason.` },
          { text: `She borrowed`, why: `She didn't.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the habit.`,
        tiles: [`Pay`, `the`, `fee`, `gladly`],
        distractors: [`dodge`],
      },
      {
        kind: `orderLines`,
        prompt: `Order Gary's dodge.`,
        lines: [`Fund drops 40%`, `Gary sells`, `Prices recover`, `He buys back higher`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write a "ticket" note and put it where you'll see it when markets fall (phone wallpaper, a sticky note on your laptop).`,
    starters: [`My note says...`, `I'll put it...`],
  },
  deepen: {
    title: `Selling to avoid the fee`,
    summary: `The most common way people try to dodge the fee is selling in a drop and planning to return later. It needs two good decisions: when to leave and when to come back. Studies of investor behaviour suggest most people get at least one wrong, which is why the average investor often earns less than the funds they own.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 15 (pay the price rather than trying to avoid it; those who flee often pay more). Ruth and Gary are Teyro's characters.`,
};

export default lesson;

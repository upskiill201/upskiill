import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 6 — you don't need a specific reason to save. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Save for No Reason`,
  summary: `Maya finds a savings account Nora labelled simply "For whatever". No goal, no target. It saved her life twice.`,
  minutes: 12,
  outcomes: [
    `Explain why saving without a goal is smart`,
    `See savings as protection against surprises`,
    `Start a "for whatever" fund`,
  ],
  learn: [
    {
      kind: `story`,
      title: `"For whatever"`,
      beats: [
        { speaker: `narrator`, text: `Among Nora's papers is an old savings book with a handwritten label: "For whatever."` },
        { speaker: `narrator`, text: `Maya asks Victor about it. He smiles. "She told me about that account once. People asked what she was saving for. She'd say, 'I don't know yet. That's the point.'"` },
        { speaker: `narrator`, text: `The notebook shows two withdrawals. 1979: "School closed eight months for repairs. No pay. Lived on 'whatever'." 1996: "Cancer. Seven months off. Lived on 'whatever'. Kept my shares."` },
        { speaker: `narrator`, text: `"Both times," Victor says, "she didn't have to sell a single share at a bad price. That account is why the rest of her money got to keep growing."` },
      ],
      choice: {
        prompt: `Why did Nora save without a specific goal?`,
        options: [
          { text: `She was too disorganised to pick one`, outcome: `She was very organised. This was deliberate.` },
          { text: `Because the most important thing to save for is what you can't predict`, outcome: `That's it. Eight months without pay and a cancer diagnosis weren't on any plan. The account was ready anyway.`, best: true },
          { text: `She was saving for a car`, outcome: `She drove the same car for 14 years.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Saving for the surprise`,
      html:
        `<p>Most advice says save for something: a house, a car, retirement. That's fine. But you don't need a specific reason to save. <strong>Saving for things you can't predict is one of the best reasons there is.</strong></p>` +
        `<p>Life is full of surprises: a layoff, an illness, a family emergency, or a brilliant opportunity you'd need cash to take. Savings without a label are ready for all of them.</p>` +
        `<p>They also protect your investments. Without cash, a surprise forces you to sell your shares, often at the worst moment. With cash, your long-term money gets to stay long-term.</p>`,
    },
  ],
  apply: {
    scenario: `Nora's "for whatever" account.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Nora say when asked what she was saving for?`,
        options: [
          { text: `"A house."`, why: `She already had one.` },
          { text: `"Retirement."`, why: `Not what she said.` },
          { text: `"I don't know yet. That's the point."` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order the story of Nora's account.`,
        lines: [`She opens it, labelled "For whatever"`, `1979: school closed, no pay`, `1996: cancer, seven months off`, `Her shares were never sold in a crisis`],
      },
      {
        kind: `fillBlank`,
        prompt: `Why it matters.`,
        template: `Saving for things you can't [[1]] is one of the best reasons there is.`,
        blanks: [[`predict`, `foresee`]],
        distractors: [`afford`, `buy`],
      },
      {
        kind: `sortGroups`,
        prompt: `Which surprises can a "for whatever" fund handle?`,
        groups: [`Bad surprise`, `Good surprise`],
        items: [
          { text: `A layoff`, group: 0 },
          { text: `A course that could double your pay`, group: 1 },
          { text: `A broken-down car`, group: 0 },
          { text: `A chance to move for a dream job`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `How did the account protect Nora's shares?`,
        options: [
          { text: `She never had to sell them at a bad price to pay bills` },
          { text: `It paid higher interest`, why: `It was a plain savings account.` },
          { text: `It insured them`, why: `It was cash, not insurance.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `How many months was Nora off work in 1996? (a number)`,
        answers: [`7`, `seven`],
        placeholder: `Months`,
      },
      {
        kind: `findBug`,
        prompt: `Theo's view on saving. Which line misses this lesson?`,
        lines: [`I'm saving for a car.`, `I don't save for anything else; no goal, no point.`, `I keep a little cash for repairs.`],
        bug: 1,
        fix: `I'll also save for whatever I can't predict.`,
        explanation: `The surprises you can't name are the ones that hurt most without savings.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the account to what it's for.`,
        pairs: [
          [`House fund`, `A goal you can name`],
          [`"For whatever"`, `The surprises you can't name`],
          [`Index fund`, `Decades of growth`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Without cash, what usually happens when a surprise hits an investor?`,
        options: [
          { text: `Nothing, investments cover it`, why: `Only by selling them.` },
          { text: `They're forced to sell investments, often at a bad time` },
          { text: `The bank pays for it`, why: `Not usually.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Nora's label.`,
        tiles: [`For`, `whatever`],
        distractors: [`something`, `later`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: open (or rename) a savings pot called "For whatever". Put any amount in today, even $10.`,
    starters: [`My "for whatever" pot starts with...`],
  },
  deepen: {
    title: `Savings as a hedge against surprises`,
    summary: `Saving with no goal can feel aimless. It isn't. It's a hedge against the one thing guaranteed to happen: something you didn't plan for. And it isn't only for disasters. The cash that gets you through a bad year is also the cash that lets you say yes to an unexpected good one.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 10 (you don't need a specific reason to save; saving for the unknown; savings let you avoid forced selling). Nora's account is Teyro's.`,
};

export default lesson;

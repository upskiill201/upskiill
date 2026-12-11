import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 2 · Lesson 2 — the goalpost moves; social comparison has no ceiling. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `The Moving Goalpost`,
  summary: `Maya's raise felt huge for a week. Then she noticed Sam's new flat. Why every win stops feeling like enough, and how to stop the goalpost moving.`,
  minutes: 11,
  outcomes: [
    `Explain why expectations rise as fast as income`,
    `See why comparing yourself to others is a game you can't win`,
    `Hold a goalpost still`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The goalpost that runs away`,
      html:
        `<p>When Maya started work she earned $46,000 and told herself: "At $60,000 I'll feel rich." She's now on $68,000. She doesn't feel rich. She feels like she needs $90,000.</p>` +
        `<p>That's the <strong>moving goalpost</strong>. If your expectations rise with your income, you'll never feel you have enough, however much you earn. And that's when people start taking risks to chase a target that keeps running away.</p>` +
        `<p>Comparison makes it worse. A new nurse compares herself to a senior one. The senior compares herself to a doctor. The doctor compares himself to a surgeon, the surgeon to a hospital owner, the owner to a billionaire, the billionaire to an even bigger one. <strong>The ceiling of social comparison is so high that almost nobody ever reaches it.</strong></p>` +
        `<p>The only way to win that game is not to play: decide what's enough for you and let other people's numbers be theirs.</p>`,
    },
    {
      kind: `check`,
      question: `What usually happens to people's sense of "enough" as their income rises?`,
      options: [`It stays the same`, `It rises with the income`, `It falls`],
      answer: 1,
      explanation: `The goalpost moves. That's why a raise rarely feels like enough for long.`,
    },
  ],
  apply: {
    scenario: `Maya's raise, and the goalpost.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Maya said $60,000 would make her feel rich. She's on $68,000 and doesn't. What happened?`,
        options: [
          { text: `Prices doubled overnight`, why: `Not the reason.` },
          { text: `She's bad at budgeting`, why: `It's not a budgeting problem.` },
          { text: `Her expectations rose with her income` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Order the comparison ladder, from the bottom up.`,
        lines: [`New nurse`, `Senior nurse`, `Doctor`, `Hospital owner`, `Billionaire`],
      },
      {
        kind: `fillBlank`,
        prompt: `The problem with comparison.`,
        template: `The [[1]] of social comparison is so high that almost nobody ever [[2]] it.`,
        blanks: [[`ceiling`], [`reaches`, `hits`]],
        distractors: [`floor`, `avoids`],
      },
      {
        kind: `sortGroups`,
        prompt: `Goalpost holding still, or moving?`,
        groups: [`Holding still`, `Moving`],
        items: [
          { text: `"My target is a paid-off car and $20,000 saved."`, group: 0 },
          { text: `"Now that I earn more, I need a nicer flat."`, group: 1 },
          { text: `"Sam's place is bigger. I should upgrade."`, group: 1 },
          { text: `"This is plenty for how I want to live."`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why is a moving goalpost dangerous, not just annoying?`,
        options: [
          { text: `It pushes people to take bigger risks to chase it` },
          { text: `It makes you save too much`, why: `It usually does the opposite.` },
          { text: `It isn't dangerous`, why: `Victor's mansion says otherwise.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `What did Maya earn when she started work, in dollars?`,
        answers: [`46000`, `46,000`, `$46,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's thoughts after seeing Sam's flat. Which line moves the goalpost?`,
        lines: [`My flat is warm, safe and close to work.`, `I should look for something as nice as Sam's.`, `I'm happy with my commute.`],
        bug: 1,
        fix: `Sam's place is great for Sam; mine is enough for me.`,
        explanation: `Copying someone else's level is how the goalpost runs away.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to who they compare themselves with.`,
        pairs: [
          [`Maya`, `Sam's new flat`],
          [`Victor`, `Friends with planes`],
          [`A billionaire`, `A bigger billionaire`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the only way to win the comparison game?`,
        options: [
          { text: `Earn more than everyone you know`, why: `There's always someone further up.` },
          { text: `Decide your own enough and stop playing` },
          { text: `Hide your money`, why: `It's about your expectations, not hiding.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the fix.`,
        tiles: [`Let`, `their`, `numbers`, `be`, `theirs`],
        distractors: [`mine`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write the income or savings number you once thought would make you feel rich. Have you reached it? Write one sentence that holds the goalpost still.`,
    starters: [`I once thought I'd feel rich at...`, `My goalpost from now on:...`],
  },
  deepen: {
    title: `The hidden cost of "more"`,
    summary: `Some of the most successful people in history ended in disgrace not because they were poor, but because they wanted a little more than the enormous amount they already had. When enough is never enough, people start breaking rules, cutting corners and taking risks that make no sense on paper.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 3 (moving the goalpost; social comparison with no ceiling, e.g. rookie to billionaire ladder; wanting more led wealthy people to ruin). Maya's numbers are Teyro's.`,
};

export default lesson;

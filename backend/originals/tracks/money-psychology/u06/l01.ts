import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 1 — the "optimal" plan you abandon loses to the reasonable plan you keep. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `The Plan You'll Keep`,
  summary: `Sam's found a plan that's perfect on paper: borrow to invest double while you're young. Maya's plan is boring. Then the market drops 35%.`,
  minutes: 12,
  outcomes: [
    `Explain why a plan you'll stick with beats a "perfect" one`,
    `Test any plan against a big drop`,
    `Choose reasonable over clever`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Perfect on paper`,
      beats: [
        { speaker: `narrator`, text: `Sam sends Maya a long article. "Some economists worked it out. Young people should borrow to invest twice their savings, then cut back as they age. It's mathematically optimal!"` },
        { speaker: `narrator`, text: `He's done it: $20,000 of his own, $20,000 borrowed, all in shares. Maya's plan is $300 a month into a broad fund, cash kept aside. "Yours is so slow," Sam says.` },
        { speaker: `narrator`, text: `Four months later, the market falls 35%. Sam's $40,000 is now $26,000. He still owes $20,000. His own money has shrunk from $20,000 to $6,000.` },
        { speaker: `narrator`, text: `His lender asks for more cash. He panics and sells everything at the bottom.` },
        { speaker: `narrator`, text: `Maya's fund drops too. She feels sick, checks her cash, sees she's fine, and invests her $300 as usual.` },
      ],
      choice: {
        prompt: `Whose plan was better?`,
        options: [
          { text: `Sam's: it was optimal on paper`, outcome: `Only if he could hold through a 35% drop. He couldn't. Almost nobody can with borrowed money.` },
          { text: `Maya's: it was reasonable enough to keep through the drop`, outcome: `That's it. A plan only works if you stick with it. A clever plan you abandon in a panic is the worst plan of all.`, best: true },
          { text: `Neither: both lost money`, outcome: `Both fell. Only one was knocked out.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The plan you'll stick with`,
      html:
        `<p>A spreadsheet doesn't feel fear. You do. A plan that's perfect for a robot can be terrible for a person, because the person abandons it at the worst moment.</p>` +
        `<p>So aim for a plan that's <strong>reasonable</strong>: good enough on paper, and one you can actually live with when things get scary. Over decades, the plan you keep beats the plan you quit, almost every time.</p>`,
    },
  ],
  apply: {
    scenario: `Sam's perfect plan meets a 35% drop.`,
    items: [
      {
        kind: `mcq`,
        prompt: `After the 35% drop, how much of Sam's own $20,000 was left?`,
        options: [
          { text: `About $13,000`, why: `The loan made it much worse.` },
          { text: `About $6,000` },
          { text: `All of it`, why: `No, he was borrowing.` },
        ],
        answer: 1,
        explanation: `$40,000 fell to $26,000. Minus the $20,000 he owed, $6,000 was his.`,
      },
      {
        kind: `orderLines`,
        prompt: `Order what happened to Sam.`,
        lines: [`Borrows $20,000 to invest double`, `Market falls 35%`, `Lender asks for more cash`, `Sells everything at the bottom`],
      },
      {
        kind: `fillBlank`,
        prompt: `The rule.`,
        template: `A plan only works if you [[1]] with it.`,
        blanks: [[`stick`, `stay`]],
        distractors: [`play`, `start`],
      },
      {
        kind: `sortGroups`,
        prompt: `Reasonable or "perfect on paper"?`,
        groups: [`Reasonable`, `Perfect on paper`],
        items: [
          { text: `A steady monthly amount you never stop`, group: 0 },
          { text: `Borrowing to invest double while young`, group: 1 },
          { text: `Keeping some cash even though it earns little`, group: 0 },
          { text: `Zero cash, every dollar maximised`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why do "perfect" plans often fail real people?`,
        options: [
          { text: `They're always wrong maths`, why: `The maths may be fine.` },
          { text: `They're too cheap`, why: `Not the reason.` },
          { text: `People abandon them when fear hits` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `By what percentage did the market fall in Sam's story? (a number)`,
        answers: [`35`, `35%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Sam's plan review. Which line is the real lesson he should learn?`,
        lines: [`The maths in the article was right.`, `I just got unlucky with timing.`, `I chose a plan I couldn't hold through a big drop.`],
        bug: 1,
        fix: `It wasn't just timing; my plan couldn't survive a normal drop.`,
        explanation: `Drops of 30% or more happen regularly. A plan has to survive them.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each plan to what happened.`,
        pairs: [
          [`Sam's borrowed double`, `Forced out at the bottom`],
          [`Maya's $300 a month`, `Kept going`],
          [`Nora's no-debt plan`, `Survived five crashes`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did Maya do when her fund dropped?`,
        options: [
          { text: `Checked her cash, saw she was fine, invested as usual` },
          { text: `Sold everything`, why: `That's what Sam did.` },
          { text: `Borrowed to buy more`, why: `She never borrows to invest.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the chapter's title idea.`,
        tiles: [`Reasonable`, `beats`, `perfect`],
        distractors: [`lucky`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: imagine your investments drop 35% next month. Write honestly what you'd do. If the answer is "sell", your plan needs to be more reasonable.`,
    starters: [`If my investments dropped 35%, I'd...`, `To make my plan easier to keep, I'll...`],
  },
  deepen: {
    title: `The optimal plan nobody follows`,
    summary: `Economists have argued that young savers could, in theory, borrow to invest more than they have and come out ahead over a lifetime. The maths can be neat. The trouble is the human holding the plan, who has to sit through losing most of their own money on the way. A plan that ignores how you'll feel isn't optimal. It's just incomplete.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 11 (reasonable over rational; academic case for young investors using leverage; a plan you can stick with). Sam's numbers are Teyro's.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 5 (Checkpoint) — "highly specialised; then unionise"; reviews lessons 1–4. */
const lesson: OriginalLesson = {
  key: 'l05',
  title: `Checkpoint: The Specialist's Trap`,
  summary: `Robert's educated dad became the head of the teachers' union after he was pushed out of government work. It was the hardest job he ever had. Robert says it taught him a rule about specialists. Then check yourself on lessons 1 to 4.`,
  minutes: 14,
  milestone: 'CHECKPOINT',
  outcomes: [
    `Explain "highly specialised; then unionise"`,
    `Say why specialists can be the most trapped`,
    `Bring together lessons 1 to 4`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `The more specialised, the more trapped`,
      html:
        `<p>If you insist on becoming highly specialised in your field, Robert says, make sure you're protected, because <strong>specialised skills often don't transfer.</strong></p>` +
        `<p>Had he stayed a pilot, he'd have wanted a strong pilots' union. A senior airline pilot earning $150,000 a year would struggle to find an equal job outside aviation: the skills he's paid for aren't worth as much in, say, a school. So his rule of thumb: <strong>"Highly specialised; then unionise."</strong></p>` +
        `<p>Poor dad's salary rose as he specialised, but his choices shrank. When the governor shut him out of state government, he found out how vulnerable he really was. "He never understood that the more specialised you become, the more you are trapped and dependent on that specialty." Robert takes no side between unions and owners. He just wants you to see the trade-off.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `The more specialised you become, the more trapped you can be. Know a little about a lot.`,
    },
  ],
  apply: {
    scenario: `Checkpoint: Chapter 8 so far.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's rule of thumb.`,
        template: `Highly [[1]]; then [[2]].`,
        blanks: [[`specialized`, `specialised`], [`unionize`, `unionise`]],
        distractors: [`paid`, `retire`],
      },
      {
        kind: `mcq`,
        prompt: `Why would a senior pilot struggle outside aviation, in Robert's example?`,
        options: [
          { text: `Their specialised skills don't transfer to other industries` },
          { text: `Pilots are lazy`, why: `It's about transferable skills.` },
          { text: `Airlines forbid it`, why: `It's about skills.` },
        ],
        answer: 0,
      },
      {
        kind: `mcq`,
        prompt: `What did the reporter write on her notepad?`,
        options: [
          { text: `"Best-writing author"`, why: `That was Robert's point: she wrote best-selling.` },
          { text: `"Robert Kiyosaki, best-selling author"` },
          { text: `"Sales is beneath me"`, why: `She said it, didn't write it.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each lesson to its line.`,
        pairs: [
          [`The reporter`, `Best-selling, not best-writing`],
          [`The consultant`, `One skill away from great wealth`],
          [`Rich dad`, `Know a little about a lot`],
          [`The old saying`, `Just Over Broke`],
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Which union did poor dad lead after leaving government? (one word: the ______ union)`,
        answers: [`teachers`, `teachers'`, `teacher`, `teachers union`],
        placeholder: `One word`,
      },
      {
        kind: `sortGroups`,
        prompt: `Specialist trap, or little about a lot?`,
        groups: [`Specialist trap`, `Little about a lot`],
        items: [
          { text: `Twenty years learning one machine only one company uses`, group: 0 },
          { text: `Rotating through sales, accounts and operations`, group: 1 },
          { text: `Skills worth little outside one industry`, group: 0 },
          { text: `Leadership, selling and money skills that travel`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert take a job selling copiers at Xerox?`,
        options: [
          { text: `It paid the most`, why: `He wanted the sales training.` },
          { text: `He loved copiers`, why: `He wanted to beat his shyness.` },
          { text: `To learn to sell and overcome his fear of rejection` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Which line about Chapter 8 is wrong?`,
        lines: [`Choose work for what you'll learn.`, `The more specialised you are, the safer you always are.`, `Selling is a skill most talented people lack.`],
        bug: 1,
        fix: `The more specialised you are, the more trapped you can be.`,
        explanation: `Poor dad found out how vulnerable his specialty made him.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the two dads' difference.`,
        tiles: [`Security`, `for`, `one,`, `learning`, `for`, `the`, `other.`],
        distractors: [`money`],
      },
      {
        kind: `mcq`,
        prompt: `What happened to poor dad's choices as he specialised and earned more?`,
        options: [
          { text: `They grew`, why: `His salary grew; his choices shrank.` },
          { text: `They shrank` },
          { text: `Nothing changed`, why: `They shrank.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `Robert's path, in order.`,
        lines: [`Standard Oil`, `Marine Corps`, `Xerox`, `His own company`],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. A brilliant surgeon earns a fortune but can't do anything else. What does Robert's thinking suggest?`,
        options: [
          { text: `Nothing: surgeons are always safe`, why: `Injury or change could end the income.` },
          { text: `Add skills that travel (money, selling, business), and build assets that don't depend on surgery` },
          { text: `Specialise further`, why: `That deepens the trap.` },
        ],
        answer: 1,
      },
    ],
  },
  reflect: {
    prompt: `Checkpoint money move: if your industry disappeared tomorrow, which of your skills would still earn money elsewhere? Write them, and one you'd add.`,
    starters: [`Skills that would still earn elsewhere:...`, `A skill I'd add:...`],
  },
  deepen: {
    title: `Like an injured athlete`,
    summary: `Robert compares his educated dad to a professional athlete who gets injured or grows too old to play: a once high-paying position is gone, with few skills to fall back on. That, he believes, is why poor dad sided so strongly with the unions afterwards. He realised how much one would have helped him.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6: "if you are unwilling to work to learn something new and instead insist on becoming highly specialized… make sure the company you work for is unionized", poor dad heading the teachers union, the pilot with 100,000 hours earning $150,000, skills not transferring, "highly specialized; then unionize", poor dad's salary rising while choices diminished, being locked out of government work, "the more specialized you become, the more you are trapped", taking no sides, the injured athlete; plus review of lessons 1–4. Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 5 · Lesson 6 — "Who are you making rich?": Robert at Xerox, his first corporation, and the Porsche his assets bought. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `Who Are You Making Rich?`,
  summary: `Mid-twenties, just out of the Marines, selling copiers for Xerox and earning good money. Every payslip disappointed him. Then rich dad's voice in his head asked one question, and Robert became one of the top salespeople in the company.`,
  minutes: 13,
  outcomes: [
    `Tell the story of Robert's first corporation`,
    `Explain how minding your own business made him a better employee`,
    `Ask "Who are you making rich?" about your own work`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Xerox, 1974`,
      beats: [
        { speaker: `narrator`, text: `Robert is working for Xerox, making a lot of money. But every payslip disappoints him: the deductions are huge, and the harder he works, the bigger they get. His bosses talk about promotions and raises.` },
        { speaker: `narrator`, text: `In his ear, rich dad's voice: "Who are you working for? Who are you making rich?" Years earlier, poor dad had praised climbing the corporate ladder. Rich dad had only chuckled: "Why not own the ladder?"` },
        { speaker: `narrator`, text: `In 1974, still at Xerox, Robert forms his first corporation and starts minding his own business, determined to grow his asset column.` },
      ],
      choice: {
        prompt: `What happens to Robert's work at Xerox?`,
        options: [
          { text: `He slacks off: his heart is in his own company`, outcome: `The opposite. He came in early and worked harder than ever, because every commission meant more money to invest.` },
          { text: `He works harder than ever and becomes a top-five salesman`, outcome: `By 1978 he's consistently one of the top five salespeople. "I wanted out of the employee trap so badly that I worked even harder so I could invest more."`, best: true },
          { text: `He quits straight away`, outcome: `Not yet. He kept the job and built the asset column alongside it, exactly as rich dad advised.` },
        ],
      },
    },
    {
      kind: `statement`,
      title: `Commissions into assets`,
      owner: `Robert, Xerox salesman`,
      period: `one month`,
      start: [
        { section: `income`, label: `Xerox salary and commissions`, amount: 4000 },
        { section: `expenses`, label: `Deductions and taxes`, amount: 1400 },
        { section: `expenses`, label: `Living costs`, amount: 1600 },
      ],
      moves: [
        {
          prompt: `Hawaii's property market is about to boom. Where do the commissions go?`,
          options: [
            { text: `Into real estate, through his own corporation`, changes: [{ section: `assets`, label: `Real estate (his corporation)`, amount: 60000 }, { section: `liabilities`, label: `Property loans`, amount: 45000 }, { section: `income`, label: `Rental cash flow`, amount: 800, passive: true }], note: `Each dollar in the asset column becomes "a great employee, working hard to make more employees".`, best: true },
            { text: `A nicer lifestyle to match the promotion`, changes: [{ section: `expenses`, label: `Living costs`, amount: 1000 }], note: `His colleagues assumed that's what he was doing. He wasn't.` },
          ],
        },
        {
          prompt: `Less than three years later, the corporation earns more than Xerox pays him. He wants a Porsche. Who buys it?`,
          options: [
            { text: `His corporation, from the properties' cash flow`, changes: [{ section: `income`, label: `Rental cash flow`, amount: 3500, passive: true }, { section: `expenses`, label: `Porsche (paid by the corporation)`, amount: 900 }], note: `"Soon the cash flow from my properties was so strong that my company bought me my first Porsche." His colleagues thought he was spending his commissions.`, best: true },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `Who are you making rich?`,
    items: [
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's question.`,
        tiles: [`Who`, `are`, `you`, `making`, `rich?`],
        distractors: [`paying`],
      },
      {
        kind: `mcq`,
        prompt: `Poor dad praised climbing the corporate ladder. What did rich dad say?`,
        options: [
          { text: `"Climb faster."`, why: `He chuckled and asked something else.` },
          { text: `"Why not own the ladder?"` },
          { text: `"Ladders are dangerous."`, why: `Not his line.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `In what year did Robert form his first corporation? (a number)`,
        answers: [`1974`],
        placeholder: `Year`,
      },
      {
        kind: `mcq`,
        prompt: `Why did Robert work harder at Xerox after starting his corporation?`,
        options: [
          { text: `More commissions meant more money to invest` },
          { text: `He wanted the promotion`, why: `He wanted out of the employee trap.` },
          { text: `His boss threatened him`, why: `He had a purpose of his own.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's dollars.`,
        template: `Each dollar in my asset column was a great [[1]], working hard to make more [[2]].`,
        blanks: [[`employee`], [`employees`]],
        distractors: [`expense`, `debts`],
      },
      {
        kind: `orderLines`,
        prompt: `Robert's Xerox years, in order.`,
        lines: [`Disappointed by his payslips`, `Forms his first corporation`, `Works harder to invest more`, `Top five salesman`, `Corporation earns more than Xerox`, `Corporation buys the Porsche`],
      },
      {
        kind: `findBug`,
        prompt: `A colleague's theory about Robert's Porsche. Which line is wrong?`,
        lines: [`Robert sold a lot of copiers.`, `He spent his commissions on the car.`, `He invested his commissions in property.`],
        bug: 1,
        fix: `His corporation's property cash flow paid for the car.`,
        explanation: `His colleagues thought he spent his commissions. He invested them.`,
      },
      {
        kind: `sortGroups`,
        prompt: `Making someone else rich, or yourself?`,
        groups: [`Someone else`, `Yourself`],
        items: [
          { text: `Overtime spent on a bigger lifestyle`, group: 0 },
          { text: `Commissions into property you own`, group: 1 },
          { text: `Waiting for the next promotion`, group: 0 },
          { text: `An asset column in your own company`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `How long did it take before Robert's corporation earned more than Xerox paid him?`,
        options: [
          { text: `About ten years`, why: `Less than three.` },
          { text: `One month`, why: `Less than three years.` },
          { text: `Less than three years` },
        ],
        answer: 2,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each line to who said or did it.`,
        pairs: [
          [`"Work your way up the ladder."`, `Poor dad`],
          [`"Why not own the ladder?"`, `Rich dad`],
          [`Top five salesman by 1978`, `Robert`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: answer rich dad's question honestly. Who is your work making rich right now? Then write one way your extra effort could start building your own asset column.`,
    starters: [`My work is making ... rich`, `One way my extra effort could build my own column:...`],
  },
  deepen: {
    title: `A docile cow`,
    summary: `Robert says poor dad didn't understand that, by relying only on a paycheck from a corporate employer, Robert would be "a docile cow ready for milking". It wasn't until his mid-twenties that rich dad's advice really clicked. If rich dad hadn't kept reminding him, he says, he'd probably have followed his educated dad's path.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 4: "work your way up the corporate ladder" vs "why not own the ladder?", "a docile cow ready for milking", Robert at Xerox in his mid-twenties disappointed by deductions, "who are you working for? who are you making rich?", forming his first corporation in 1974, working harder to invest more, top five salesperson by 1978, Hawaii set to boom, in less than three years earning more in his real estate corporation than at Xerox, "my company bought me my first Porsche", colleagues thinking he spent commissions, "each dollar in my asset column was a great employee". The statement numbers are our illustration. Retold in our own words.`,
};

export default lesson;

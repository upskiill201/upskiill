import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 8 — Mrs. Martin's comic books and the boys' first money that worked while they weren't there. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Seeing What Others Miss`,
  summary: `No pay means no comic books. Then, on a Saturday like any other, Robert sees Mrs. Martin do something to a comic she's never done before. Most people would walk past it. He doesn't.`,
  minutes: 13,
  outcomes: [
    `Explain how working for free forced the boys to spot an opportunity`,
    `See passive income appear on a statement for the first time`,
    `Look for opportunity in everyday "waste"`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Half a cover`,
      beats: [
        { speaker: `narrator`, text: `Rich dad's parting words: "The sooner you forget about needing a paycheck, the easier your adult life will be. Keep using your brain, work for free, and soon your mind will show you ways of making money far beyond what I could ever pay you."` },
        { speaker: `narrator`, text: `Two Saturdays later, Robert gazes at the comic stand. No dimes, no comics. Then he sees Mrs. Martin cut a comic's front cover in half, keep the top half, and drop the rest into a big cardboard box.` },
        { speaker: `narrator`, text: `"I throw them away," she says. "The distributor gives me credit for the top halves when he brings the new ones. He's coming in an hour."` },
      ],
      choice: {
        prompt: `What does Robert do?`,
        options: [
          { text: `Ask if he can take a few home to read`, outcome: `Close, but bigger. He and Mike waited the hour and asked the distributor for all of them.` },
          { text: `Wait for the distributor and ask for the whole box`, outcome: `That's what they did. "You can have them if you work for this store and don't resell them." They had their raw material, for free.`, best: true },
          { text: `Nothing: they're rubbish`, outcome: `That's what everyone else saw. Rich dad said most people never see opportunities because they're only looking for money and security.` },
        ],
      },
    },
    {
      kind: `statement`,
      title: `The comic-book library`,
      owner: `Robert and Mike, age 9`,
      period: `one week`,
      start: [],
      moves: [
        {
          prompt: `They can't sell the comics. So they open a library in Mike's basement: 10 cents to get in, read as many as you like, 2:30 to 4:30 every school day. Who runs the door?`,
          options: [
            { text: `Hire Mike's sister, who loves to study, as head librarian for $1 a week`, changes: [{ section: `income`, label: `Library admissions`, amount: 9.5, passive: true }, { section: `expenses`, label: `Librarian's pay`, amount: 1 }], note: `They averaged $9.50 a week for three months. And look: "Money working for you" isn't $0 any more. The library earned while they were somewhere else.`, best: true },
            { text: `Run it themselves every afternoon`, changes: [{ section: `income`, label: `Library admissions`, amount: 9.5 }], note: `More money for them, but now it's another job: no boys, no library. They chose to hire her, so the money came in even when they weren't there.` },
          ],
        },
        {
          prompt: `Rich dad said what he'd given them was worth far more than pay. Look at the two top numbers. What changed?`,
          options: [
            { text: `For the first time, money is coming in that doesn't need their hours`, changes: [], note: `That's lesson 1 done. "By starting our own business, we were in control of our own finances, not dependent on an employer. Our money worked for us."`, best: true },
            { text: `They earn more than at the store`, changes: [], note: `True, but that's not the point. The point is where the money comes from: an asset, not their time.` },
          ],
        },
      ],
    },
  ],
  apply: {
    scenario: `The comic books, and the opportunities most people miss.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Mrs. Martin do with the unsold comics?`,
        options: [
          { text: `Sold them cheap`, why: `She threw them away.` },
          { text: `Cut the covers in half, kept the tops for credit, and threw the rest away` },
          { text: `Gave them to the boys`, why: `The distributor did that, with conditions.` },
        ],
        answer: 1,
      },
      {
        kind: `orderLines`,
        prompt: `How the library happened.`,
        lines: [`Working for no pay`, `Noticing the comics thrown away`, `Asking the distributor`, `Opening the basement library`, `Hiring Mike's sister`],
      },
      {
        kind: `fillBlank`,
        prompt: `The library's numbers.`,
        template: `Admission was [[1]] cents, and the boys averaged $9.50 a [[2]].`,
        blanks: [[`10`, `ten`], [`week`]],
        distractors: [`25`, `day`],
      },
      {
        kind: `sortGroups`,
        prompt: `Working for money, or money working for you?`,
        groups: [`Working for money`, `Money working for you`],
        items: [
          { text: `Dusting cans for 10 cents an hour`, group: 0 },
          { text: `Library admissions with the sister at the door`, group: 1 },
          { text: `Overtime shifts`, group: 0 },
          { text: `Income that arrives while you're elsewhere`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did hiring Mike's sister matter so much?`,
        options: [
          { text: `She was cheaper than they were`, why: `It's about where they were, not the cost.` },
          { text: `She was a better reader`, why: `She rarely read them: she was always studying.` },
          { text: `The business earned even when the boys weren't there` },
        ],
        answer: 2,
      },
      {
        kind: `typeAnswer`,
        prompt: `What did the boys promise the distributor they would never do with the comics? (one word)`,
        answers: [`resell`, `sell`, `resell them`, `sell them`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Your plan to spot opportunities. Which line is how most people miss them?`,
        lines: [`Notice what businesses throw away or give away.`, `Only look at listings that promise a quick paycheck.`, `Ask "Who would pay for this, and how could it run without me?"`],
        bug: 1,
        fix: `Look at problems and waste, not just at job ads.`,
        explanation: `"Most people never see these opportunities because they're looking for money and security, so that's all they get."`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build rich dad's promise.`,
        tiles: [`You`, `will`, `see`, `things`, `other`, `people`, `never`, `see.`],
        distractors: [`buy`],
      },
      {
        kind: `mcq`,
        prompt: `A café near you throws out unsold bread every night. Which idea is most like the comic library?`,
        options: [
          { text: `Ask for it, then set up a stall someone else runs, selling it cheap the next morning` },
          { text: `Get a job at the café`, why: `That's working for money again.` },
          { text: `Complain about food waste online`, why: `That spots the problem but builds nothing.` },
        ],
        answer: 0,
        explanation: `Free raw material, a simple business, and someone else running it: the same three pieces as the library. Check what's allowed first, as the boys did with the distributor.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each part of the library to its lesson.`,
        pairs: [
          [`Free comics`, `Opportunity others threw away`],
          [`Mike's sister at the door`, `Money working without you`],
          [`The no-resale deal`, `Keep your agreements`],
          [`Closing after the fight`, `Businesses end; learning stays`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: walk around today and write down three things people or businesses throw away, give away or ignore. For one of them, write who might pay for it.`,
    starters: [`Three things I saw thrown away or ignored:...`, `Who might pay for one of them:...`],
  },
  deepen: {
    title: `How the library ended`,
    summary: `They tried opening a branch, but couldn't find anyone as trustworthy as Mike's sister: their first lesson in how hard good staff are to find. Three months in, bullies from another neighbourhood pushed in and started a fight, and rich dad suggested they close. He wasn't disappointed. The boys had learned lesson 1 so well that he had new things to teach them.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 1: "Seeing What Others Miss" — "the sooner you forget about needing a paycheck", Mrs. Martin cutting comic covers for distributor credit, the no-resale condition, the basement library (10 cents, 2:30–4:30, Mike's sister as librarian at $1 a week), $9.50 a week over three months, failed branch, closing after a fight, "our money worked for us". The café question is our own scenario. Retold in our own words.`,
};

export default lesson;

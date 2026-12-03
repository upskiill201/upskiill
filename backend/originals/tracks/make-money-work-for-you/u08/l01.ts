import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 1 — the Singapore reporter: best-selling, not best-writing. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `Best-Selling, Not Best-Writing`,
  summary: `Singapore, a hotel lobby. A talented young reporter interviews Robert and admits she dreams of being a best-selling author. Her novels are excellent; nothing happens. Robert gives her one piece of advice. She packs her bag and walks out.`,
  minutes: 12,
  outcomes: [
    `Tell the story of the Singapore reporter`,
    `Explain the difference between best-writing and best-selling`,
    `Name the skill most talented people are missing`,
  ],
  learn: [
    {
      kind: `story`,
      title: `A hotel lobby in Singapore`,
      beats: [
        { speaker: `narrator`, text: `The reporter has a tough, clear style; Robert has read her articles and is impressed. "Someday I'd like to be a best-selling author like you," she says. "Everyone says my novels are excellent, but nothing happens. So I keep my job at the paper. Any suggestions?"` },
        { speaker: `narrator`, text: `"A friend of mine here runs a school that trains people to sell," says Robert. "I think one of his courses would help your career a lot."` },
        { speaker: `narrator`, text: `She stiffens. "I have a master's degree in English literature. Why would I go to school to learn to be a salesperson? I hate salespeople. All they want is money."` },
      ],
      choice: {
        prompt: `She's packing her briefcase. Robert points at her notepad. What has she written there?`,
        options: [
          { text: `"Robert Kiyosaki, best-selling author"`, outcome: `"It says best-selling author, not best-writing author," Robert said quietly. "I am a terrible writer. You are a great writer. I went to sales school. You have a master's degree. Put them together and you get a best-selling author and a best-writing author."`, best: true },
          { text: `"Robert Kiyosaki, great writer"`, outcome: `No. She'd written "best-selling author", and that was his whole point: selling, not writing.` },
          { text: `"Robert Kiyosaki, rich man"`, outcome: `No. Her notes said "best-selling author", which is exactly what he pointed at.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `She stormed out`,
      html:
        `<p>Anger flared in her eyes. "I'll never stoop so low as to learn how to sell. People like you have no business writing. I'm a professionally trained writer and you're a salesman. It's not fair." She hurried out into the humid Singapore morning. (She did give him a fair write-up the next day.)</p>` +
        `<p>The world is full of smart, talented, educated people, Robert says. A young mechanic fixed his car in minutes just by listening to the engine. Yet he's constantly shocked at how little talented people earn.</p>` +
        `<p>Her problem wasn't talent. It was one missing skill.</p>`,
    },
  ],
  apply: {
    scenario: `Best-selling, not best-writing.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Robert suggest the reporter do?`,
        options: [
          { text: `Take a sales-training course` },
          { text: `Get a master's degree`, why: `She already had one.` },
          { text: `Quit writing`, why: `He wanted her to add a skill.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's point.`,
        template: `It says best-[[1]] author, not best-[[2]] author.`,
        blanks: [[`selling`], [`writing`]],
        distractors: [`reading`, `paid`],
      },
      {
        kind: `mcq`,
        prompt: `How did Robert describe his own writing?`,
        options: [
          { text: `Brilliant`, why: `He said terrible.` },
          { text: `Terrible` },
          { text: `Average`, why: `He said terrible.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `What degree did the reporter have? (a master's in English ______)`,
        answers: [`literature`],
        placeholder: `One word`,
      },
      {
        kind: `sortGroups`,
        prompt: `The reporter's skills, or the skill she was missing?`,
        groups: [`She had it`, `She was missing it`],
        items: [
          { text: `A tough, clear writing style`, group: 0 },
          { text: `Selling her work`, group: 1 },
          { text: `A master's degree`, group: 0 },
          { text: `Marketing herself`, group: 1 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build what Robert said made a best-seller.`,
        tiles: [`Put`, `writing`, `and`, `selling`, `together.`],
        distractors: [`apart.`],
      },
      {
        kind: `findBug`,
        prompt: `A talented designer explains why she's broke. Which line is the reporter's mistake?`,
        lines: [`My work is good, and clients say so.`, `Selling is beneath a real designer.`, `I should learn to market myself.`],
        bug: 1,
        fix: `Selling is how good work finds people.`,
        explanation: `The reporter called selling "stooping low", and stayed stuck.`,
      },
      {
        kind: `mcq`,
        prompt: `What surprised Robert about the young mechanic?`,
        options: [
          { text: `He overcharged`, why: `He was talented and fast.` },
          { text: `He refused to help`, why: `He fixed it in minutes.` },
          { text: `He diagnosed the car in minutes by listening` },
        ],
        answer: 2,
        explanation: `Talent is everywhere. Robert is shocked by how little talented people earn.`,
      },
      {
        kind: `orderLines`,
        prompt: `The interview, in order.`,
        lines: [`She shares her dream`, `Robert suggests a sales course`, `She's offended`, `He points at her notes`, `She storms out`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their strength.`,
        pairs: [
          [`The reporter`, `Great writer`],
          [`Robert`, `Trained salesman`],
          [`The mechanic`, `Diagnosis by ear`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: what's your "writing", the thing you're genuinely good at? And what's your "selling", the skill that would let people find and pay for it? Write both.`,
    starters: [`What I'm genuinely good at:...`, `The skill that would get it seen and paid for:...`],
  },
  deepen: {
    title: `A controversial title`,
    summary: `Robert practised what he preached. A publisher wanted to call his first book "The Economics of Education". He said that would sell two copies: one to his family and one to his best friend, who'd both expect it free. He chose a deliberately provocative title instead, got onto TV and radio, and "the book sold and sold".`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6: the Singapore newspaper interview (sharing the platform with Zig Ziglar), her excellent novels with nothing happening, the sales-training suggestion, her master's in English literature and "I hate salespeople", the notepad "best-selling author, not best-writing author", "I am a terrible writer", her storming out and fair write-up, the young mechanic, talented people earning little, the first book's title vs "The Economics of Education". Retold in our own words.`,
};

export default lesson;

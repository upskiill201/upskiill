import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 2 — bold beats smart: self-doubt holds people back more than lack of information. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Bold Beats Smart`,
  summary: `Robert has taught thousands of people since 1984. He says the thing that holds nearly all of them back isn't a lack of information. It's something he saw in himself in Vietnam, and in his best students every day.`,
  minutes: 11,
  outcomes: [
    `Explain why Robert says the bold get ahead`,
    `Name what holds most people back`,
    `Answer "Why take risks?" in Robert's words`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two kinds of student`,
      before: {
        label: `Smart but frozen`,
        text: `Knows the answer. Has the information. Doesn't act, because self-doubt is louder than the knowledge. "It broke my heart to see students know the answers, yet lack the courage to act."`,
      },
      after: {
        label: `Bold`,
        text: `Has the same knowledge, plus the nerve to use it. Lets their genius turn fear into power. "Often in the real world, it's not the smart who get ahead, but the bold."`,
      },
      notes: [
        `Robert: we all have a brave, daring character inside, and a flip side that would beg on its knees if needed. After a year flying in Vietnam, he knew both of his. "One is not better than the other."`,
        `Your financial genius needs technical knowledge and courage. If fear is too strong, the genius is suppressed.`,
      ],
    },
    {
      kind: `reading`,
      title: `"Why take risks?"`,
      html:
        `<p>Students ask Robert: "Why take risks?" "Why bother developing my financial IQ?" "Why become financially literate?"</p>` +
        `<p>His answer: <strong>"Just to have more options."</strong></p>` +
        `<p>Once we leave school, most of us know grades and degrees aren't what count most. People call the missing ingredient guts, nerve, audacity, daring, tenacity. Whatever it's called, Robert says it decides your future far more than school grades do.</p>`,
    },
  ],
  apply: {
    scenario: `Bold vs smart.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `Robert's line.`,
        template: `Often in the real world, it's not the [[1]] who get ahead, but the [[2]].`,
        blanks: [[`smart`], [`bold`]],
        distractors: [`rich`, `lucky`],
      },
      {
        kind: `mcq`,
        prompt: `What does Robert say holds most people back?`,
        options: [
          { text: `Lack of information`, why: `He said it's not so much that.` },
          { text: `Some degree of self-doubt` },
          { text: `Lack of money`, why: `He said self-doubt.` },
        ],
        answer: 1,
      },
      {
        kind: `mcq`,
        prompt: `"Why take risks?" What's Robert's answer?`,
        options: [
          { text: `"Just to have more options."` },
          { text: `"To get rich quick."`, why: `He's against get-rich-quick.` },
          { text: `"Because everyone does."`, why: `Not his answer.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Smart but frozen, or bold?`,
        groups: [`Smart but frozen`, `Bold`],
        items: [
          { text: `Knows the deal is good but waits "to be sure" forever`, group: 0 },
          { text: `Does the homework, then makes the offer`, group: 1 },
          { text: `Reads ten books, never buys a single asset`, group: 0 },
          { text: `Starts small and learns from mistakes`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Since what year had Robert been teaching professionally? (a number)`,
        answers: [`1984`],
        placeholder: `Year`,
      },
      {
        kind: `findBug`,
        prompt: `Sara's thinking about her first investment. Which line is self-doubt winning?`,
        lines: [`I've checked the numbers twice and they work.`, `But who am I to do this? I'll wait until I'm smarter.`, `I'll start with a small amount.`],
        bug: 1,
        fix: `I've done the work; I'll act on it.`,
        explanation: `She has the knowledge. The missing piece is courage.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reason to develop financial IQ.`,
        tiles: [`Just`, `to`, `have`, `more`, `options.`],
        distractors: [`money.`],
      },
      {
        kind: `mcq`,
        prompt: `What did Robert learn about himself after a year in Vietnam?`,
        options: [
          { text: `That he was fearless`, why: `He found both characters in himself.` },
          { text: `That he hated flying`, why: `He loved flying.` },
          { text: `That he had both a brave side and a side that would beg, and neither is better` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Turning fear into power, Robert's way.`,
        lines: [`Learn the technical knowledge`, `Feel the fear`, `Act anyway`, `Let genius turn fear into power`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each ingredient to what it gives you.`,
        pairs: [
          [`Technical knowledge`, `Knowing what to do`],
          [`Courage`, `Actually doing it`],
          [`Both together`, `Financial genius`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one money move you already know you should make but haven't. What's the self-doubt sentence that stops you? Write a bold answer to it.`,
    starters: [`The move I know I should make:...`, `The doubt that stops me:...`, `My bold answer:...`],
  },
  deepen: {
    title: `Some love it, some are terrified`,
    summary: `In his classes, Robert urges students to take risks, be bold, and let their genius convert fear into power. "It works for some and just terrifies others." For most people, he says, when it comes to money they'd rather play it safe. Chapter 9 is entirely about that fear, and how winners handle it.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: teaching since 1984, self-doubt as what holds people back, the missing ingredient called guts, chutzpah, audacity, daring, tenacity, the brave character and the one who would beg, a year in Vietnam as a Marine pilot, "it broke my heart to see students know the answers, yet lack the courage to act", "often in the real world, it's not the smart who get ahead, but the bold", technical knowledge plus courage, "why take risks?… just to have more options". Retold in our own words.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 4 — Just Over Broke: the hamster wheel and "due for a promotion in three months". */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `Just Over Broke`,
  summary: `There's an old saying that JOB stands for "Just Over Broke". Robert says it applies to millions of people, running hard on a wheel that goes nowhere. He has one question for all of them.`,
  minutes: 12,
  outcomes: [
    `Explain "Just Over Broke" and the hamster wheel`,
    `Spot the "promotion in three months" trap`,
    `Ask Robert's question about your own work`,
  ],
  learn: [
    {
      kind: `myth`,
      statements: [
        { text: `A secure job is the safest path for everyone.`, isFact: false, explain: `Robert says most workers focus on pay and benefits that reward them in the short term but are often disastrous in the long run.` },
        { text: `"Workers work hard enough to not be fired, and owners pay just enough so workers won't quit."`, isFact: true, explain: `A management line Robert calls horrible, and says has some truth to it when you look at pay scales.` },
        { text: `Young people should choose work for what they'll learn more than what they'll earn.`, isFact: true, explain: `Robert's advice: look down the road at the skills you want before choosing a profession, and before getting trapped in the Rat Race.` },
        { text: `The next promotion will finally fix things.`, isFact: false, explain: `Poor dad looked forward to his raise every year, and every year he was disappointed. So he went back to school for another raise.` },
      ],
    },
    {
      kind: `reading`,
      title: `The hamster wheel`,
      html:
        `<p>Once people are trapped in a lifetime of paying bills, Robert says, they're like hamsters on a wheel. Little legs spinning furiously, the wheel spinning furiously, and tomorrow morning they're still in the same cage.</p>` +
        `<p>In the film <em>Jerry Maguire</em>, a fired agent asks his whole office: "Who wants to come with me?" Silence. One woman speaks: "I'd like to, but I'm due for a promotion in three months." Robert calls it the most truthful line in the film: the kind of statement that keeps people busy, paying bills.</p>` +
        `<p>His question for everyone: <strong>"Where is this daily activity taking you?"</strong></p>`,
    },
  ],
  apply: {
    scenario: `Just over broke.`,
    items: [
      {
        kind: `fillBlank`,
        prompt: `The old saying.`,
        template: `JOB stands for "Just [[1]] [[2]]".`,
        blanks: [[`over`], [`broke`]],
        distractors: [`under`, `rich`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's question.`,
        tiles: [`Where`, `is`, `this`, `daily`, `activity`, `taking`, `you?`],
        distractors: [`paying`],
      },
      {
        kind: `mcq`,
        prompt: `What did the woman in Jerry Maguire say?`,
        options: [
          { text: `"I'd like to, but I'm due for a promotion in three months."` },
          { text: `"Show me the money."`, why: `That's the famous line, not the one Robert chose.` },
          { text: `"I quit."`, why: `She stayed.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `On the wheel, or stepping off?`,
        groups: [`On the wheel`, `Stepping off`],
        items: [
          { text: `"Just one more promotion."`, group: 0 },
          { text: `"What skill will this year teach me?"`, group: 1 },
          { text: `Another certificate for another small raise`, group: 0 },
          { text: `A second job that teaches a second skill`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What did poor dad do each year when his raise disappointed him?`,
        options: [
          { text: `Started investing`, why: `He went back to school.` },
          { text: `Went back to school for more qualifications, for another raise` },
          { text: `Quit his job`, why: `He stayed and studied more.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `What animal does Robert compare bill-paying workers to? (one word)`,
        answers: [`hamster`, `hamsters`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Maya thinks about her future. Which line is the wheel talking?`,
        lines: [`Where will this job have taken me in five years?`, `I'll stay; I'm due for a raise soon.`, `What skill do I need next, and where can I learn it?`],
        bug: 1,
        fix: `What will this year teach me?`,
        explanation: `"Due for a raise soon" is the Jerry Maguire line: the reason people stay on the wheel.`,
      },
      {
        kind: `mcq`,
        prompt: `What does Robert recommend young people choose work for?`,
        options: [
          { text: `The best benefits`, why: `He said what they'll learn.` },
          { text: `The highest starting pay`, why: `He said learning over earning.` },
          { text: `What they will learn, more than what they will earn` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `The wheel, as Robert describes it.`,
        lines: [`Get a secure job`, `Pay the bills`, `Wait for the raise`, `Be disappointed`, `Study for the next raise`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each saying to its meaning.`,
        pairs: [
          [`Just Over Broke`, `Living paycheck to paycheck`],
          [`The hamster wheel`, `Running hard, going nowhere`],
          [`Due for a promotion`, `The reason to stay stuck`],
          [`Work to learn`, `The way off the wheel`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: answer Robert's question in writing. Where is your daily activity taking you in five years, if nothing changes? Is that where you want to go?`,
    starters: [`If nothing changes, in five years I'll be...`, `Is that where I want to be?...`],
  },
  deepen: {
    title: `Life is like the gym`,
    summary: `When Robert suggests a second job to learn a second skill, people say "too much hassle" or "I only do what I'm interested in". His answer: "I'm not interested in going to the gym, but I go because I want to feel better." And: "The most painful part is deciding to go. Once you get past that, it's easy."`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6: "Job is an acronym for 'Just Over Broke'", "workers work hard enough to not be fired, and owners pay just enough so that workers won't quit", short-term pay and benefits disastrous in the long run, "seek work for what they will learn, more than what they will earn", the hamster wheel, Jerry Maguire ("I'm due for a promotion in three months"), poor dad's annual disappointment and going back to school, "where is this daily activity taking you?", the gym analogy ("the most painful part is deciding to go"). Retold in our own words.`,
};

export default lesson;

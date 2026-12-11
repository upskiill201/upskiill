import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 9 — losses and failures are part of how big results happen. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Losing Is Part of It`,
  summary: `Theo's first year in sales: 200 calls, 190 nos, 10 yeses, and two of those yeses paid for the year. Losing a lot is how winning works.`,
  minutes: 11,
  outcomes: [
    `See failure as a normal part of how tails work`,
    `Apply tail thinking to careers, not just investing`,
    `Keep going through a run of misses`,
  ],
  learn: [
    {
      kind: `reading`,
      title: `Theo's 190 nos`,
      html:
        `<p>Theo calls Maya, miserable. "I've made 200 calls this year. 190 said no. I'm terrible at this."</p>` +
        `<p>Maya opens the notebook to Nora's list of forty. "How many of the ten yeses were big?"</p>` +
        `<p>"Two," Theo says. "A hospital and a school district. They're most of my commission."</p>` +
        `<p>"So you're Nora," Maya says. "Most of your calls don't matter. A few carry the whole year. The only way to find the two big ones was to make the other 198."</p>` +
        `<p>Careers, businesses and investing all work this way. If you expect most things to work, every miss feels like failure. If you expect most things not to, you keep going long enough to catch the tails.</p>`,
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `A lot of things going wrong is normal. The few that go right do most of the work, as long as you're still there when they arrive.`,
    },
  ],
  apply: {
    scenario: `Theo's year of nos.`,
    items: [
      {
        kind: `typeAnswer`,
        prompt: `How many of Theo's 200 calls said no? (a number)`,
        answers: [`190`],
        placeholder: `Number`,
      },
      {
        kind: `mcq`,
        prompt: `What's the tail in Theo's year?`,
        options: [
          { text: `The 190 nos`, why: `Those are the ordinary misses.` },
          { text: `The two big yeses that made most of his commission` },
          { text: `His monthly target`, why: `Not a tail.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Maya's point.`,
        template: `The only way to find the two big ones was to make the other [[1]].`,
        blanks: [[`198`, `one hundred ninety-eight`]],
        distractors: [`10`, `2`],
      },
      {
        kind: `sortGroups`,
        prompt: `Tail thinking or "every miss is failure" thinking?`,
        groups: [`Tail thinking`, `Every miss is failure`],
        items: [
          { text: `"Most calls won't land. That's the job."`, group: 0 },
          { text: `"Ten nos in a row, I should quit."`, group: 1 },
          { text: `"A few clients will carry the year."`, group: 0 },
          { text: `"If it doesn't work every time, I'm bad at it."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Where else does tail thinking apply?`,
        options: [
          { text: `Only to shares`, why: `It applies far wider.` },
          { text: `Nowhere real`, why: `Theo's sales year is real.` },
          { text: `Careers, businesses and creative work too` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Theo's thoughts. Which line would make him miss the tails?`,
        lines: [`Two clients made most of my year.`, `I'll quit and find a job with no rejection.`, `Most calls are just the cost of finding the big ones.`],
        bug: 1,
        fix: `I'll keep calling; the big ones are in there.`,
        explanation: `Quitting after the misses means never being there for the hits.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the misses to the hits they pay for.`,
        pairs: [
          [`190 sales nos`, `Two big clients`],
          [`Nora's twelve crosses`, `Her three stars`],
          [`A studio's flops`, `A few blockbusters`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What's the condition for tails to work for you?`,
        options: [
          { text: `You're still there when the big ones arrive` },
          { text: `You never make a mistake`, why: `Mistakes are expected.` },
          { text: `You know which ones will win`, why: `Nobody does.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the reminder.`,
        tiles: [`Losing`, `a`, `lot`, `is`, `normal`],
        distractors: [`rare`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how tails work over time.`,
        lines: [`Try lots of things`, `Most don't work`, `A few work hugely`, `The few pay for the rest`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: where in your work or money life are you counting misses instead of the pile? Write one place to keep going.`,
    starters: [`I've been counting misses in...`, `I'll keep going by...`],
  },
  deepen: {
    title: `Your career has tails too`,
    summary: `A handful of moments usually shape a career: one manager who backs you, one project that gets noticed, one client who refers ten more. You can't know in advance which ones they'll be. You can only show up for enough of them, and not quit after the ordinary misses in between.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 6 (tails apply to careers and business; failure is normal; long tails drive outcomes). Theo's year is Teyro's.`,
};

export default lesson;

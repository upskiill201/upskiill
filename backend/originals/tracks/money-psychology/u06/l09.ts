import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 9 — the money world itself keeps changing; old rules can expire. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Old Rules, New World`,
  summary: `Ray's dad had money rules that worked perfectly in 1975. Some still work. Some would be terrible today. How do you tell which?`,
  minutes: 11,
  outcomes: [
    `Spot money rules that depended on a world that's gone`,
    `Keep the rules that rest on human nature`,
    `Update your own rules without throwing out the good ones`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Grandpa Collins's rules (1975)`,
      text: `Stay at one company for life and they'll look after you. The pension will cover retirement. Buy a house, it's the safest thing. Never borrow for things you can't afford. Keep some cash under the mattress. Spend less than you earn.`,
      hotspots: [
        { phrase: `Stay at one company for life and they'll look after you`, note: `Expired. Most people now change jobs many times, and few companies promise lifelong care.` },
        { phrase: `The pension will cover retirement`, note: `Expired for most. Today most people must save and invest for themselves; plans like the 401(k) only appeared in 1978.` },
        { phrase: `Buy a house, it's the safest thing`, note: `Depends on the time and place. Ray learned in 2009 that it isn't always safe.` },
        { phrase: `Never borrow for things you can't afford`, note: `Still true. Built on human nature, not on 1975.` },
        { phrase: `Spend less than you earn`, note: `Timeless.` },
      ],
    },
    {
      kind: `reading`,
      title: `Which rules expire?`,
      html:
        `<p>The money world keeps changing: how we retire, how we invest, what jobs look like, what's even possible to buy. Rules that depended on how the world worked at one time can quietly expire.</p>` +
        `<p>The rules that last are the ones built on people: spend less than you earn, don't borrow what you can't repay, don't panic. Keep those. Question the rest.</p>`,
    },
  ],
  apply: {
    scenario: `Grandpa's rules, today.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Expired, or still true?`,
        groups: [`Expired for most people`, `Still true`],
        items: [
          { text: `"The pension will cover retirement."`, group: 0 },
          { text: `"Spend less than you earn."`, group: 1 },
          { text: `"Stay at one company for life."`, group: 0 },
          { text: `"Never borrow for things you can't afford."`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Which kind of rule tends to last?`,
        options: [
          { text: `Rules about a specific industry`, why: `Industries change.` },
          { text: `Rules built on human nature` },
          { text: `Rules from the newest book`, why: `New doesn't mean lasting.` },
        ],
        answer: 1,
      },
      {
        kind: `typeAnswer`,
        prompt: `In what year did the 401(k) appear?`,
        answers: [`1978`],
        placeholder: `Year`,
      },
      {
        kind: `fillBlank`,
        prompt: `The test.`,
        template: `Keep rules built on [[1]]. Question the [[2]].`,
        blanks: [[`people`, `human nature`], [`rest`]],
        distractors: [`dates`, `news`],
      },
      {
        kind: `mcq`,
        prompt: `"Buy a house, it's the safest thing." What's the honest view today?`,
        options: [
          { text: `Always true`, why: `Ray learned otherwise in 2009.` },
          { text: `Always false`, why: `Homes can be great; it depends.` },
          { text: `It depends on the time, place and how much you borrow` },
        ],
        answer: 2,
      },
      {
        kind: `findBug`,
        prompt: `Ray's updated rule list. Which line is still an expired rule?`,
        lines: [`Spend less than you earn.`, `My employer will handle my retirement.`, `Don't panic in crashes.`],
        bug: 1,
        fix: `I need to save and invest for my own retirement.`,
        explanation: `For most people today, retirement is their own job.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the old rule to its update.`,
        pairs: [
          [`One company for life`, `Build skills you can take anywhere`],
          [`The pension will cover it`, `Save and invest for yourself`],
          [`Cash under the mattress`, `Cash in a safe savings account`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Why did "stay at one company for life" make sense in 1975?`,
        options: [
          { text: `Many big employers then offered long careers and pensions` },
          { text: `People were lazier`, why: `No.` },
          { text: `It never made sense`, why: `It fitted that world.` },
        ],
        answer: 0,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the timeless rule.`,
        tiles: [`Spend`, `less`, `than`, `you`, `earn`],
        distractors: [`borrow`],
      },
      {
        kind: `sortGroups`,
        prompt: `Built on people, or built on a moment in time?`,
        groups: [`People`, `A moment in time`],
        items: [
          { text: `"Don't sell in a panic."`, group: 0 },
          { text: `"Interest rates will always be low."`, group: 1 },
          { text: `"Greed makes people borrow too much."`, group: 0 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down three money rules you grew up with. Mark each "people rule" (keep) or "old-world rule" (question).`,
    starters: [`Rule 1:... (keep / question)`, `Rule 2:...`, `Rule 3:...`],
  },
  deepen: {
    title: `Even the experts' rules expire`,
    summary: `Some of the most famous investing formulas of the mid-1900s, used by a generation of careful investors, stopped working decades later as markets and companies changed. Their authors kept updating them. That's the lesson: even good rules about the details need checking. Rules about people almost never do.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 12 (the investing world changes; 401(k) 1978; a famous value investor's formulas became outdated; rely on behaviour, not specifics). Grandpa's rules are Teyro's.`,
};

export default lesson;

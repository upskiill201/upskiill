import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 2 — your own experience is a tiny slice of money history, but most of how you think it works. */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Your Money Story`,
  summary: `Maya's dad keeps every dollar in a savings account. Her best friend Sam buys every new coin. Both think the other is crazy. Neither is.`,
  minutes: 11,
  outcomes: [
    `Explain how early experiences shape how people see money`,
    `Spot your own money story and where it came from`,
    `Disagree about money without calling anyone crazy`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two people, two worlds`,
      before: {
        label: `Ray, Maya's dad (58)`,
        text: `"Stocks are a casino. I lost my job and my house in 2009. I keep my money where I can see it: in the bank."`,
      },
      after: {
        label: `Sam, Maya's friend (29)`,
        text: `"Everything only goes up. I've watched prices climb my whole adult life. Leaving cash in a bank is the real risk."`,
      },
      notes: [
        `Ray started work during a crash and watched savings vanish. Sam started investing during a long boom.`,
        `Both are reasoning well from what they lived through. They just lived through different things.`,
        `What you've lived through feels far more convincing than anything you read.`,
      ],
    },
    {
      kind: `reading`,
      title: `0.00000001% of history, 80% of your view`,
      html:
        `<p>People from different generations, raised by different parents, in different countries and different economies, learn very different lessons about money.</p>` +
        `<p>Your own experience is a tiny slice of everything that has happened with money. Yet it shapes most of how you think money works. That's why equally smart people disagree on how much risk to take, what to buy and what comes next.</p>` +
        `<p>Researchers who studied 50 years of household data found that people's lifelong investing choices were tied to what markets did in their own early adult years. Grow up when shares were booming and you'll own more shares later. Grow up with high inflation and you'll trust savings less. Not intelligence. Not education. Just the luck of when you were born.</p>` +
        `<p>You can read about a crash. You can't feel it the way someone who lived through one does. Some lessons have to be lived before they're understood.</p>`,
    },
  ],
  apply: {
    scenario: `Ray, Sam and the stories we carry.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Why does Ray keep all his money in a savings account?`,
        options: [
          { text: `He doesn't understand interest`, why: `He understands it fine. Fear from 2009 is stronger.` },
          { text: `He lived through a crash that took his job and house` },
          { text: `Banks pay the highest returns`, why: `They usually don't. That isn't his reason.` },
        ],
        answer: 1,
        explanation: `What Ray lived through is more convincing to him than any chart.`,
      },
      {
        kind: `fillBlank`,
        prompt: `How much of history shapes your view.`,
        template: `Your own experience is a tiny slice of money history, but it shapes most of how you think the world [[1]].`,
        blanks: [[`works`]],
        distractors: [`ends`, `pays`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the early experience to the belief it often creates.`,
        pairs: [
          [`Started work in a crash`, `Shares are dangerous`],
          [`Started work in a long boom`, `Prices only go up`],
          [`Grew up with prices rising fast`, `Cash loses value`],
        ],
      },
      {
        kind: `sortGroups`,
        prompt: `Lived lesson or read lesson?`,
        groups: [`Lived it`, `Read about it`],
        items: [
          { text: `Ray losing his house in 2009`, group: 0 },
          { text: `Maya reading about a 1970s price spike`, group: 1 },
          { text: `Sam watching his first coin triple`, group: 0 },
          { text: `A chart of every crash since 1900`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `Sam calls Ray "a dinosaur". Ray calls Sam "a gambler". What's the fairest view?`,
        options: [
          { text: `Ray is right; Sam will lose it all`, why: `Maybe, maybe not. Both are reasoning from their own lives.` },
          { text: `Sam is right; Ray is wasting money`, why: `Ray's caution makes sense given what he lived through.` },
          { text: `Each is making sense of money from a different life` },
        ],
        answer: 2,
        explanation: `Different lives, equally convincing experiences. Nobody's crazy.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `In which year did Ray lose his job and his house? (a year)`,
        answers: [`2009`],
        placeholder: `Year`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's notes on Ray. Which line is unfair?`,
        lines: [`Dad lost a lot in 2009.`, `He's just bad with money.`, `He trusts what he can see.`],
        bug: 1,
        fix: `He's reasoning from what he lived through.`,
        explanation: `Calling it "bad with money" ignores why he thinks that way.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the line.`,
        tiles: [`Some`, `lessons`, `have`, `to`, `be`, `lived`],
        distractors: [`taught`, `never`],
      },
      {
        kind: `mcq`,
        prompt: `What did researchers find shaped people's lifelong investing choices most?`,
        options: [
          { text: `What markets did in their early adult years` },
          { text: `Their level of education`, why: `They found it wasn't education or intelligence.` },
          { text: `How many books they had read about money`, why: `Reading isn't the same as living through it.` },
        ],
        answer: 0,
      },
      {
        kind: `sortGroups`,
        prompt: `Curious or judging?`,
        groups: [`Curious`, `Judging`],
        items: [
          { text: `"What happened that made you feel that way?"`, group: 0 },
          { text: `"That's just stupid."`, group: 1 },
          { text: `"When did you start thinking about money like this?"`, group: 0 },
          { text: `"Only an idiot would do that."`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write down your money story. What happened with money when you were growing up, and what belief did it leave you with?`,
    starters: [`When I was growing up, money...`, `That left me believing...`],
  },
  deepen: {
    title: `Same country, different worlds`,
    summary: `During one recession, the national unemployment rate was about 10%. For some groups it was close to 50%; for others it was 4%. Born in one decade, you saw share prices rise about tenfold in your teens and twenties; born twenty years earlier, you saw them go nowhere. No one should expect people from these worlds to think the same way about jobs, inflation or the stock market.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 1 (experiences shape views; tiny % of history vs 80% of view; 50-year household survey study; generations, inflation, unemployment differences; "some lessons have to be experienced"). Characters are Teyro's.`,
};

export default lesson;

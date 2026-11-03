import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 9 — give first: both dads were generous, but only one gave money; the man and the stove. */
const lesson: OriginalLesson = {
  key: 'l09',
  title: `Give First`,
  summary: `A man sits in front of a cold stove on a freezing night, firewood in his arms, shouting at it: "When you give me some heat, then I'll put some wood in you!" Rich dad said most people treat money exactly like that.`,
  minutes: 12,
  outcomes: [
    `Explain rich dad's law of giving first`,
    `Contrast how the two dads gave`,
    `Choose what to give when you feel short`,
  ],
  learn: [
    {
      kind: `story`,
      title: `The stove`,
      beats: [
        { speaker: `narrator`, text: `Both of Robert's dads were generous, and both gave by teaching. But there was one glaring difference.` },
        { speaker: `narrator`, text: `Poor dad always said, "When I have some extra money, I'll give it." There was never any extra. Rich dad gave money to his church, to charities and to his foundation, even when he was short. "If you want something, you first need to give."` },
      ],
      choice: {
        prompt: `Robert wants more sales, contacts and money. What does he do, following rich dad?`,
        options: [
          { text: `Wait until he has plenty, then give`, outcome: `That's poor dad's way: receive, then give. And there's never any extra.` },
          { text: `Give first what he wants to receive`, outcome: `That's it. "I want sales, so I help someone else sell something, and sales come to me. I want contacts, and I help someone else get contacts." He says it has always worked for him.`, best: true },
          { text: `Ask people to give to him first`, outcome: `That's the man shouting at the stove: "Give me heat, then I'll give you wood."` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `Teach and you shall receive`,
      html:
        `<p>"If I could leave one single idea with you, it is that idea," Robert writes. Whenever you feel short of something, give what you want first, and it will come back in buckets: money, a smile, love, friendship.</p>` +
        `<p>Rich dad said: <strong>"Poor people are more greedy than rich people."</strong> If someone is rich, they're providing something other people want.</p>` +
        `<p>Robert's version: <strong>teach, and you shall receive.</strong> The more he teaches people who want to learn, the more he learns. "If you want to learn about money, teach it to someone else." And when giving didn't come back, he admits, he was usually giving to receive, rather than for the joy of giving.</p>`,
    },
  ],
  apply: {
    scenario: `Giving first.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What was poor dad's rule for giving money?`,
        options: [
          { text: `"When I have some extra money, I'll give it."` },
          { text: `"Give first."`, why: `That was rich dad.` },
          { text: `"Never give money."`, why: `He meant to. There was never any extra.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad's rule.`,
        template: `If you want something, you first need to [[1]].`,
        blanks: [[`give`]],
        distractors: [`earn`, `ask`],
      },
      {
        kind: `tapBuild`,
        prompt: `Build Robert's version.`,
        tiles: [`Teach,`, `and`, `you`, `shall`, `receive.`],
        distractors: [`take,`],
      },
      {
        kind: `sortGroups`,
        prompt: `Giving first, or shouting at the stove?`,
        groups: [`Shouting at the stove`, `Giving first`],
        items: [
          { text: `"I'll help others once I'm rich."`, group: 0 },
          { text: `Introducing a friend to a contact you have`, group: 1 },
          { text: `"Give me the raise, then I'll work harder."`, group: 0 },
          { text: `Teaching someone what you've learned about money`, group: 1 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `Rich dad said ______ people are more greedy than rich people. (one word)`,
        answers: [`poor`],
        placeholder: `One word`,
      },
      {
        kind: `mcq`,
        prompt: `Where did rich dad give money?`,
        options: [
          { text: `Only to family`, why: `Wider than that.` },
          { text: `His church, charities and his foundation` },
          { text: `Nowhere until he retired`, why: `He gave even when short.` },
        ],
        answer: 1,
      },
      {
        kind: `findBug`,
        prompt: `Ade wants more clients. Which line is the stove?`,
        lines: [`I'll refer work to other freelancers.`, `People should send me clients before I help anyone.`, `I'll share what I know for free in a talk.`],
        bug: 1,
        fix: `I'll help others get clients first.`,
        explanation: `Demanding heat before putting wood in the stove.`,
      },
      {
        kind: `mcq`,
        prompt: `When giving didn't come back, what did Robert find on reflection?`,
        options: [
          { text: `He'd given too little`, why: `It was his motive.` },
          { text: `People were ungrateful`, why: `He looked at himself.` },
          { text: `He'd been giving to receive, not for the joy of giving` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Rich dad's way when you feel short.`,
        lines: [`Notice what you're short of`, `Find a way to give that thing`, `Give it, for the joy of it`, `Let it come back`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match what Robert wants to what he gives.`,
        pairs: [
          [`Sales`, `Help someone else sell`],
          [`Contacts`, `Help someone else get contacts`],
          [`Smiles`, `Smile and say hello first`],
          [`Money knowledge`, `Teach it to someone`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: what are you short of right now (money, help, contacts, time)? Write one way to give that same thing to someone else this week, and do it.`,
    starters: [`I'm short of...`, `This week I'll give it by...`],
  },
  deepen: {
    title: `I became both dads`,
    summary: `Robert ends rich dad's six lessons with a confession: "I became both dads." One part of him is a hard-core capitalist who loves the game of money making money. The other is a socially responsible teacher, deeply worried about the widening gap between the haves and have-nots. Great wealthy families, he notes, often build foundations to grow their wealth and give it away for ever.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 6 (both dads generous and teachers; rich dad gave money to church, charities and his foundation; poor dad "when I have some extra money, I'll give it"; "give, and you shall receive"; foundations; "I became both dads") and Getting Started step 10 ("teach and you shall receive", "if you want something, you first need to give", giving even when short, give what you want and it comes back in buckets, sales and contacts, the man shouting at the pot-bellied stove, "poor people are more greedy than rich people", smiling first, teaching to learn, giving to receive vs for joy). Retold in our own words.`,
};

export default lesson;

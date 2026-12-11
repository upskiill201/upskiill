import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 8 · Lesson 8 — don't take cues from people playing a different game. */
const lesson: OriginalLesson = {
  key: 'l08',
  title: `Don't Take Their Cues`,
  summary: `Maya's group chat on a busy market day. Every message sounds urgent. Almost none of it is about her game.`,
  minutes: 11,
  outcomes: [
    `Spot advice and signals from different games`,
    `Explain why loud voices are often short-term ones`,
    `Ignore cues that don't fit your game`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `The group chat`,
      text: `Sam: "Everyone's buying the delivery stock, get in!" Jordan: "Sold mine at lunch, up 3%." A TV host on Sam's feed: "This market is about to crash, sell!" Theo: "My boss says property is the only real investment." Dad: "Cash is king, honey." Nora's notebook (open on Maya's table): "Own a little of everything, forever."`,
      hotspots: [
        { phrase: `Everyone's buying the delivery stock, get in!`, note: `Momentum talk. A fast game, and a crowd isn't a reason.` },
        { phrase: `Sold mine at lunch, up 3%.`, note: `Jordan's game is hours long. Good for him; irrelevant to Maya.` },
        { phrase: `This market is about to crash, sell!`, note: `TV hosts are paid for attention, not for your 30-year results.` },
        { phrase: `property is the only real investment`, note: `Someone else's game and someone else's situation.` },
        { phrase: `Own a little of everything, forever.`, note: `The only message here written for a long-term game like Maya's.` },
      ],
    },
    {
      kind: `reading`,
      title: `The loudest voices`,
      html:
        `<p>The loudest money voices are usually short-term ones: traders, hosts, friends with a hot tip. Short-term games produce more to talk about. Long-term games are quiet: "still investing monthly" isn't news.</p>` +
        `<p>That's why the cues around you are mostly from games you're not playing. Filter them through your one-sentence game and most of them fall away.</p>`,
    },
  ],
  apply: {
    scenario: `The group chat.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Which message in the chat fits Maya's 30-year game?`,
        options: [
          { text: `"Get in, everyone's buying!"`, why: `Momentum, a fast game.` },
          { text: `"Sold mine at lunch."`, why: `Jordan's four-hour game.` },
          { text: `"Own a little of everything, forever."` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `A cue from Maya's game, or another game?`,
        groups: [`Maya's game`, `Another game`],
        items: [
          { text: `"Keep adding to the broad fund."`, group: 0 },
          { text: `"Up 3% since lunch!"`, group: 1 },
          { text: `"Crash coming, sell now!"`, group: 1 },
          { text: `"Six months of cash, then invest the rest."`, group: 0 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Why the chat is noisy.`,
        template: `The loudest money voices are usually [[1]]-term ones.`,
        blanks: [[`short`]],
        distractors: [`long`, `mid`],
      },
      {
        kind: `mcq`,
        prompt: `Why are long-term games quiet?`,
        options: [
          { text: `"Still investing monthly" isn't news` },
          { text: `Long-term investors are shy`, why: `Not the reason.` },
          { text: `They don't make money`, why: `They often make the most.` },
        ],
        answer: 0,
      },
      {
        kind: `typeAnswer`,
        prompt: `By what percent was Jordan up when he sold at lunch? (a number)`,
        answers: [`3`, `3%`],
        placeholder: `Percent`,
      },
      {
        kind: `findBug`,
        prompt: `Maya's reply to the chat. Which line takes a cue from the wrong game?`,
        lines: [`I'm a 30-year investor.`, `Since the TV host says crash, I'll sell half.`, `I'll keep my monthly amount going.`],
        bug: 1,
        fix: `The TV host isn't playing my game; I'll stay put.`,
        explanation: `Hosts are paid for attention, not for her results.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each voice to its game.`,
        pairs: [
          [`Jordan`, `Hours-long trades`],
          [`TV host`, `Attention today`],
          [`Nora's notebook`, `Forever`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happens when you filter the chat through your one-sentence game?`,
        options: [
          { text: `Every message seems important`, why: `The opposite.` },
          { text: `Most of the noise falls away` },
          { text: `You have to reply to everyone`, why: `No.` },
        ],
        answer: 1,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the rule.`,
        tiles: [`Not`, `my`, `game,`, `not`, `my`, `cue`],
        distractors: [`problem`],
      },
      {
        kind: `orderLines`,
        prompt: `Order how Maya handles a loud tip.`,
        lines: [`She reads the tip`, `She asks what game it comes from`, `She checks her one-sentence game`, `She ignores it if it doesn't fit`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: list the money voices you hear most (friends, apps, accounts you follow). Next to each, write their game. Mute one that isn't yours.`,
    starters: [`Voice: ... Their game: ...`, `I'll mute...`],
  },
  deepen: {
    title: `Paid for attention`,
    summary: `Much of the money content people see is made by people paid for clicks and views. Urgency gets clicks. "Do nothing and keep investing" doesn't. That doesn't make every commentator wrong, but it means the mix of what you hear is tilted towards short-term, dramatic games.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 16 (be careful taking cues from people playing a different game; much financial commentary isn't aimed at you). Group chat is Teyro's.`,
};

export default lesson;

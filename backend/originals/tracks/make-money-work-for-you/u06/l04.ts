import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 6 · Lesson 4 — the boat card: the woman who demanded a refund, and games as feedback. */
const lesson: OriginalLesson = {
  key: 'l04',
  title: `The Boat Card`,
  summary: `A recently divorced woman came to one of Robert's game nights. In the first round she drew a card: a boat. She was delighted. Twenty minutes later she was furious, and by the end she demanded her money back. Here's what the game showed her.`,
  minutes: 12,
  outcomes: [
    `Tell the story of the boat card`,
    `Explain why Robert teaches with games`,
    `Treat money setbacks as feedback, not insults`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Game night`,
      beats: [
        { speaker: `narrator`, text: `Robert was teaching with a board game he invented to show how the income statement and balance sheet work together. The goal: grow the cash flow from your assets until it beats your monthly expenses, and escape the Rat Race.` },
        { speaker: `narrator`, text: `A friend brought along a woman who'd just been through a painful divorce. In the opening round she drew a "doodad" card: a boat. "Oh, I've got a boat!"` },
        { speaker: `narrator`, text: `Her friend explained how the numbers worked. She'd never liked maths, and she got frustrated. Then it dawned on her: the boat was eating her alive. Later she was downsized and had a child. It was a horrible game for her.` },
      ],
      choice: {
        prompt: `What did she do after the game?`,
        options: [
          { text: `Asked to play again`, outcome: `Not that night. She was upset: she'd come to learn about investing, not play "a silly game".` },
          { text: `Demanded her money back`, outcome: `She said the idea that a game could reflect her life was ridiculous. Her money was refunded, and she left. But that wasn't the end of it.`, best: true },
          { text: `Bought a real boat`, outcome: `No. She left angry, and the game kept working on her afterwards.` },
        ],
      },
    },
    {
      kind: `reading`,
      title: `What the game showed her`,
      html:
        `<p>Later, her friend called. Once she'd calmed down, the woman could see the link. She and her husband never owned a boat, but they'd owned everything else imaginable. Twenty years of marriage, incredible fun, and almost no assets to split: "a ton of doodads".</p>` +
        `<p>Her anger at the numbers came from embarrassment at not understanding them. She'd believed finances were the man's job. Now she was sure he'd hidden money from her in the last years of the marriage.</p>` +
        `<p>"Games reflect behaviour," Robert writes. <strong>"They are instant feedback systems."</strong> Instead of a teacher lecturing you, the game gives you a lecture made just for you. And so does the world: Robert once complained the dry cleaner had shrunk his trousers. His wife poked his stomach. The trousers hadn't shrunk.</p>`,
    },
  ],
  apply: {
    scenario: `The boat card and feedback.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What card did the woman draw in the first round?`,
        options: [
          { text: `A boat` },
          { text: `A rental property`, why: `It was a doodad.` },
          { text: `A pay rise`, why: `It was a boat.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert on games.`,
        template: `Games reflect behaviour. They are instant [[1]] systems.`,
        blanks: [[`feedback`]],
        distractors: [`reward`, `learning`],
      },
      {
        kind: `mcq`,
        prompt: `Why was she really angry at the numbers?`,
        options: [
          { text: `The game was badly designed`, why: `She later saw it reflected her.` },
          { text: `Embarrassment at not understanding them` },
          { text: `Her friend was rude`, why: `It was about not understanding.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Doodad or asset?`,
        groups: [`Doodad`, `Asset`],
        items: [
          { text: `A boat`, group: 0 },
          { text: `A rental that pays monthly`, group: 1 },
          { text: `A jet ski on finance`, group: 0 },
          { text: `Dividend shares`, group: 1 },
          { text: `The latest gadget`, group: 0 },
        ],
      },
      {
        kind: `typeAnswer`,
        prompt: `How many years had she been married? (a number)`,
        answers: [`20`, `twenty`],
        placeholder: `A number`,
      },
      {
        kind: `findBug`,
        prompt: `Maria reacts to a bad money month. Which line ignores the feedback?`,
        lines: [`What did this month show me about my spending?`, `It's just bad luck; it's got nothing to do with me.`, `Which doodads cost me most?`],
        bug: 1,
        fix: `What is this telling me about my habits?`,
        explanation: `Like the woman at first, refusing to see yourself in the result throws the lesson away.`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build what she realised.`,
        tiles: [`The`, `boat`, `was`, `eating`, `her`, `alive.`],
        distractors: [`paying`],
      },
      {
        kind: `mcq`,
        prompt: `What did she believe about money during her marriage?`,
        options: [
          { text: `That it should be shared equally`, why: `She left it all to him.` },
          { text: `That money didn't matter`, why: `She thought it was his job.` },
          { text: `That finances were the man's job` },
        ],
        answer: 2,
      },
      {
        kind: `orderLines`,
        prompt: `Her journey, in order.`,
        lines: [`Draws the boat card`, `Gets frustrated by the numbers`, `Demands a refund`, `Calms down`, `Sees her own life in the game`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each moment to its lesson.`,
        pairs: [
          [`The boat card`, `Doodads drain cash flow`],
          [`The refund`, `Rejecting feedback`],
          [`The "shrunk" trousers`, `The world gives feedback too`],
          [`Twenty years, no assets`, `Fun now, nothing kept`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: what's your boat? Write the one purchase that keeps costing you every month, and what it's really telling you about your habits.`,
    starters: [`My "boat" is...`, `It costs me about $... a month`, `What it's telling me:...`],
  },
  deepen: {
    title: `The purpose of the game`,
    summary: `If you draw the boat card and it puts you in debt, Robert says the question is: "Now what can you do? How many different financial options can you come up with?" That's the point of the game: to teach players to think and create options. The players who escape the Rat Race fastest understand numbers and have creative financial minds. That's next.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 5: the CASHFLOW game (interaction of income statement and balance sheet, getting out of the Rat Race onto the Fast Track), the recently divorced woman, the doodad boat card, frustration with maths, "her boat was eating her alive", downsized and a child, demanding a refund, later seeing 20 years of doodads and no assets, believing finances were the man's job and suspecting hidden money, "games reflect behavior… instant feedback systems", the shrunk pants, "now what can you do?". Retold in our own words.`,
};

export default lesson;

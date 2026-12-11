import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 6 — luck: Victor and Danny, equally brilliant, very different breaks. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `The Lucky Break`,
  summary: `Victor had a best friend at school who was just as brilliant. One got the scholarship, the mentor and the boom years. The other got none of it.`,
  minutes: 12,
  outcomes: [
    `Explain how luck shapes money outcomes`,
    `Spot luck hiding inside a success story`,
    `Give credit to effort and to chance at the same time`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Victor and Danny`,
      beats: [
        { speaker: `narrator`, text: `Maya drives to Dayton to meet Victor Hale. He's 66 now and runs a small bike-repair shop. He laughs a lot for a man who lost a fortune.` },
        { speaker: `narrator`, text: `"Nora wrote about Danny?" he asks. "Danny Price was my best friend. Better at maths than me. We spent every lunch break in the computer room. Your aunt used to leave it unlocked for us."` },
        { speaker: `narrator`, text: `"Our school was one of the few in the state with a computer. A teacher talked the parents' club into paying for it. Sheer chance."` },
        { speaker: `narrator`, text: `"Senior year, Danny's dad got sick and Danny left school to work. I got the scholarship we'd both applied for. I graduated straight into the longest stock boom in history. Danny drove a delivery truck for 30 years."` },
        { speaker: `narrator`, text: `"People called me a genius," Victor says. "I worked hard, sure. But so did Danny."` },
      ],
      choice: {
        prompt: `How much of Victor's early success was down to his skill and effort?`,
        options: [
          { text: `All of it: he earned every dollar`, outcome: `He did work hard. But a computer at his school, his friend's dad getting sick and the year he graduated were all out of his hands.` },
          { text: `None of it: he was just lucky`, outcome: `Too far. Danny was lucky to have that computer too. Effort mattered; it just wasn't the whole story.` },
          { text: `A real share, plus a big dose of luck`, outcome: `That's it. Effort and luck were tangled together. Danny shows what the same talent looks like without the lucky breaks.`, best: true },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The forces outside you`,
      html:
        `<p>Every outcome in life is shaped by things besides your own effort. Being born in the right year, going to the right school, meeting the right person, a parent staying healthy.</p>` +
        `<p>That's luck. It's real, and it's hard to talk about, because it feels rude to tell a successful person they were lucky, or to tell yourself your own success wasn't all yours.</p>` +
        `<p>For every Victor there's a Danny: same talent, same hard work, a different roll of the dice. Nothing is ever as good, or as bad, as it seems.</p>`,
    },
  ],
  apply: {
    scenario: `Victor, Danny and the roll of the dice.`,
    items: [
      {
        kind: `mcq`,
        prompt: `Which of these was luck in Victor's story?`,
        options: [
          { text: `Studying every lunch break`, why: `That was effort.` },
          { text: `His school being one of the few with a computer` },
          { text: `Learning to code`, why: `That was effort, made possible by luck.` },
        ],
        answer: 1,
      },
      {
        kind: `sortGroups`,
        prompt: `Effort or luck?`,
        groups: [`Effort`, `Luck`],
        items: [
          { text: `Spending every lunch break in the computer room`, group: 0 },
          { text: `Graduating into a long stock boom`, group: 1 },
          { text: `Applying for the scholarship`, group: 0 },
          { text: `Danny's dad getting sick`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `A useful reminder about any success or failure.`,
        template: `Nothing is as [[1]] or as [[2]] as it seems.`,
        blanks: [[`good`], [`bad`]],
        distractors: [`easy`, `rich`],
      },
      {
        kind: `typeAnswer`,
        prompt: `For how many years did Danny drive a delivery truck? (a number)`,
        answers: [`30`, `thirty`],
        placeholder: `Years`,
      },
      {
        kind: `mcq`,
        prompt: `Why is luck so hard to talk about?`,
        options: [
          { text: `It feels rude to tell someone their success was partly luck` },
          { text: `Luck doesn't really exist`, why: `It does. Danny's story shows it.` },
          { text: `Everyone already agrees on how much luck matters`, why: `Few people like to admit it.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `A magazine profile of young Victor. Which line ignores luck completely?`,
        lines: [`Victor worked long hours in his twenties.`, `He started his career as markets rose for years.`, `His success is proof that hard work always pays off.`],
        bug: 2,
        fix: `His success came from hard work and some very good timing.`,
        explanation: `Danny worked just as hard. "Always" leaves out the dice.`,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to the force that shaped their path.`,
        pairs: [
          [`Victor`, `A scholarship and a booming market`],
          [`Danny`, `A family illness in senior year`],
          [`Nora`, `An unlocked computer room she chose to leave open`],
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build what Victor says about Danny.`,
        tiles: [`I`, `worked`, `hard.`, `So`, `did`, `Danny.`],
        distractors: [`never`],
      },
      {
        kind: `mcq`,
        prompt: `Maya's friend just got a big promotion. What's the most accurate way to see it?`,
        options: [
          { text: `It's all down to her talent`, why: `Some of it is. Not all.` },
          { text: `It's pure luck`, why: `That's unfair to her effort.` },
          { text: `Talent and effort, helped along by things she didn't control` },
        ],
        answer: 2,
      },
      {
        kind: `sortGroups`,
        prompt: `Which of these are partly luck for most people?`,
        groups: [`Partly luck`, `Mostly your choice`],
        items: [
          { text: `The year you were born`, group: 0 },
          { text: `How much of your pay you save`, group: 1 },
          { text: `Which country you grew up in`, group: 0 },
          { text: `Whether you sell in a panic`, group: 1 },
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: write one good break in your own life that you didn't earn, and one setback you didn't cause.`,
    starters: [`A lucky break I had:...`, `A setback that wasn't my fault:...`],
  },
  deepen: {
    title: `One in a million`,
    summary: `When a school computer turned a pair of teenagers into tech founders, it was a one-in-a-million chance. Their talent and drive were real. So was the luck of being in that room, in that year. And for every story like that, there's another student, just as gifted, who never got the chance to find out where it led.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 2 (luck and risk are siblings; a school with a rare computer; an equally gifted friend whose path ended differently; "nothing is as good or as bad as it seems"). Victor and Danny are Teyro characters; their story is ours.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 1 · Lesson 7 — choose your thoughts: hear emotion thinking, and the question that breaks it. */
const lesson: OriginalLesson = {
  key: 'l07',
  title: `Choose Your Thoughts`,
  summary: `"Can you tell the difference between emotions thinking and the head thinking?" Mike asked. "Oh yes," said rich dad. "I hear it all the time." Here's how to hear it too, and the one question that switches your head back on.`,
  minutes: 12,
  outcomes: [
    `Recognise money sentences that are emotions doing the thinking`,
    `Use rich dad's question to break an emotional reaction`,
    `Be an observer of your emotions, not a reactor`,
  ],
  learn: [
    {
      kind: `explore`,
      title: `Overheard at work`,
      text: `"Well, everyone has to work." "The rich are crooks." "I'll get another job. I deserve this raise. You can't push me around." "I like this job because it's secure." Nobody asks: "Is there something I'm missing here?"`,
      hotspots: [
        { phrase: `everyone has to work`, note: `Fear, dressed up as fact. It stops the question "Is there another way?" before it starts.` },
        { phrase: `The rich are crooks`, note: `A reason not to learn from them. Rich dad heard it about himself, and used it as a teaching moment.` },
        { phrase: `I'll get another job`, note: `The knee-jerk answer when life pushes: quit and find the same trap with a different sign on the door.` },
        { phrase: `it's secure`, note: `Fear choosing. Rich dad said thinking a job makes you secure is lying to yourself.` },
        { phrase: `Is there something I'm missing here?`, note: `The question that breaks through emotional thinking and gives you time to think clearly.` },
      ],
    },
    {
      kind: `compare`,
      title: `React or choose`,
      before: {
        label: `Reacting`,
        text: `The bills scare you, so you gulp your coffee and run out the door to a job you hate. Same tomorrow. Same next year.`,
      },
      after: {
        label: `Choosing`,
        text: `You notice the fear, admit it, and ask: "Is working harder at this the best solution to this problem?" Then you decide.`,
      },
      notes: [
        `Rich dad: "Be an observer, not a reactor, to your emotions. Most people don't know it's their emotions doing the thinking."`,
        `He called fear and greed the briar patch: confronting them by choosing your thoughts is the way out.`,
      ],
    },
  ],
  apply: {
    scenario: `Head thinking vs emotions thinking.`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Emotions thinking, or head thinking?`,
        groups: [`Emotions thinking`, `Head thinking`],
        items: [
          { text: `"Everyone has to work."`, group: 0 },
          { text: `"Is there something I'm missing here?"`, group: 1 },
          { text: `"I deserve this raise. You can't push me around."`, group: 0 },
          { text: `"Is a job the best long-term answer to this fear?"`, group: 1 },
          { text: `"The rich are crooks."`, group: 0 },
        ],
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question that breaks emotional thinking.`,
        tiles: [`Is`, `there`, `something`, `I'm`, `missing`, `here?`],
        distractors: [`wrong`, `someone`],
      },
      {
        kind: `mcq`,
        prompt: `What did rich dad mean by "be an observer, not a reactor"?`,
        options: [
          { text: `Never feel fear or greed`, why: `He said that would be a waste of time: emotions make us human.` },
          { text: `Notice the emotion, then do your own thinking` },
          { text: `Let your feelings decide quickly`, why: `That's reacting.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `Rich dad on emotions.`,
        template: `Your emotions are your emotions, but you have got to learn to do your own [[1]].`,
        blanks: [[`thinking`]],
        distractors: [`feeling`, `spending`],
      },
      {
        kind: `findBug`,
        prompt: `Ravi's reaction to a surprise bill. Which line is the reactor?`,
        lines: [`That bill scared me. I'll admit it.`, `I'm quitting this job and finding one that pays more, tonight.`, `What are my options besides working harder?`],
        bug: 1,
        fix: `I'll sleep on it and list my options tomorrow.`,
        explanation: `Fear is making a big decision in one evening. The other two lines are observing and thinking.`,
      },
      {
        kind: `mcq`,
        prompt: `What did rich dad call "the briar patch"?`,
        options: [
          { text: `A dangerous investment`, why: `It's inside us, not in the market.` },
          { text: `School`, why: `Not school.` },
          { text: `Our own fear and greed` },
        ],
        answer: 2,
        explanation: `"Confronting fear, weaknesses and neediness by choosing our own thoughts is the way out."`,
      },
      {
        kind: `typeAnswer`,
        prompt: `Finish rich dad's question: "Is working harder at this the best ______ to this problem?" (one word)`,
        answers: [`solution`],
        placeholder: `One word`,
      },
      {
        kind: `orderLines`,
        prompt: `Choosing your thoughts, in order.`,
        lines: [`Feel the emotion`, `Admit it to yourself`, `Ask "Is there something I'm missing?"`, `Think through the options`, `Then act`],
      },
      {
        kind: `mcq`,
        prompt: `"I need to find a job." Rich dad said that sentence is most likely what?`,
        options: [
          { text: `An emotion doing the thinking: fear of not having money` },
          { text: `Always a mistake`, why: `People do need money for bills. The point is who's deciding.` },
          { text: `Pure logic`, why: `Usually it's fear generating the thought.` },
        ],
        answer: 0,
      },
      {
        kind: `matchPairs`,
        prompt: `Match the sentence to the emotion behind it.`,
        pairs: [
          [`"I like this job because it's secure"`, `Fear of losing income`],
          [`"I deserve this raise"`, `Anger at being pushed`],
          [`"Let's upgrade, we've earned it"`, `Desire`],
          [`"What am I missing?"`, `None: that's the head`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: next time money makes you anxious or excited today, stop and write the sentence in your head word for word. Then ask "Is there something I'm missing here?" and write the answer.`,
    starters: [`The sentence in my head was...`, `What I might be missing:...`],
  },
  deepen: {
    title: `The Tar Baby`,
    summary: `Rich dad used the old Brer Rabbit story. Most people have only one problem in mind, and it's short-term: the bills at the end of the month. That's the Tar Baby they're stuck to. Money, or really fear and ignorance about money, controls their lives. So they do as their parents did, without ever asking "Is there another way?"`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 1: "Can you tell the difference between emotions thinking and the head thinking?"; the overheard lines ("everyone has to work", "the rich are crooks", "I'll get another job, I deserve this raise", "I like this job because it's secure"); "Is there something I'm missing here?"; be an observer not a reactor; "I need to find a job" as fear thinking; the briar patch and Tar Baby; "Is working harder at this the best solution to this problem?". Retold in our own words.`,
};

export default lesson;

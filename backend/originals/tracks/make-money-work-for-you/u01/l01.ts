import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/**
 * Chapter 1 · Lesson 1 (Scene) — free. The hook for the whole course: a
 * nine-year-old, a job at ten cents an hour, and the first money statement.
 * Ends on the cliffhanger "This time, I'll pay you nothing."
 */
const lesson: OriginalLesson = {
  key: 'l01',
  title: `The Ten-Cent Job`,
  summary: `1956. A nine-year-old wants to get rich, so he takes a job dusting cans for ten cents an hour. Four weeks later he's furious. What his boss says next is the first money lesson the rich teach their kids.`,
  minutes: 13,
  outcomes: [
    `Explain the difference between working for money and money working for you`,
    `See why a raise alone doesn't change where your money goes`,
    `Spot when life is pushing you, and ask what it's teaching you`,
  ],
  learn: [
    {
      kind: `story`,
      title: `1956, a small town`,
      beats: [
        { speaker: `narrator`, text: `Leo is nine, and he's the poor kid at a rich kids' school. Today Jimmy left for his family's beach house in a brand-new Cadillac with three friends. Leo and his best friend Danny weren't invited. "You're poor kids," they were told.` },
        { speaker: `narrator`, text: `That night Leo asks his dad, the most educated man he knows: "How do I get rich?"` },
        { speaker: `narrator`, text: `"You have to learn to make money." "How do I make money?" "Use your head, son." Even at nine, Leo knows that means: I don't know.` },
      ],
      choice: {
        prompt: `Two nine-year-olds, one instruction: make money. What do they do?`,
        options: [
          { text: `Look for odd jobs around the neighbourhood`, outcome: `That's what most people would do. Leo and Danny took the instruction much more literally.` },
          { text: `Save their pocket money for a year`, outcome: `Sensible, slow, and not at all what happened. They took "make money" word for word.` },
          { text: `Make money. Actual coins.`, outcome: `Exactly. They collected the neighbours' old lead toothpaste tubes, melted them on the family grill and poured them into plaster moulds. Out came shiny lead nickels.`, best: true },
        ],
      },
    },
    {
      kind: `story`,
      title: `The production line`,
      beats: [
        { speaker: `narrator`, text: `Leo's dad comes home to find white plaster dust everywhere, the barbecue glowing red-hot, and two boys in the driveway proudly tapping a fresh nickel out of its mould.` },
        { speaker: `narrator`, text: `"We're doing what you told us," Leo says. "We're making money."` },
      ],
      choice: {
        prompt: `What does his dad say?`,
        options: [
          { text: `"This is dangerous and illegal. Clean it up now."`, outcome: `It was illegal: counterfeiting. But he didn't stop there. "You're only poor if you give up. Most people only talk about getting rich. You did something. I'm proud of you." Then: "If you want to learn to be rich, don't ask me. Ask Danny's dad."`, best: true },
          { text: `"Not bad. Let's try a bigger batch."`, outcome: `His friend laughed and said the boys might have a talent. Dad glared at him. It was counterfeiting, and illegal. But then he said: "You're only poor if you give up. You did something. I'm proud of you." And: "If you want to be rich, don't ask me. Ask Danny's dad."` },
          { text: `"Money doesn't matter, boys. Study hard instead."`, outcome: `That sounds like him, but not today. It was counterfeiting, he explained gently, and then: "You're only poor if you give up. You did something. I'm proud of you." And: "If you want to be rich, don't ask me. Ask Danny's dad."` },
        ],
      },
    },
    {
      kind: `story`,
      title: `Take it or leave it`,
      beats: [
        { speaker: `narrator`, text: `Danny's dad lives in a small, tidy house on the poor side of town. Yet his living room is full of managers waiting to see him: his warehouses, his restaurants, his building sites, his nine little grocery stores.` },
        { speaker: `narrator`, text: `"I'll teach you, but not like school. You work for me, I teach you. Ten cents an hour, three hours every Saturday."` },
        { speaker: `narrator`, text: `"Can I ask a question first?" "No. Opportunities don't wait. Take it or leave it. You have ten seconds." And Leo has a softball game today.` },
      ],
      choice: {
        prompt: `Ten seconds. Take it or leave it?`,
        options: [
          { text: `Leave it: there's a game today`, outcome: `Then the lessons never start. Leo felt that pull too, and chose the other way.` },
          { text: `Take it`, outcome: `"Take it," said Leo. "Take it," said Danny. From now on, Danny's dad, Mr. Grant, is Leo's money teacher.`, best: true },
          { text: `Insist on asking the question`, outcome: `Mr. Grant had already said no. Hesitating is a decision too, and it usually means "leave it".` },
        ],
      },
    },
    {
      kind: `statement`,
      title: `Leo's Saturdays`,
      owner: `Leo, age 9`,
      period: `one Saturday`,
      start: [
        { section: `income`, label: `Wages: 3 hours dusting cans`, amount: 0.3 },
        { section: `expenses`, label: `Comic books`, amount: 0.3 },
      ],
      moves: [
        {
          prompt: `Three Saturdays of dusting cans in a dusty store. Mrs. Martin drops three dimes in his hand, and comics cost a dime each. Look at the statement. What does Leo have to show for it?`,
          options: [
            { text: `30 cents a week, building up`, changes: [], note: `Look at the expenses: the comics take all of it. Cash flow: zero. Work, get paid, spend it, start again. He's nine, and he's already in the loop.` },
            { text: `Nothing. It all goes out again.`, changes: [], note: `Right. Cash flow: zero. Work, get paid, spend it, start again. He's nine, and he's already in the loop most adults live in.`, best: true },
          ],
        },
        {
          prompt: `Week four. Leo wants to quit. His dad is outraged: "Demand at least 25 cents an hour. If he won't pay it, quit." Say Mr. Grant agrees.`,
          options: [
            { text: `Leo gets the raise to 25¢ an hour`, changes: [{ section: `income`, label: `Wages: 3 hours dusting cans`, amount: 0.45 }], note: `75 cents a Saturday: two and a half times as much. Surely that fixes it?` },
          ],
        },
        {
          prompt: `Saturday noon, 75 cents in his pocket, walking past the comic stand. What happens?`,
          options: [
            { text: `More comics, and a soda this time`, changes: [{ section: `expenses`, label: `Comic books`, amount: 0.3 }, { section: `expenses`, label: `Soda`, amount: 0.15 }], note: `Cash flow: zero again. Mr. Grant saw it in his own workers: "Most people, given more money, only get into more debt." The pay went up, so the spending went up.` },
            { text: `Keep the comics the same and save the extra`, changes: [{ section: `assets`, label: `Savings jar`, amount: 0.45 }], note: `Better than most adults manage. But look at "Money working for you": still $0. If Leo stops dusting cans, every cent stops too.`, best: true },
          ],
        },
        {
          prompt: `Mr. Grant later told him: "Take your last month and multiply it by fifty years. That's what most people's lives look like." So is the answer just a bigger raise?`,
          options: [
            { text: `Yes. Keep pushing for raises until they're big enough.`, changes: [], note: `That's Leo's dad's plan, and he earned a lot. He still couldn't pay his bills. As long as only your work brings money in, a raise just makes the loop bigger.` },
            { text: `No. While only your work brings money in, the loop never ends.`, changes: [], note: `That's it. Look at the two boxes at the top. Cash flow can grow, but "Money working for you" stays at $0 until something other than your time is earning. That's the whole course.`, best: true },
          ],
        },
      ],
    },
    {
      kind: `story`,
      title: `Waiting in line`,
      beats: [
        { speaker: `narrator`, text: `Saturday, 8 a.m. Leo marches into Mr. Grant's house to demand his raise. "Take a seat and wait in line," says Mr. Grant, and shuts his office door.` },
        { speaker: `narrator`, text: `Forty-five minutes. Then an hour. Everyone else goes in and comes out. Leo sits in the dark living room on a sunny morning, steaming. At exactly nine o'clock, Mr. Grant waves him in.` },
        { speaker: `narrator`, text: `It all comes out at once: "You said you'd teach me. You haven't taught me anything. You're a crook, like everyone says. You're greedy, and you don't take care of your employees!"` },
        { speaker: `narrator`, text: `Mr. Grant leans back in his chair, hands under his chin, and looks at him for a long time.` },
      ],
      choice: {
        prompt: `What does Mr. Grant say?`,
        options: [
          { text: `"Fine. Twenty-five cents."`, outcome: `That's what Leo wanted to hear. It's not what he heard.` },
          { text: `"Then you're fired."`, outcome: `He doesn't fire him. He's been waiting for this moment.` },
          { text: `"Not bad. In less than a month, you sound like most of my employees."`, outcome: `That's what he said. Then: "I am teaching you. You think teaching means talking? That's school. Life doesn't talk to you. It pushes you around. Each push is life saying: wake up, there's something I want you to learn."`, best: true },
        ],
      },
    },
    {
      kind: `compare`,
      title: `When life pushes`,
      before: {
        label: `What most people do`,
        text: `They quit and look for a job that pays a little more, sure that will fix it. Or they push back at the boss, the job, their partner. Or they accept it, take a second job, and wait for the next raise.`,
      },
      after: {
        label: `What a few people do`,
        text: `They ask, "What is this teaching me?" They stop blaming the person in front of them and change the one thing they control: how they think.`,
      },
      notes: [
        `Mr. Grant: "If you think I'm the problem, you have to change me. If you realise you're the problem, you can change yourself. It's easier to change yourself than everyone else."`,
        `And he was glad Leo got angry. Real learning takes energy and a burning desire. "When it comes to money, most people want to play it safe. So passion doesn't direct them. Fear does."`,
      ],
    },
    {
      kind: `callout`,
      tone: `remember`,
      text: `Mr. Grant's lesson 1: the poor and the middle class work for money. The rich have money work for them.`,
    },
    {
      kind: `story`,
      title: `The new deal`,
      beats: [
        { speaker: `narrator`, text: `Mr. Grant taps Leo gently on the head. "Your answer isn't more pay. It's this. The stuff between your ears."` },
        { speaker: `narrator`, text: `"So you still want to learn how to have money work for you?" Leo nods.` },
        { speaker: `narrator`, text: `"Good. Now get back to work. Same three hours every Saturday." He smiles. "But this time, I'll pay you nothing."` },
      ],
    },
  ],
  apply: {
    scenario: `Mr. Grant's lesson 1, from the start.`,
    items: [
      {
        kind: `orderLines`,
        prompt: `Put Leo's first month with money in order.`,
        lines: [`Casting lead nickels in the driveway`, `Ten seconds to take Mr. Grant's offer`, `Dusting cans for 30 cents a Saturday`, `Waiting an hour to demand a raise`, `"This time, I'll pay you nothing"`],
      },
      {
        kind: `mcq`,
        prompt: `Why did Mr. Grant pay the boys only ten cents an hour?`,
        options: [
          { text: `He was cheap`, why: `That's exactly what Leo thought, and Mr. Grant said that attitude would teach him nothing.` },
          { text: `So life would push them hard enough to listen` },
          { text: `He couldn't afford more`, why: `He owned nine stores, warehouses and restaurants.` },
        ],
        answer: 1,
        explanation: `"I could talk until I was blue in the face, but you wouldn't hear a thing. So I let life push you around a bit so you could hear me."`,
      },
      {
        kind: `sortGroups`,
        prompt: `Who said it?`,
        groups: [`Leo's dad`, `Mr. Grant`],
        items: [
          { text: `"Demand at least 25 cents an hour, or quit."`, group: 0 },
          { text: `"I am teaching you."`, group: 1 },
          { text: `"Use your head, son."`, group: 0 },
          { text: `"Does teaching mean talking?"`, group: 1 },
          { text: `"You don't need that job anyway."`, group: 0 },
          { text: `"It's easier to change yourself than everyone else."`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `Mr. Grant's lesson 1.`,
        template: `The poor and the middle class work for [[1]]. The rich have money work for [[2]].`,
        blanks: [[`money`], [`them`]],
        distractors: [`the boss`, `free`],
      },
      {
        kind: `mcq`,
        prompt: `Your manager turns down your request for a raise. Which response would Mr. Grant call learning the lesson?`,
        options: [
          { text: `Tell them you'll quit unless they pay more`, why: `That's what Leo did, and Mr. Grant said he sounded like the employees who quit.` },
          { text: `Accept it and take a second job`, why: `"That's what the other people do": working harder for a small paycheck.` },
          { text: `Ask what it's teaching you, and start finding money that doesn't depend on a boss` },
        ],
        answer: 2,
        explanation: `A raise is still money for your time. Mr. Grant wanted the boys to stop blaming the boss and start using their heads.`,
      },
      {
        kind: `typeAnswer`,
        prompt: `On Leo's statement, how much money was working for him, in dollars? (a number)`,
        answers: [`0`, `$0`, `zero`, `0.00`],
        placeholder: `A number`,
        explanation: `Zero. Every cent came from his own three hours. Stop working, and the money stops.`,
      },
      {
        kind: `findBug`,
        prompt: `Leo's thinking on the way to Mr. Grant's house. Which thought kept him stuck?`,
        lines: [
          `I've worked hard for three Saturdays.`,
          `He hasn't kept his word, so this is all his fault.`,
          `I asked to learn about money, so I'll hear him out.`,
        ],
        bug: 1,
        fix: `Maybe he's teaching me something I haven't seen yet.`,
        explanation: `Blame means the only fix is changing someone else. Mr. Grant: "Keep that attitude and you'll learn nothing."`,
      },
      {
        kind: `tapBuild`,
        prompt: `Build Mr. Grant's line.`,
        tiles: [`It's`, `easier`, `to`, `change`, `yourself`, `than`, `everyone`, `else.`],
        distractors: [`your`, `boss.`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match each moment to what it taught.`,
        pairs: [
          [`The lead nickels`, `You're only poor if you give up`],
          [`Ten seconds to decide`, `Opportunities come and go`],
          [`An hour waiting in line`, `A taste of working for money`],
          [`The raise to 25 cents`, `More pay, more spending`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Leo's dad earned a big salary. Why did he still struggle to pay his bills?`,
        options: [
          { text: `School never taught him about money, and he believed in working for it` },
          { text: `Teachers are paid too little`, why: `Mr. Grant: "He makes a lot of money, and he still can't pay his bills."` },
          { text: `He had bad luck`, why: `Mr. Grant blamed what he didn't know, not luck.` },
        ],
        answer: 0,
        explanation: `"He went to school and got an excellent education, so he could get a high-paying job. But he still has money problems, because he never learned anything about money."`,
      },
      {
        kind: `sortGroups`,
        prompt: `Life pushes. Is this blaming it or learning from it?`,
        groups: [`Blaming`, `Learning`],
        items: [
          { text: `"My boss is the whole problem."`, group: 0 },
          { text: `"What is this trying to teach me?"`, group: 1 },
          { text: `"I'll find a job that pays a bit more."`, group: 0 },
          { text: `"If I'm part of the problem, I can fix my part."`, group: 1 },
        ],
      },
      {
        kind: `fillBlank`,
        prompt: `What Mr. Grant said about life.`,
        template: `Most of the time, life does not [[1]] to you. It [[2]] you around.`,
        blanks: [[`talk`], [`pushes`]],
        distractors: [`listen`, `carries`],
      },
      {
        kind: `mcq`,
        prompt: `The hard one. Why was Mr. Grant glad Leo got angry?`,
        options: [
          { text: `It proved Leo would make a loyal employee`, why: `It proved the opposite: he wasn't going to just accept it.` },
          { text: `He enjoyed winning arguments with children`, why: `He was testing whether Leo really wanted to learn.` },
          { text: `Anger meant passion, and real learning needs a burning desire` },
        ],
        answer: 2,
        explanation: `"If you'd simply accepted it, I'd have had to tell you I couldn't teach you." Most people let fear direct their money. Leo had fire.`,
      },
    ],
  },
  reflect: {
    prompt: `Money move: think of the last time life pushed you on money: a bill, a no to a raise, a price you couldn't pay. Did you quit, fight, or learn? Then write one number: if you stopped working tomorrow, how much money would keep coming in each month?`,
    starters: [`The last time life pushed me on money was...`, `What I did was...`, `The money that would keep coming in is...`],
  },
  deepen: {
    title: `Taxed, taxed, taxed`,
    summary: `On that first Saturday, Mr. Grant told Leo that at least he got 100 percent of his 30 cents: "You're taxed when you earn. You're taxed when you spend. You're taxed when you save. You're taxed when you die." And he bet that he earned more than Leo's dad yet paid less tax. Why? That's a later lesson. For now, notice it: the game has more rules than school ever mentioned.`,
  },
  notes: `Source: source book, Introduction (two dads) and Lesson 1: Jimmy's beach house; "use your head"; the lead-nickel counterfeiting and Leo's dad's "you're only poor if you give up"; Mr. Grant's offer (10 cents, three hours, decide in 10 seconds, softball game); Mrs. Martin and the dusty superette; Leo's dad's "demand 25 cents or quit"; waiting in line; "you sound like most of my employees"; life pushes you around; "easier to change yourself"; passion vs fear; "most people, given more money, only get into more debt"; "multiply your last month by fifty years"; taxed when you earn, spend, save, die; "this time I'll pay you nothing". The 25-cent raise on the statement is a what-if built on Leo's dad's advice. Retold in our own words.`,
};

export default lesson;

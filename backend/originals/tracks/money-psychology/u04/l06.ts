import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 6 — the man-in-the-car paradox: nobody admires you, they imagine themselves in the car. */
const lesson: OriginalLesson = {
  key: 'l06',
  title: `The Car Nobody Admires`,
  summary: `Theo wants a $62,000 car so people will look at him differently. Victor parked rich people's cars in college. He has bad news.`,
  minutes: 12,
  outcomes: [
    `Explain the "person in the car" paradox`,
    `See why expensive things rarely win the admiration we want`,
    `Ask "who is this really for?" before a big purchase`,
  ],
  learn: [
    {
      kind: `story`,
      title: `Victor the valet`,
      beats: [
        { speaker: `narrator`, text: `Maya brings Theo to the bike shop. Theo has a photo of the car on his phone: black, low, $62,000. "When I pull up, people will know I've made it."` },
        { speaker: `narrator`, text: `Victor laughs. "In college I was a valet at a hotel in Chicago. I parked Ferraris, Porsches, a Rolls-Royce. Every night."` },
        { speaker: `narrator`, text: `"Want to know what I thought when a guy handed me his keys? Not 'wow, he's cool'. I thought, 'If I had this car, people would think I'm cool.'"` },
        { speaker: `narrator`, text: `"I never looked at the driver once. I didn't care who he was. I was imagining myself behind the wheel."` },
        { speaker: `narrator`, text: `Theo puts his phone away slowly.` },
      ],
      choice: {
        prompt: `What does Victor's valet story mean for Theo?`,
        options: [
          { text: `People will admire Theo in the new car`, outcome: `They'll admire the car, and picture themselves in it. Theo barely registers.` },
          { text: `Nice cars are always a waste of money`, outcome: `Not quite. Buy one if you love driving it. Just don't buy it for admiration.` },
          { text: `People will look at the car and imagine themselves in it, not admire him`, outcome: `That's the paradox. The thing you buy to be admired makes people think about themselves.`, best: true },
        ],
      },
    },
    {
      kind: `reading`,
      title: `The paradox`,
      html:
        `<p>When you see someone in a fancy car, you rarely think "that person is amazing". You think "if I had that car, people would think <em>I'm</em> amazing".</p>` +
        `<p>The irony: people buy expensive things to signal to others that they should be liked and admired. But others use those things to picture themselves being liked and admired. Nobody is as impressed by your possessions as you are.</p>` +
        `<p>That doesn't mean never buy nice things. It means be honest about why. If you want respect and admiration, money spent on things is a surprisingly poor way to get it.</p>`,
    },
  ],
  apply: {
    scenario: `Theo, the car and the valet.`,
    items: [
      {
        kind: `mcq`,
        prompt: `What did Victor think when someone handed him the keys to a Ferrari?`,
        options: [
          { text: `"This person is so cool."`, why: `He never looked at the driver.` },
          { text: `"If I had this car, people would think I'm cool."` },
          { text: `"What a waste of money."`, why: `He wanted the car.` },
        ],
        answer: 1,
      },
      {
        kind: `fillBlank`,
        prompt: `The paradox.`,
        template: `Nobody is as [[1]] by your possessions as you [[2]].`,
        blanks: [[`impressed`], [`are`]],
        distractors: [`bored`, `think`],
      },
      {
        kind: `typeAnswer`,
        prompt: `How much does Theo's dream car cost, in dollars?`,
        answers: [`62000`, `62,000`, `$62,000`],
        placeholder: `Dollars`,
      },
      {
        kind: `sortGroups`,
        prompt: `Buying for yourself, or buying for admiration?`,
        groups: [`For yourself`, `For admiration`],
        items: [
          { text: `A car you love driving on long trips`, group: 0 },
          { text: `A car "so people know I've made it"`, group: 1 },
          { text: `A watch to wear when you meet rich clients`, group: 1 },
          { text: `A bike you ride every day`, group: 0 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `What happens when others see your expensive thing?`,
        options: [
          { text: `They picture themselves owning it` },
          { text: `They decide you're a better person`, why: `They mostly think about themselves.` },
          { text: `They want to be your friend`, why: `Not usually.` },
        ],
        answer: 0,
      },
      {
        kind: `findBug`,
        prompt: `Theo's reasons for the car. Which line is the paradox trap?`,
        lines: [`I drive two hours a day for work.`, `I want something safe and comfortable.`, `People will finally take me seriously.`],
        bug: 2,
        fix: `People will mostly notice the car, not me.`,
        explanation: `The car won't earn the respect he's hoping for.`,
      },
      {
        kind: `orderLines`,
        prompt: `Order what happens in the paradox.`,
        lines: [`You buy something to be admired`, `Someone sees it`, `They picture themselves owning it`, `They barely notice you`],
      },
      {
        kind: `matchPairs`,
        prompt: `Match the honest reason to the purchase.`,
        pairs: [
          [`"I'll love using it every day."`, `Worth thinking about`],
          [`"So people know I've made it."`, `The paradox trap`],
          [`"So I fit in with richer friends."`, `The moving goalpost`],
        ],
      },
      {
        kind: `mcq`,
        prompt: `Is it wrong to buy a nice car?`,
        options: [
          { text: `Yes, always`, why: `Not if you'd love it for yourself and can afford it.` },
          { text: `Yes, unless you're rich`, why: `It's about why, not who.` },
          { text: `No, as long as you're honest that it's for you, not for admiration` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question to ask before a big purchase.`,
        tiles: [`Who`, `is`, `this`, `really`, `for?`],
        distractors: [`them`],
      },
    ],
  },
  reflect: {
    prompt: `Money move: think of the last thing you bought partly so others would notice. Did anyone actually say anything? Write it down honestly.`,
    starters: [`I bought...`, `What people actually noticed:...`],
  },
  deepen: {
    title: `Admiration you can't buy`,
    summary: `Look back at the people you most respect. Odds are, you don't respect them for their car or their watch. You respect them for how they treated you, how they handled hard times, what they built or gave. The things that earn real admiration are almost never for sale.`,
  },
  notes: `Source: founder-supplied money-psychology book, ch. 8 (the man in the car paradox; the author worked as a valet; people imagine themselves in the car). Victor's valet job and Theo's car are Teyro's.`,
};

export default lesson;

import type { OriginalLesson } from '../../../../src/originals/originals-authoring.types';

/** Chapter 4 · Lesson 2 — profession vs business: "I'm a banker." "Do you own the bank?" */
const lesson: OriginalLesson = {
  key: 'l02',
  title: `Profession vs Business`,
  summary: `Robert asks people, "What's your business?" They say, "I'm a banker." "Do you own the bank?" "No, I work there." That's the most common money mix-up there is, and it hides in a single word.`,
  minutes: 11,
  outcomes: [
    `Tell your profession from your business`,
    `Explain "you become what you study"`,
    `Spot income-column thinking dressed up as ambition`,
  ],
  learn: [
    {
      kind: `compare`,
      title: `Two different questions`,
      before: {
        label: `Your profession`,
        text: `What you do for money: banker, nurse, engineer, chef. It lives in your income column. Stop doing it and the money stops.`,
      },
      after: {
        label: `Your business`,
        text: `What you own: the asset column. Rental property, shares, a business that runs without you, royalties. It can keep paying when you stop.`,
      },
      notes: [
        `"Their profession may be a banker, but they still need their own business."`,
        `Most people have a profession and no business at all. That's not a failure; it's just where the work starts.`,
      ],
    },
    {
      kind: `reading`,
      title: `You become what you study`,
      html:
        `<p>A problem with school, Robert says, is that you often become what you study. Study cooking, become a chef. Study law, become a lawyer. Nothing wrong with that, except that too many people forget to mind their own business. <strong>They spend their lives minding someone else's business, and making that person rich.</strong></p>` +
        `<p>Listen to how people talk about getting ahead: "I need a raise." "If only I had a promotion." "I'm going back to school so I can get a better job." "I'll work overtime." "Maybe I can get a second job."</p>` +
        `<p>Sensible ideas, he says. But they all focus on the income column. They only help if the extra money is used to buy income-generating assets.</p>`,
    },
  ],
  apply: {
    scenario: `Profession or business?`,
    items: [
      {
        kind: `sortGroups`,
        prompt: `Profession or business?`,
        groups: [`Profession`, `Business`],
        items: [
          { text: `Working as a nurse`, group: 0 },
          { text: `A flat you rent out`, group: 1 },
          { text: `A job at a bank`, group: 0 },
          { text: `Royalties from a song`, group: 1 },
          { text: `Shares that pay dividends`, group: 1 },
        ],
      },
      {
        kind: `mcq`,
        prompt: `"I'm a banker." "Do you own the bank?" "No." What has this person confused?`,
        options: [
          { text: `Their profession with their business` },
          { text: `Their bank with another bank`, why: `It's about owning vs working.` },
          { text: `Nothing: being a banker is a business`, why: `Only if they own the bank.` },
        ],
        answer: 0,
      },
      {
        kind: `fillBlank`,
        prompt: `Robert's warning about school.`,
        template: `You often become what you [[1]].`,
        blanks: [[`study`]],
        distractors: [`earn`, `eat`],
      },
      {
        kind: `mcq`,
        prompt: `"I'll work overtime and get a second job." When does Robert say ideas like this actually help?`,
        options: [
          { text: `Always`, why: `Only with one condition.` },
          { text: `Never`, why: `They can help, with one condition.` },
          { text: `When the extra money buys income-generating assets` },
        ],
        answer: 2,
      },
      {
        kind: `tapBuild`,
        prompt: `Build the question Robert asks people.`,
        tiles: [`What`, `is`, `your`, `business?`],
        distractors: [`job?`, `salary?`],
      },
      {
        kind: `typeAnswer`,
        prompt: `Most people spend their lives minding whose business? (two words: "someone ______")`,
        answers: [`else's`, `elses`, `else`],
        placeholder: `One word`,
      },
      {
        kind: `findBug`,
        prompt: `Leo, a chef, describes his plan. Which line confuses profession and business?`,
        lines: [`I'm a great chef, and I'll keep getting better.`, `Being a chef is my business, so I'm set.`, `I'll put some of my pay into assets each month.`],
        bug: 1,
        fix: `Being a chef is my profession; my business is my asset column.`,
        explanation: `If he stops cooking, the money stops. That's a profession, not a business.`,
      },
      {
        kind: `orderLines`,
        prompt: `Turning a profession into a business, step by step.`,
        lines: [`Earn with your profession`, `Keep expenses low`, `Buy an asset with the extra`, `Let the asset pay you`],
      },
      {
        kind: `mcq`,
        prompt: `Which of these is income-column thinking?`,
        options: [
          { text: `"Which asset can I buy this year?"`, why: `That's asset column.` },
          { text: `"If only I had a promotion."` },
          { text: `"What's my real business?"`, why: `That's the right question.` },
        ],
        answer: 1,
      },
      {
        kind: `matchPairs`,
        prompt: `Match each person to their business.`,
        pairs: [
          [`Ray Kroc`, `Real estate`],
          [`The car-wash owner`, `The land under the car washes`],
          [`A banker who doesn't own the bank`, `None yet`],
        ],
      },
    ],
  },
  reflect: {
    prompt: `Money move: answer Robert's two questions. "What is your profession?" and "What is your business?" If the second is empty, write the first asset you'd like to put there.`,
    starters: [`My profession:...`, `My business (my asset column):...`, `The first asset I'd like to own:...`],
  },
  deepen: {
    title: `Can't afford risks`,
    summary: `The main reason most people are financially conservative, Robert says ("I can't afford to take risks"), is that they have no financial foundation. They have to cling to their jobs and play it safe. A business of your own, even a tiny asset column, is what slowly gives you room to take smarter risks.`,
  },
  notes: `Source: Kiyosaki, Rich Dad Poor Dad, Lesson 3: profession vs business ("I'm a banker." "Do you own the bank?"), "you often become what you study", minding someone else's business, the income-column ideas (raise, promotion, back to school, overtime, second job) that only help if the extra buys income-generating assets, "I can't afford to take risks" because of no financial foundation. Retold in our own words.`,
};

export default lesson;

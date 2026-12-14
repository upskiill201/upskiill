/**
 * Learner landing pages for the money track: hub /learn-money, one page per
 * topic at /learn-money/<slug>. Built 2026-12-14 from the keyword research in
 * docs/seo/money-keyword-research-2026-12.md: each page targets the head term
 * for one money course ("learn budgeting", "needs vs wants", "learn investing").
 *
 * Not /learn: that is the in-app course player and is login-walled in proxy.ts
 * (see lib/seo/learn.ts for the same rule on /learn-coding and /learn-ai).
 *
 * Claims rules:
 * - Every button goes to onboarding (founder, 2026-12-14: "we want users").
 * - Never say "free" on its own. Teyro has no free plan; it has a 7-day free
 *   trial (backend/src/pro/pro.config.ts PRO_TRIAL_DAYS). Say "free trial".
 * - `path` topics name a live course from the production catalogue
 *   (scripts/seo/data/courses.json). Money Psychology and Make Money Work for
 *   You were not published on 2026-12-14, so those topics are `coming` and
 *   point at a live course instead. Never name either course's source book.
 */

export const LEARN_MONEY_HUB = '/learn-money';
export const MONEY_CHECKED = '2026-12-14';
export const MONEY_START_HREF = '/onboarding/0';
export const MONEY_TRIAL_LINE = '7-day free trial';

export interface MoneyTopic {
  slug: string;
  /** Headings: "Budgeting" */
  label: string;
  /** Mid-sentence: "budgeting" */
  noun: string;
  /** path = a live Teyro course teaches it; coming = no dedicated course yet */
  status: 'path' | 'coming';
  /** The live course title, for `path` topics */
  course?: string;
  /** For `coming` topics: the topic to start with instead */
  startWith?: string;
  /** Meta title, under ~65 characters before the "| Teyro" suffix */
  title: string;
  /** Meta description, under 160 characters */
  description: string;
  h1: string;
  dek: string;
  /** The direct answer under the headline, 40 to 70 words */
  answer: string;
  /** What learning it covers */
  covers: string[];
  /** What changes for you */
  outcomes: string[];
  /** Who the page is for */
  forWho: string[];
  /** Blog posts to read next (slugs, checked at build time) */
  guides: string[];
  faq: { question: string; answer: string }[];
  /** The money question shown in the lesson mock beside the answer; the first choice is the right one */
  question: { prompt: string; choices: string[] };
}

const TOPICS: MoneyTopic[] = [
  {
    slug: 'budgeting',
    label: 'Budgeting',
    noun: 'budgeting',
    status: 'path',
    course: 'Budgeting for Beginners',
    title: 'Learn Budgeting for Beginners in 5 Minutes a Day',
    description:
      'Learn budgeting for beginners with short, game-like lessons: track spending, build a budget that works and stop living paycheck to paycheck.',
    h1: 'Learn budgeting, five minutes at a time',
    dek: 'Know where every dollar goes, stop running out before payday and finally save.',
    answer:
      'Budgeting means giving every dollar a job before the month starts: bills, savings and spending. Beginners learn it fastest by practising a little every day, not by reading one long guide. Teyro’s Budgeting for Beginners course teaches it in short, playable lessons, from tracking your spending to a budget that survives real life.',
    covers: [
      'Tracking where your money really goes',
      'Building a simple monthly budget',
      'The 50/30/20 rule and zero-based budgeting',
      'Planning for bills that are not monthly',
      'Budgeting on an irregular or low income',
      'Fixing a budget that keeps breaking',
    ],
    outcomes: [
      'You know exactly what you can spend this week',
      'Payday stops being a rescue',
      'Savings happen automatically, first',
      'Surprise bills stop turning into debt',
    ],
    forWho: [
      'You have never made a budget, or every one you made fell apart',
      'You live paycheck to paycheck and want a buffer',
      'You want a calm, simple system, not a 40-row spreadsheet',
    ],
    guides: [
      'how-to-budget-for-beginners',
      'how-to-stop-living-paycheck-to-paycheck',
      '50-30-20-rule-budget',
      'zero-based-budgeting-for-beginners',
      'kakeibo-budgeting-method',
      'how-to-stop-spending-money-you-dont-have',
    ],
    faq: [
      {
        question: 'How do I start budgeting as a complete beginner?',
        answer:
          'Track every expense for one month, list your fixed bills, decide how much to save and move it on payday, then split what is left into needs and wants. Check in for ten minutes each week. Keep it simple at first and add detail later.',
      },
      {
        question: 'How long does it take to learn budgeting?',
        answer:
          'The basics take a few days. Making it a habit takes a few months of regular check-ins. Short daily lessons help because you practise often and keep going, rather than reading everything once and forgetting it.',
      },
      {
        question: 'What is the easiest budgeting method?',
        answer:
          'For most beginners, the 50/30/20 rule is the easiest: about half of take-home pay for needs, 30% for wants and 20% for savings and debt. It needs only three numbers, and you can adjust the split to your income.',
      },
    ],
    question: { prompt: 'Payday just landed. What should happen first?', choices: ['Move money to savings', 'Buy what you’ve been eyeing', 'Wait and see what’s left'] },
  },
  {
    slug: 'saving-money',
    label: 'Saving Money',
    noun: 'saving money',
    status: 'path',
    course: 'How to Save Money on a Low Income',
    title: 'Learn How to Save Money, Even on a Low Income',
    description:
      'Learn how to save money with short daily lessons: build an emergency fund, cut costs without misery and save on a low income. Start with a free trial.',
    h1: 'Learn how to save money, even when it’s tight',
    dek: 'Build a buffer, cut costs that don’t matter and make saving automatic.',
    answer:
      'Saving money is less about willpower and more about order: save first, automatically, then spend what is left. Even small amounts build an emergency fund that stops surprises turning into debt. Teyro’s How to Save Money on a Low Income course teaches it in short, playable lessons built for real budgets, not ideal ones.',
    covers: [
      'Paying yourself first, automatically',
      'Building a starter emergency fund',
      'Cutting the costs that matter most',
      'Saving on a low or irregular income',
      'Sinking funds for bills you can see coming',
      'Where to keep savings so they grow',
    ],
    outcomes: [
      'A buffer for surprise bills',
      'Savings that grow every month, even slowly',
      'Fewer money worries at the end of the month',
      'A clear target for every dollar you save',
    ],
    forWho: [
      'You have little or no savings and want to start',
      'You earn a low or uneven income',
      'You keep saving, then spending it all again',
    ],
    guides: [
      'how-to-save-money-fast',
      'how-much-should-i-save-each-month',
      'how-much-should-i-have-saved-by-30',
      'emergency-fund-for-beginners',
      'how-to-save-money-on-a-low-income',
      'how-much-to-save-for-a-house',
    ],
    faq: [
      {
        question: 'How can I save money on a low income?',
        answer:
          'Save a small fixed amount on payday, even $10 a week, cut your biggest flexible costs like food and transport, save every windfall and check for benefits or discounts you qualify for. The habit matters more than the amount at first.',
      },
      {
        question: 'How much should I save each month?',
        answer:
          'A common guideline is 20% of take-home pay, covering your emergency fund, retirement and goals. If that is not possible yet, start with any fixed amount and raise it by 1 to 2% every few months.',
      },
      {
        question: 'How much should be in an emergency fund?',
        answer:
          'Start with a starter fund of $500 to $1,000 for small surprises, then build toward three to six months of essential expenses. Keep it in an easy-access savings account, separate from your everyday account.',
      },
    ],
    question: { prompt: 'Where should your emergency fund live?', choices: ['A separate savings account', 'Your everyday account', 'Invested in one stock'] },
  },
  {
    slug: 'stop-impulse-buying',
    label: 'How to Stop Impulse Buying',
    noun: 'stopping impulse buying',
    status: 'path',
    course: 'How to Stop Impulse Buying',
    title: 'How to Stop Impulse Buying: Learn It in 5 Minutes a Day',
    description:
      'Learn how to stop impulse buying for good: understand your triggers, see the tricks shops use and build a pause that works, in short daily lessons.',
    h1: 'Learn how to stop impulse buying',
    dek: 'See your triggers, beat the tricks shops use and keep money for what you actually want.',
    answer:
      'To stop impulse buying, you learn to spot the moment before you buy: the feeling, the trigger and the trick the shop is using. Then you add a pause, like a 48-hour wish list. Teyro’s How to Stop Impulse Buying course trains that pause in short, game-like lessons until it becomes a habit.',
    covers: [
      'Why we impulse buy: dopamine, boredom and stress',
      'The tricks shops and apps use to rush you',
      'Simple waiting rules that actually work',
      'Online shopping, sales and buy now, pay later',
      'Spending a planned amount without guilt',
      'When it might be more than a habit',
    ],
    outcomes: [
      'Fewer purchases you regret',
      'A calm pause before you buy',
      'More money left for things you value',
      'Shopping that feels like your choice',
    ],
    forWho: [
      'Your cart fills up late at night',
      'Sales and limited offers pull you in',
      'You want to spend less without feeling deprived',
    ],
    guides: [
      'how-to-stop-impulse-buying',
      'how-to-stop-impulse-buying-online',
      'apps-to-stop-impulse-buying',
      'why-do-i-impulse-buy',
      'how-to-stop-spending-money-on-unnecessary-things',
      '30-day-rule-spending',
    ],
    faq: [
      {
        question: 'How do I stop impulse buying?',
        answer:
          'Learn your triggers, then add friction: remove saved cards, delete shopping apps, unsubscribe from sale emails and wait 48 hours before any non-essential purchase. A planned fun-money amount each week keeps it from feeling like punishment.',
      },
      {
        question: 'Why do I impulse buy?',
        answer:
          'Usually because of a feeling or a trigger rather than the item: boredom, stress, a sale timer or an advert. Buying gives a quick lift, and shops are designed to make that lift easy to reach.',
      },
      {
        question: 'Can impulse buying be linked to ADHD?',
        answer:
          'Many people with ADHD report impulsive spending, because ADHD affects pausing and planning. Systems that create the pause for you, like waiting rules and a separate fun-money card, often help more than willpower.',
      },
    ],
    question: { prompt: 'You spot a $60 deal at midnight. Best move?', choices: ['Wish list it for 48 hours', 'Buy it before it’s gone', 'Buy two, it’s a deal'] },
  },
  {
    slug: 'needs-vs-wants',
    label: 'Needs vs Wants',
    noun: 'needs vs wants',
    status: 'path',
    course: 'Needs vs. Wants: Making Better Spending Decisions',
    title: 'Needs vs Wants: Learn to Make Better Spending Decisions',
    description:
      'Learn the difference between needs and wants, and how to use it in your budget, with short daily lessons and real spending scenarios on Teyro.',
    h1: 'Needs vs wants: make every spending decision a better one',
    dek: 'Tell essentials from extras in seconds, then spend on what really matters to you.',
    answer:
      'Needs are what you must have to live safely and keep earning: housing, food, utilities, healthcare and transport to work. Wants make life nicer but are optional. Knowing the difference tells you where you can cut without hurting your life. Teyro’s Needs vs. Wants course trains it with real spending scenarios in short lessons.',
    covers: [
      'Clear definitions of needs and wants',
      'A quick test for the grey areas',
      'Spotting feelings dressed up as needs',
      'Using needs and wants in your budget',
      'Spending on what you value, guilt-free',
      'Teaching kids the difference',
    ],
    outcomes: [
      'Faster, calmer spending decisions',
      'A budget that funds what matters to you',
      'Less money on things you forget about',
      'Wants you enjoy without guilt',
    ],
    forWho: [
      'Money disappears and you’re not sure where',
      'You want to cut back without cutting the joy',
      'You want to teach your kids about money',
    ],
    guides: [
      'needs-vs-wants',
      'needs-vs-wants-examples',
      'value-based-spending',
      'conscious-spending',
      'needs-vs-wants-for-kids',
      'is-a-car-an-asset',
    ],
    faq: [
      {
        question: 'What is the difference between needs and wants?',
        answer:
          'Needs are essentials for health, safety and earning an income, like housing, food, utilities and transport to work. Wants improve comfort or enjoyment but are not essential, like dining out, streaming and new gadgets.',
      },
      {
        question: 'How do I tell if something is a need or a want?',
        answer:
          'Ask what would happen if you went without it. If your health, safety or job would suffer, it is a need. Then check the version: you need a phone, but not the newest model.',
      },
      {
        question: 'How much of my budget should go to needs and wants?',
        answer:
          'A popular starting point is the 50/30/20 rule: about 50% of take-home pay on needs, 30% on wants and 20% on savings and debt. On a low income, needs may take more, and that is fine.',
      },
    ],
    question: { prompt: 'Which one is a need?', choices: ['Rent for a safe home', 'A third streaming service', 'The newest phone model'] },
  },
  {
    slug: 'investing',
    label: 'Investing',
    noun: 'investing',
    status: 'path',
    course: 'How to Understand Investment Risk',
    title: 'Learn Investing for Beginners: Understand Risk First',
    description:
      'Learn investing for beginners the safe way: how risk works, index funds vs ETFs and investing with little money, in short daily lessons on Teyro.',
    h1: 'Learn investing, starting with risk',
    dek: 'Understand how investing really works before you put a dollar in.',
    answer:
      'Investing means owning things that can grow, like shares in many companies, and holding them for years. The key beginner skill is understanding risk: what can go wrong, how diversification helps and why time matters. Teyro’s How to Understand Investment Risk course teaches it in short, playable lessons, so you invest with confidence instead of guesswork.',
    covers: [
      'What investment risk really is',
      'Diversification and why it protects you',
      'Index funds, ETFs, stocks and bonds',
      'Your own risk tolerance',
      'Why time in the market matters',
      'Telling investing apart from gambling and scams',
    ],
    outcomes: [
      'You understand what you own and why',
      'Market drops stop causing panic',
      'You can spot hype and too-good-to-be-true offers',
      'A simple long-term plan you can stick to',
    ],
    forWho: [
      'You have never invested and don’t know where to start',
      'Investing feels like gambling to you',
      'You want to invest small amounts safely',
    ],
    guides: [
      'how-to-invest-with-little-money',
      'index-funds-vs-etfs',
      'is-investing-gambling',
      'what-is-investment-risk',
      'roth-ira-vs-401k',
      'save-or-invest',
    ],
    faq: [
      {
        question: 'How do I start investing as a beginner?',
        answer:
          'Build a small emergency fund and clear high-interest debt first. Then invest a fixed amount every month in a broad, low-cost fund and leave it for years. Learn how risk works before you start, so downturns do not scare you into selling.',
      },
      {
        question: 'Can I start investing with little money?',
        answer:
          'Yes. Many platforms offer fractional shares or funds with no minimum, so you can start with small amounts like $25 a month. Watch fees, which matter more on small balances.',
      },
      {
        question: 'Is investing the same as gambling?',
        answer:
          'No. Long-term, diversified investing means owning parts of real businesses, and it has historically grown over long periods. Short-term trading on tips and hype can behave much more like gambling.',
      },
    ],
    question: { prompt: 'Which one spreads your risk the most?', choices: ['A fund of 500 companies', 'One hot stock', 'A coin a friend tipped'] },
  },
  {
    slug: 'building-wealth',
    label: 'Building Wealth',
    noun: 'building wealth',
    status: 'path',
    course: 'Money Habits That Build Long-Term Wealth',
    title: 'Learn How to Build Wealth With Daily Money Habits',
    description:
      'Learn how to build wealth with the money habits that compound: saving first, avoiding lifestyle creep and investing for decades. Short daily lessons on Teyro.',
    h1: 'Learn how to build wealth, one habit at a time',
    dek: 'The everyday money habits that quietly compound into real wealth.',
    answer:
      'Wealth is built by habits more than income: spending less than you earn, saving first, avoiding lifestyle creep and investing the difference for a long time. Small choices repeated for years compound. Teyro’s Money Habits That Build Long-Term Wealth course trains those habits in short, playable lessons, so they become automatic.',
    covers: [
      'The habits that separate wealth from income',
      'Saving first and automating it',
      'Avoiding lifestyle creep when your pay rises',
      'How compound growth works over decades',
      'Net worth: measuring what you keep',
      'Long-term thinking about money',
    ],
    outcomes: [
      'A savings rate that rises with your income',
      'Money working for you, not against you',
      'A net worth that grows year after year',
      'Calm, long-term money decisions',
    ],
    forWho: [
      'You earn decently but never seem to get ahead',
      'You’re in your 20s or 30s and want a head start',
      'You want habits, not get-rich-quick tricks',
    ],
    guides: [
      'how-to-build-wealth-in-your-20s',
      'net-worth-by-age',
      'money-habits-that-build-wealth',
      'do-millionaires-have-debt',
      'why-the-rich-get-richer',
      'what-do-rich-people-spend-money-on',
    ],
    faq: [
      {
        question: 'How do I start building wealth?',
        answer:
          'Spend less than you earn, save a fixed share of every paycheck automatically, clear high-interest debt and invest for the long term in diversified, low-cost funds. Raise your savings whenever your income rises.',
      },
      {
        question: 'Can you build wealth on an average income?',
        answer:
          'Yes, usually slowly. Saving 15 to 20% of income and investing it for 25 years or more can grow into a large sum because of compounding. Time and consistency matter more than a high salary.',
      },
      {
        question: 'What is the most important money habit?',
        answer:
          'Paying yourself first: moving savings out automatically on payday, before you spend. It makes saving the default, and every other habit gets easier once it is in place.',
      },
    ],
    question: { prompt: 'You just got a raise. What builds wealth?', choices: ['Save half of the raise', 'Upgrade your car', 'Spend it, you earned it'] },
  },
  {
    slug: 'spotting-scams',
    label: 'Spotting Scams',
    noun: 'spotting scams',
    status: 'path',
    course: 'How Scams and Financial Fraud Work',
    title: 'Learn How to Spot Scams and Financial Fraud',
    description:
      'Learn how to spot scams before they cost you: fake texts, calls, websites, investment and romance scams, in short daily lessons on Teyro.',
    h1: 'Learn how to spot scams before they spot you',
    dek: 'Recognise the tricks behind fake texts, calls, websites and investment offers.',
    answer:
      'Most scams share the same signs: unexpected contact, urgency, a request for money or personal details and an unusual way to pay, like gift cards or crypto. Once you know the patterns, you can spot new scams too. Teyro’s How Scams and Financial Fraud Work course teaches those patterns in short, game-like lessons.',
    covers: [
      'The red flags every scam shares',
      'Fake texts, emails, calls and websites',
      'Investment, crypto and romance scams',
      'How scammers use pressure and trust',
      'Protecting your accounts and family',
      'What to do if you’ve been scammed',
    ],
    outcomes: [
      'You can check a message in 60 seconds',
      'Pressure tactics stop working on you',
      'Your accounts are better protected',
      'You can help family members stay safe',
    ],
    forWho: [
      'You get suspicious texts and calls',
      'You want to protect parents or grandparents',
      'You’re about to invest or shop with a new site',
    ],
    guides: [
      'is-this-a-scam',
      'how-to-spot-a-scam',
      'investment-scams',
      'romance-scam',
      'smishing-scams',
      'what-to-do-if-scammed',
    ],
    faq: [
      {
        question: 'How do I know if something is a scam?',
        answer:
          'Look for unexpected contact, urgency, requests for money, passwords or codes, unusual payment methods and offers that are too good to be true. If any appear, stop and contact the organisation through details you find yourself.',
      },
      {
        question: 'What are the most common scams?',
        answer:
          'Common types include fake delivery and bank texts, impersonation calls, investment and crypto scams, romance scams and fake shopping websites. They change their stories often, but the warning signs stay the same.',
      },
      {
        question: 'What should I do if I’ve been scammed?',
        answer:
          'Contact your bank or card provider immediately, change any passwords you shared, report it to the relevant authorities and keep records. Be wary of anyone who offers to recover your money for a fee.',
      },
    ],
    question: { prompt: 'A text says your parcel needs a $2 fee. What now?', choices: ['Check the courier’s own app', 'Tap the link and pay', 'Reply with your address'] },
  },
  {
    slug: 'money-psychology',
    label: 'Money Psychology',
    noun: 'money psychology',
    status: 'coming',
    startWith: 'building-wealth',
    title: 'Money Psychology: Learn Why You’re Not Rich Yet',
    description:
      'Learn money psychology: why you’re not rich yet, scarcity mindset, money anxiety and spending guilt, and the habits that change them.',
    h1: 'Money psychology: why you’re not rich yet',
    dek: 'How your mind shapes every money decision, and how to retrain it.',
    answer:
      'Money psychology is the study of how beliefs, emotions and habits drive money decisions. It explains why people with similar incomes end up in very different places: spending to feel better, avoiding their balance or never investing out of fear. You change it with small actions that prove new beliefs, practised every day until they stick.',
    covers: [
      'Why most people are not rich yet',
      'Rich mindset vs poor mindset',
      'Scarcity mindset and how to shift it',
      'Money anxiety and spending guilt',
      'Status spending and comparison',
      'Turning beliefs into better habits',
    ],
    outcomes: [
      'You understand your own money patterns',
      'Less anxiety, more control',
      'Spending that matches your values',
      'Long-term thinking that feels natural',
    ],
    forWho: [
      'You work hard but never seem to get ahead',
      'Money makes you anxious or guilty',
      'You want to understand why you do what you do with money',
    ],
    guides: [
      'why-am-i-not-rich',
      'rich-mindset-vs-poor-mindset',
      'middle-class-trap',
      'what-rich-parents-teach-their-kids-about-money',
      'scarcity-mindset-money',
      'money-anxiety',
    ],
    faq: [
      {
        question: 'Why am I not rich even though I work hard?',
        answer:
          'Wealth comes from the gap between earning and spending, invested over time. If spending rises with income, the gap stays at zero. Fixing that gap, and starting to invest early, matters more than working harder.',
      },
      {
        question: 'What is a scarcity mindset?',
        answer:
          'A scarcity mindset is the feeling that there will never be enough money. It narrows focus to immediate worries and makes long-term planning harder. A small savings buffer and clear facts about your money help shift it.',
      },
      {
        question: 'Can you change your money mindset?',
        answer:
          'Yes. Beliefs change most through small actions that prove them wrong, like saving or investing a small amount automatically. Over months, the new behaviour becomes part of who you are.',
      },
    ],
    question: { prompt: 'Why do most people stay stuck with money?', choices: ['Spending grows with every raise', 'Money is only about luck', 'Budgets never work'] },
  },
  {
    slug: 'make-money-work-for-you',
    label: 'Making Money Work for You',
    noun: 'making money work for you',
    status: 'coming',
    startWith: 'investing',
    title: 'Learn How to Make Money Work for You',
    description:
      'Learn how to make money work for you: assets vs liabilities, compound growth, passive income and investing, explained simply with short daily lessons.',
    h1: 'Learn how to make money work for you',
    dek: 'Turn part of every paycheck into assets that earn while you don’t.',
    answer:
      'Making money work for you means owning things that earn without your constant time: savings that pay interest, investments that grow or pay dividends and, later, other income streams. The skill is learning to buy assets before liabilities and letting returns compound. You learn it best step by step, starting with how investing and risk work.',
    covers: [
      'Assets vs liabilities',
      'Active vs passive income',
      'How compound growth works',
      'Putting savings and investments to work',
      'Reinvesting what your money earns',
      'Avoiding get-rich-quick traps',
    ],
    outcomes: [
      'You know which purchases earn and which cost',
      'Money that grows while you work',
      'A realistic view of passive income',
      'A long-term plan instead of quick fixes',
    ],
    forWho: [
      'Your money sits in a current account doing nothing',
      'You want income beyond your paycheck',
      'You’re tired of passive-income hype and want the real thing',
    ],
    guides: [
      'how-to-make-money-work-for-you',
      'how-the-rich-use-debt',
      'how-to-escape-the-rat-race',
      'buy-borrow-die',
      'income-producing-assets',
      'how-do-rich-people-avoid-taxes',
    ],
    faq: [
      {
        question: 'What does make money work for you mean?',
        answer:
          'It means putting money into things that earn more money without your constant effort, such as interest-paying savings, investments and businesses, so you earn from your assets as well as your time.',
      },
      {
        question: 'What is the difference between an asset and a liability?',
        answer:
          'An asset puts money in your pocket or grows in value, like an index fund. A liability takes money out, like a car loan or an expensive phone contract. Building wealth means buying assets first.',
      },
      {
        question: 'Is passive income realistic?',
        answer:
          'Some is, like interest and dividends from investments, but it usually takes years of saving and investing to build. Be wary of anyone selling fast, effortless passive income; that is a common sign of a scam.',
      },
    ],
    question: { prompt: 'Which one puts money in your pocket?', choices: ['An index fund paying dividends', 'A new car on a loan', 'A bigger TV'] },
  },
];

/* ── Integrity: unique slugs, known start topics, path topics name a course ── */
{
  const seen = new Set<string>();
  for (const t of TOPICS) {
    if (seen.has(t.slug)) throw new Error(`learnMoney: duplicate slug "${t.slug}"`);
    seen.add(t.slug);
    if (t.status === 'path' && !t.course) throw new Error(`learnMoney: "${t.slug}" is a path with no course`);
    if (t.status === 'coming' && !TOPICS.some((o) => o.slug === t.startWith && o.status === 'path'))
      throw new Error(`learnMoney: "${t.slug}" must start with a live path topic`);
    if (t.description.length > 160) throw new Error(`learnMoney: "${t.slug}" description is ${t.description.length} chars`);
  }
}

export const MONEY_TOPICS = TOPICS;
const BY_SLUG = new Map(TOPICS.map((t) => [t.slug, t]));
export const getMoneyTopic = (slug: string) => BY_SLUG.get(slug) ?? null;
export const moneyPath = (t: MoneyTopic) => `${LEARN_MONEY_HUB}/${t.slug}`;
export const allMoneyPaths = () => [LEARN_MONEY_HUB, ...TOPICS.map(moneyPath)];

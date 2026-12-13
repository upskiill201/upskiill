/**
 * Onboarding goals ("Why are you learning X?"), as the server knows them.
 * Mirrors frontend/lib/onboarding/goals.ts: the id the screen sends, and the
 * phrase Tey's emails use ("your plan to build real wealth"). Since
 * 2026-12-13 the goals come per topic; the pre-2026-12-13 ids stay valid for
 * saved answers.
 */
export const GOAL_PHRASE: Record<string, string> = {
  'money-rich': 'build real wealth',
  'money-freedom': 'reach financial freedom',
  'money-debt': 'get out of debt',
  'money-invest': 'invest for your future',
  'code-job': 'land a job in tech',
  'code-build': 'build your own app',
  'code-automate': 'automate the boring work',
  'code-grow': 'grow in your job',
  'ai-faster': 'work faster with AI',
  'ai-keep-up': 'keep up with AI',
  'ai-build': 'build things with AI',
  'ai-job': 'get a job in AI',
  'career-job': 'land a better job',
  'career-promoted': 'get promoted',
  'career-pay': 'earn a higher salary',
  'career-change': 'change careers',
  'comm-confident': 'speak with confidence',
  'comm-write': 'write clearly at work',
  'comm-persuade': 'persuade people',
  'comm-shine': 'shine in interviews and meetings',
  'lead-team-well': 'lead your team well',
  'lead-manager': 'become a manager',
  'lead-hard-talks': 'handle hard conversations',
  'lead-deliver': 'build a team that delivers',
  'biz-start': 'start your own business',
  'biz-grow': 'grow your business',
  'biz-profit': 'make more profit',
  'biz-side': 'earn on the side',
  'neg-worth': "get paid what you're worth",
  'neg-deals': 'win better deals',
  'neg-conflict': 'handle conflict calmly',
  'neg-stand-up': 'stand up for yourself',
  'grow-at-work': 'grow in your career',
  'build-my-own': 'build your own thing',
  'tech-job': 'land a new job',
  'stay-sharp': 'keep your brain sharp',
  'money': 'take control of your money',
  'lead-team': 'lead a team',
  'speak-confidently': 'speak with confidence',
  'keep-up-ai': 'keep up with AI',
};

export const GOAL_IDS = Object.keys(GOAL_PHRASE) as readonly string[];

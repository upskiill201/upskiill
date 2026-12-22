/**
 * One community per TOPIC, never one per course (founder, 2026-12-17).
 *
 * Everyone learning Python, JavaScript or React shares the Coding community,
 * so the room is busy from day one instead of split across dozens of quiet
 * ones. A learner is in from the moment their plan (or free trial) is running
 * and they've picked a course in the topic.
 *
 * The rule that files a course under a topic is the website's `subjectOf`
 * (frontend/lib/courses/subjects.ts). Keep the two in step, along with the
 * SQL copy in migration 20261217120000_topic_communities.
 */

export type TopicId =
  | 'coding'
  | 'ai'
  | 'data'
  | 'money'
  | 'leadership'
  | 'communication'
  | 'negotiation'
  | 'business'
  | 'career'
  | 'skills';

export interface Topic {
  id: TopicId;
  name: string;
  /** The About text a new community starts with. */
  about: string;
}

export const TOPICS: readonly Topic[] = [
  { id: 'coding', name: 'Coding', about: 'For everyone learning to code. Ask when you’re stuck, share what you built, help the person behind you.' },
  { id: 'ai', name: 'AI', about: 'For everyone learning to use AI and build with it. Swap prompts, share what worked, ask about what didn’t.' },
  { id: 'data', name: 'Data', about: 'For everyone learning SQL, data science and machine learning. Bring your queries, charts and questions.' },
  { id: 'money', name: 'Personal finance', about: 'For everyone getting better with money. Share wins, habits and honest questions.' },
  { id: 'leadership', name: 'Leadership', about: 'For everyone learning to lead, with or without the title. Real situations welcome.' },
  { id: 'communication', name: 'Communication', about: 'For everyone learning to speak and write so people listen. Practise here first.' },
  { id: 'negotiation', name: 'Negotiation', about: 'For everyone learning to ask for more and handle conflict calmly.' },
  { id: 'business', name: 'Business', about: 'For everyone testing, pricing and growing something of their own.' },
  { id: 'career', name: 'Career', about: 'For everyone getting hired and getting ahead.' },
  { id: 'skills', name: 'More skills', about: 'For everyone learning something a little different.' },
];

const BY_ID = new Map(TOPICS.map((t) => [t.id as string, t]));

export function topicById(id: string | null | undefined): Topic | null {
  return (id && BY_ID.get(id)) || null;
}

const DATA_TITLE = /\b(sql|databases?|data science|dataset|machine learning|analytics)\b/i;

/** The topic a course belongs to. Every course has one: the last is the catch-all. */
export function topicOf(course: { category?: string | null; title?: string | null }): TopicId {
  const c = (course.category ?? '').trim().toLowerCase();
  if (/\bai\b|artificial intelligence/.test(c)) return 'ai';
  if (/financ|money|budget|invest/.test(c)) return 'money';
  if (/lead|manag/.test(c)) return 'leadership';
  if (/negotiat|conflict/.test(c)) return 'negotiation';
  if (/communicat|speak|writ/.test(c)) return 'communication';
  if (/business|entrepreneur|startup|marketing|sales/.test(c)) return 'business';
  if (/career|job|interview/.test(c)) return 'career';
  if (/data|machine learning/.test(c)) return 'data';
  if (/cod|program|develop|software|web|mobile|engineer|python|javascript/.test(c)) {
    return DATA_TITLE.test(course.title ?? '') ? 'data' : 'coding';
  }
  return 'skills';
}

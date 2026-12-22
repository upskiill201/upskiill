/** What happened while you were away: the list, how many are new, and where each one leads. */
import { useCallback, useMemo, useState } from 'react';
import type { Href } from 'expo-router';
import useSWR, { useSWRConfig } from 'swr';
import type { ArtName } from '~/components/Art';
import { color } from '~/theme/tokens';
import { api } from './api';
import { HOME } from './nav';
import type { Sound } from './sounds';
import { storage } from './storage';

export interface Notice {
  id: string;
  type: string;
  title: string | null;
  body: string | null;
  isRead: boolean;
  createdAt: string;
  actor: { id: string; fullName: string; avatarUrl: string | null } | null;
  url?: string | null;
  deepLink?: string | null;
}
interface Page {
  total: number;
  pageSize: number;
  items: Notice[];
}

export const LIST = '/api/notifications?scope=learner';
const UNREAD = '/api/notifications/unread-count?scope=learner';
const NONE: Notice[] = [];

const CLEARED = 'notices:cleared';
const cleared = () => JSON.parse(storage.get(CLEARED) ?? '[]') as string[];

/** About the website's own app and prices: nothing to do with someone holding this one. */
const ELSEWHERE = new Set(['TEY_REACH', 'TEY_PRO_OFFER']);

export function useUnread(): number {
  return useSWR<{ unreadCount: number }>(UNREAD).data?.unreadCount ?? 0;
}

export function useNotices() {
  const { mutate } = useSWRConfig();
  const first = useSWR<Page>(LIST, { revalidateOnFocus: false });
  const [more, setMore] = useState({ page: 1, items: NONE });
  const [loading, setLoading] = useState(false);
  const { data } = first;
  const [gone, setGone] = useState(cleared);
  const all = useMemo(() => {
    const seen = new Set<string>(gone);
    return [...(data?.items ?? []), ...more.items].filter((n) => !seen.has(n.id) && seen.add(n.id) && !ELSEWHERE.has(n.type));
  }, [data, more.items, gone]);
  const left = data !== undefined && data.total > more.page * data.pageSize;

  const loadMore = async () => {
    if (!left || loading) return;
    setLoading(true);
    try {
      const next = await api<Page>(`${LIST}&page=${more.page + 1}`);
      setMore({ page: more.page + 1, items: [...more.items, ...next.items] });
    } catch {
      // Scrolling again asks again.
    }
    setLoading(false);
  };

  /** The badge goes the moment the list is looked at; the rows keep their mark until it's closed. */
  const seeAll = useCallback(() => {
    void mutate(UNREAD, { unreadCount: 0 }, { revalidate: false });
    void api('/api/notifications/mark-read', { method: 'POST', body: { scope: 'learner' } }).catch(() => mutate(UNREAD));
  }, [mutate]);
  const settle = useCallback(() => void mutate<Page>(LIST, (p) => p && { ...p, items: p.items.map((n) => ({ ...n, isRead: true })) }, { revalidate: false }), [mutate]);

  /** Swiped away: off this phone's list. The server has no way to forget one. */
  const clear = useCallback((id: string) => {
    const next = [id, ...cleared()].slice(0, 400);
    storage.set(CLEARED, JSON.stringify(next));
    setGone((g) => [id, ...g]);
  }, []);

  return { ...first, all, clear, left, loading, loadMore, seeAll, settle };
}

// ── What it says ────────────────────────────────────────────────────────

/** What a person did, after their name. Everything else writes its own headline. */
const DID: Record<string, string> = {
  REPLY: 'answered you',
  COMMENT: 'answered your post',
  MENTION: 'mentioned you',
  POST_LIKE: 'liked your post',
  COMMENT_LIKE: 'liked your answer',
  ANNOUNCEMENT: 'has news for everyone',
  FOLLOW: 'started following you',
  CREATOR_NUDGE: 'sent you a nudge',
  CREATOR_CHEER: 'is cheering you on',
};

/** Tey's reminders: the body is the line worth reading, the title only names it. */
const REMINDERS = new Set([
  'TEY_STREAK_AT_RISK',
  'TEY_STREAK_CRITICAL',
  'TEY_DAILY_GOAL_INCOMPLETE',
  'TEY_INACTIVE_RETURN',
  'TEY_MILESTONE',
  'TEY_STREAK_LOST',
  'TEY_PROGRESS_CELEBRATION',
  'TEY_COURSE_NEAR_COMPLETION',
  'TEY_LESSON_ABANDONED',
  'TEY_STREAK_REPAIR_EXPIRING',
]);

const ABOUT_PLAN = new Set(['TEY_PRO_BILLING', 'TEY_AMBASSADOR', 'TEY_AMBASSADOR_NUDGE']);
/** Everyone in the app has a plan, so here it's "your plan" and never its name on the website. */
export function plainPlan(text: string): string {
  return text
    .replace(/\b([Yy]our) (?:Teyro )?Pro\b/g, '$1 plan')
    .replace(/(^|[.!?]\s+)(?:Teyro )?Pro\b/g, '$1Your plan')
    .replace(/\b(?:Teyro )?Pro\b/g, 'your plan');
}

export function wordsOf(n: Notice): { headline: string; detail: string | null } {
  const say = (t: string | null) => (t && ABOUT_PLAN.has(n.type) ? plainPlan(t) : t)?.trim() || null;
  const [title, body] = [say(n.title), say(n.body)];
  const did = DID[n.type];
  if (did) return { headline: `${n.actor?.fullName ?? 'Someone'} ${did}`, detail: n.type.startsWith('CREATOR_') ? body : (title ?? body) };
  if (REMINDERS.has(n.type)) return { headline: body ?? title ?? 'Tey left you a note', detail: null };
  return { headline: title ?? body ?? 'News from Teyro', detail: title ? body : null };
}

const LOOKS: [RegExp, ArtName, string][] = [
  [/^TEY_LEAGUE/, 'trophy', color.amber],
  [/FREEZE/, 'ice', color.brand],
  [/^TEY_(STREAK|DAILY|INACTIVE|BUDDY_STREAK)/, 'flame', color.amber],
  [/^TEY_DUEL/, 'xp', color.purple],
  [/^TEY_SQUAD_GOAL/, 'gift', color.green],
  [/^TEY_SQUAD/, 'people', color.green],
  [/^TEY_(BUDDY_NUDGE|.*REACH)|CREATOR_NUDGE/, 'bell', color.amber],
  [/CHEER|NUDGE_WORKED|HELP_WORKED|INSPIRED/, 'heart', color.red],
  [/^TEY_HELP_REQUEST/, 'question', color.brand],
  [/^TEY_(BUDDY|AMBASSADOR)|^FOLLOW$/, 'friends', color.green],
  [/^TEY_PRO/, 'card', color.indigo],
  [/PHOTO/, 'avatar', color.purple],
  [/ANNOUNCEMENT/, 'bell', color.red],
  [/COMMUNITY|REPLY|COMMENT|MENTION/, 'bubbles', color.brand],
  [/LIKE/, 'heart', color.red],
  [/^TEY_(MILESTONE|PROGRESS)/, 'badge', color.amber],
  [/COURSE|LESSON/, 'book', color.brand],
];
export function lookFor(type: string): { art: ArtName; tone: string } {
  if (type === 'SUPPORT_REPLY') return { art: 'lifebuoy', tone: color.red };
  const hit = LOOKS.find(([r]) => r.test(type));
  return hit ? { art: hit[1], tone: hit[2] } : { art: 'bell', tone: color.amber };
}

/** Each kind has a sound of its own, so an ear can tell who's calling. */
export function soundFor(type: string): Sound {
  if (/^TEY_LEAGUE/.test(type)) return 'noteLeague';
  if (/STREAK|FREEZE|DAILY/.test(type)) return 'noteStreak';
  if (/BUDDY|FOLLOW|CHEER|NUDGE|DUEL|SQUAD_(INVITE|JOINED)|INSPIRED|AMBASSADOR/.test(type)) return 'noteFriend';
  if (/GOAL_MET|MILESTONE|PROGRESS|PHOTO/.test(type)) return 'noteReward';
  if (/REPLY|COMMENT|MENTION|LIKE|COMMUNITY|HELP|ANNOUNCEMENT/.test(type)) return 'noteTalk';
  return 'noteTey';
}

/** The one thing to do about it, right there on the row. */
export type Act = { kind: 'accept' | 'follow'; label: string; done: string; who: string } | { kind: 'go'; label: string; to: Href };
export function actOf(n: Notice): Act | null {
  const to = placeOf(n.url ?? n.deepLink);
  const who = n.actor?.id;
  if (n.type === 'TEY_BUDDY_REQUEST') return who ? { kind: 'accept', label: 'Yes!', done: 'Friends', who } : null;
  if (n.type === 'FOLLOW') return who ? { kind: 'follow', label: 'Follow', done: 'Following', who } : null;
  if (/^TEY_(NETWORK_CHEER|BUDDY_LEARNED|BUDDY_ACCEPTED|NUDGE_WORKED)$/.test(n.type)) return who ? { kind: 'go', label: n.type === 'TEY_NETWORK_CHEER' ? 'Cheer back' : 'Cheer', to: { pathname: '/u/[id]', params: { id: who } } } : null;
  if (/^TEY_(BUDDY_NUDGE|BUDDY_STREAK|STREAK_(AT_RISK|CRITICAL)|DAILY|INACTIVE|LESSON_ABANDONED|COURSE_NEAR)|^CREATOR_NUDGE$/.test(n.type)) return { kind: 'go', label: 'Learn', to: HOME };
  if (/^TEY_LEAGUE_(PASSED|ENDING|CLIMB)$/.test(n.type)) return { kind: 'go', label: 'Race', to: '/leagues' };
  if (!to) return null;
  if (n.type === 'TEY_DUEL_RECEIVED') return { kind: 'go', label: 'Play', to };
  if (/^TEY_SQUAD_INVITE$/.test(n.type)) return { kind: 'go', label: 'Join', to };
  if (/^(REPLY|COMMENT|MENTION)$/.test(n.type)) return { kind: 'go', label: 'Reply', to };
  if (n.type === 'TEY_HELP_REQUEST') return { kind: 'go', label: 'Help', to };
  return null;
}

// ── Where it leads ──────────────────────────────────────────────────────

/** The server names pages of the website; this is the same place in the app, or null when the app has no such place. */
export function placeOf(url: string | null | undefined): Href | null {
  if (!url?.startsWith('/')) return null;
  const { pathname, searchParams: q } = new URL(url, 'https://teyro.app');
  const [a, b, c, d, e] = pathname.split('/').filter(Boolean).map(decodeURIComponent);
  if (a === 'learn') {
    const lessonId = q.get('lesson');
    const section = q.get('section');
    if (b && c === 'test') return { pathname: '/test/[courseId]', params: { courseId: b, ...(section && { section }) } };
    if (b && lessonId) return { pathname: '/lesson/[courseId]/[lessonId]', params: { courseId: b, lessonId } };
    return HOME;
  }
  if (a !== 'dashboard') return null;
  switch (b) {
    case undefined:
      return HOME;
    case 'network': {
      if (c === 'duel' && d) return { pathname: '/duel/[id]', params: { id: d } };
      const code = q.get('squad');
      return code ? { pathname: '/squad', params: { code } } : '/friends';
    }
    case 'community':
      if (d === 'p' && e) return { pathname: '/post/[id]', params: { id: e } };
      return c ? { pathname: '/community/[courseId]', params: { courseId: c } } : '/friends';
    case 'u':
      return c ? { pathname: '/u/[id]', params: { id: c } } : '/friends';
    case 'help':
      return c ? { pathname: '/help/[id]', params: { id: c } } : '/help';
    case 'profile':
      return q.has('avatar') ? '/edit-profile' : url.endsWith('#invite') ? '/people' : '/you';
    case 'feed':
      return '/friends';
    case 'leaderboards':
      return '/leagues';
    case 'quests':
      return '/quests';
    case 'streak':
      return '/streak';
    case 'shop':
      return '/shop';
    case 'settings':
      return '/settings';
    case 'ambassador':
      return '/ambassador';
    case 'certificates':
      return '/certificates';
    default:
      return null;
  }
}

export type When = 'Today' | 'This week' | 'Earlier';
export function whenOf(iso: string, now = new Date()): When {
  const today = new Date(now).setHours(0, 0, 0, 0);
  const at = Date.parse(iso);
  return at >= today ? 'Today' : at >= today - 6 * 86_400_000 ? 'This week' : 'Earlier';
}

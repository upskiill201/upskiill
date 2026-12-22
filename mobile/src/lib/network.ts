/** Friends: buddies, what they're learning, squads and duels. */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppState, Share } from 'react-native';
import useSWR, { useSWRConfig } from 'swr';
import { play } from '~/lib/sounds';
import type { Activity, Buddies, Buddy, Classmate, Duel, DuelLesson, DuelSummary, Feed, Learner, Match, Person, Relation, Review, Squad, Suggestion, Timeline } from '~/shared/network-types';
import { api, apiOrigin } from './api';
import { daysWord } from './habits';
import { newFriend } from './moments';
import { storage } from './storage';

const enc = encodeURIComponent;
export const netKeys = {
  buddies: '/api/network/buddies',
  feed: '/api/network/feed',
  suggestions: '/api/network/suggestions',
  cohort: '/api/network/cohort',
  squad: '/api/network/squad',
  duels: '/api/network/duels',
  duel: (id: string) => `/api/network/duels/${enc(id)}`,
  duelLessons: (buddyId: string) => `/api/network/duels/options/${enc(buddyId)}`,
  timeline: (id: string) => `/api/network/users/${enc(id)}/timeline`,
  learner: (id: string) => `/api/social/users/${enc(id)}`,
  blocks: '/api/safety/blocks',
};

// ── Reading ─────────────────────────────────────────────────────────────

/** Live while it's on screen: a buddy starting a lesson lights their seat. */
export const useBuddies = (live = false) => useSWR<Buddies>(netKeys.buddies, { refreshInterval: live ? 45_000 : 0 });
export const useFeed = () => useSWR<Feed>(netKeys.feed);
export const useSuggestions = () => useSWR<{ people: Suggestion[] }>(netKeys.suggestions);
export const useCohort = () => useSWR<{ members: Classmate[] }>(netKeys.cohort);
export const useSquad = () => useSWR<{ squad: Squad | null }>(netKeys.squad);
export const useDuels = () => useSWR<{ duels: DuelSummary[] }>(netKeys.duels);
export const useDuel = (id: string) => useSWR<Duel>(netKeys.duel(id), { revalidateOnFocus: false });
export const useDuelLessons = (buddyId: string | null) => useSWR<{ lessons: DuelLesson[] }>(buddyId ? netKeys.duelLessons(buddyId) : null, { revalidateOnFocus: false });
export const useTimeline = (id: string) => useSWR<Timeline>(netKeys.timeline(id));
export const useLearner = (id: string) => useSWR<Learner>(netKeys.learner(id));
export const useBlocks = () => useSWR<{ people: Person[] }>(netKeys.blocks);

/** People whose words and faces this learner never sees. */
export function useHidden(): ReadonlySet<string> {
  const { data } = useBlocks();
  return useMemo(() => new Set(data?.people?.map((p) => p.id)), [data]);
}

/** How many people are waiting for an answer: requests, and duels where it's my turn. */
export function useFriendsWaiting(): number {
  const { data } = useBuddies();
  const { data: duels } = useDuels();
  return (data?.incoming?.length ?? 0) + (duels?.duels?.filter((d) => d.myTurn).length ?? 0);
}

// ── Doing ───────────────────────────────────────────────────────────────

const post = <T>(path: string, body?: unknown) => api<T>(path, { method: 'POST', body: body ?? {} });
const drop = <T>(path: string) => api<T>(path, { method: 'DELETE' });

export const cheer = (id: string) => post<{ cheered: boolean; cheerCount: number }>(`/api/network/activities/${enc(id)}/cheer`);
export const startDuel = (buddyId: string, lessonId: string) => post<{ id: string }>(netKeys.duels, { buddyId, lessonId });
export const answerDuel = (id: string, answers: Record<string, string>) => post<Duel>(`${netKeys.duel(id)}/answers`, { answers });
export const inviteToSquad = (buddyId: string) => post(`/api/network/squad/invite/${enc(buddyId)}`);
export const shareWork = (lessonId: string, language: 'python' | 'sql', code: string) => post('/api/network/share', { lessonId, language, code });
/** The server takes this much code and no more. */
export const CODE_MAX = 2000;

export type ReportTarget = 'USER' | 'POST' | 'COMMENT' | 'ACTIVITY' | 'SQUAD';
export type ReportReason = 'UNKIND' | 'SPAM' | 'UNSAFE' | 'OTHER';
export const report = (target: ReportTarget, targetId: string, reason: ReportReason) => post('/api/safety/reports', { target, targetId, reason });

/** Saying yes to someone who asked: they sit down now, not when the server has heard. */
export function asked(b: Buddies, id: string): Buddies {
  const who = b.incoming.find((p) => p.id === id);
  if (!who) return b;
  return { ...b, incoming: b.incoming.filter((p) => p.id !== id), buddies: [...b.buddies, { ...who, streakTogether: 0, learnedToday: false, nudgedToday: false, canNudge: false }] };
}

/** People they said "not now" to. Kept on the phone, so nobody is suggested twice. */
const PASSED = 'people:passed';
export const passedOver = (): string[] => JSON.parse(storage.get(PASSED) ?? '[]') as string[];
export const passOver = (id: string) => storage.set(PASSED, JSON.stringify([id, ...passedOver().filter((x) => x !== id)].slice(0, 200)));

/** Everything that changes who you're connected to. Each one throws with words to show. */
export function useFriendActions() {
  const { mutate } = useSWRConfig();
  return useMemo(() => {
    const again = (id?: string) => {
      for (const k of [netKeys.buddies, netKeys.suggestions, netKeys.feed, netKeys.duels, netKeys.squad]) void mutate(k);
      if (id) {
        void mutate(netKeys.timeline(id));
        void mutate(netKeys.learner(id));
      }
    };
    return {
      refresh: again,
      /** Asks, or says yes when they already asked. */
      ask: async (id: string, courseId?: string) => {
        // Every screen shows it at once; if the server says no, it all goes back.
        let buddies: Buddies | undefined;
        let timeline: Timeline | undefined;
        void mutate<Buddies>(netKeys.buddies, (b) => ((buddies = b), b && asked(b, id)), { revalidate: false });
        void mutate<Timeline>(netKeys.timeline(id), (t) => ((timeline = t), t && { ...t, relation: { ...t.relation, status: t.relation.status === 'INCOMING' ? 'BUDDIES' : 'OUTGOING' } }), { revalidate: false });
        try {
          const r = await post<Relation>(`/api/network/buddies/${enc(id)}`, courseId ? { courseId } : {});
          // They'd asked first: now it's official, and worth a moment.
          const who = buddies?.incoming.find((p) => p.id === id);
          if (who && r.status === 'BUDDIES') newFriend.set(who);
          // Not the suggestions: the person just added stays where the finger was.
          for (const k of [netKeys.buddies, netKeys.feed, netKeys.timeline(id), netKeys.learner(id)]) void mutate(k);
          return r;
        } catch (e) {
          if (buddies) void mutate(netKeys.buddies, buddies, { revalidate: false });
          if (timeline) void mutate(netKeys.timeline(id), timeline, { revalidate: false });
          throw e;
        }
      },
      remove: async (id: string) => {
        await drop(`/api/network/buddies/${enc(id)}`);
        const not = (p: Person) => p.id !== id;
        void mutate<Buddies>(netKeys.buddies, (b) => b && { ...b, buddies: b.buddies.filter(not), incoming: b.incoming.filter(not), outgoing: b.outgoing.filter(not) }, { revalidate: false });
        again(id);
      },
      nudge: async (id: string) => {
        await post(`/api/network/buddies/${enc(id)}/nudge`);
        void mutate<Buddies>(netKeys.buddies, (b) => b && { ...b, buddies: b.buddies.map((x) => (x.id === id ? { ...x, nudgedToday: true, canNudge: false } : x)) }, { revalidate: false });
      },
      match: async () => {
        const m = await post<Match>('/api/network/match');
        again(m.person.id);
        return m;
      },
      follow: async (id: string, on: boolean) => {
        await (on ? post(`/api/social/follow/${enc(id)}`) : drop(`/api/social/unfollow/${enc(id)}`));
        void mutate(netKeys.learner(id));
      },
      block: async (who: Person) => {
        await post(`${netKeys.blocks}/${enc(who.id)}`);
        void mutate<{ people: Person[] }>(netKeys.blocks, (b) => ({ people: [who, ...(b?.people ?? []).filter((p) => p.id !== who.id)] }), { revalidate: false });
        again(who.id);
      },
      unblock: async (id: string) => {
        await drop(`${netKeys.blocks}/${enc(id)}`);
        void mutate<{ people: Person[] }>(netKeys.blocks, (b) => ({ people: (b?.people ?? []).filter((p) => p.id !== id) }), { revalidate: false });
        again(id);
      },
      squad: async (change: { create: { name: string; weeklyGoal: number } } | { join: string } | 'leave') => {
        const r =
          change === 'leave'
            ? await drop<{ squad: null }>(netKeys.squad)
            : 'join' in change
              ? await post<{ squad: Squad }>(`${netKeys.squad}/join`, { code: change.join })
              : await post<{ squad: Squad }>(netKeys.squad, change.create);
        void mutate(netKeys.squad, { squad: r.squad }, { revalidate: false });
        again();
      },
    };
  }, [mutate]);
}

export const sorry = (e: unknown) => (e instanceof Error && e.message ? e.message : "That didn't work. Try again in a moment.");

/** A button press that can fail: busy while it runs, and the reason when it doesn't work. */
export function useTry() {
  const [busy, setBusy] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const run = useCallback(async (name: string, work: () => Promise<unknown>): Promise<boolean> => {
    setBusy(name);
    setProblem(null);
    let ok = true;
    try {
      await work();
    } catch (e) {
      setProblem(sorry(e));
      play('error');
      ok = false;
    }
    setBusy(null);
    return ok;
  }, []);
  return { busy, problem, run };
}

/** Cheers and likes: changes at once, goes back if the server says no. */
export function useToggle(on: boolean, count: number, send: (next: boolean) => Promise<unknown>) {
  const [mine, setMine] = useState<boolean | null>(null);
  const lit = mine ?? on;
  return {
    on: lit,
    count: Math.max(0, count + (lit === on ? 0 : lit ? 1 : -1)),
    toggle: () => {
      const next = !lit;
      setMine(next);
      send(next).catch(() => setMine(!next));
    },
  };
}

// ── Learning at the same time ───────────────────────────────────────────

const BEAT_MS = 60_000;

/** Tells buddies I'm in this lesson, and answers with who else is learning now. */
export function useLearningToo(lessonId: string | null): Person[] {
  const [others, setOthers] = useState<Person[]>([]);
  useEffect(() => {
    if (!lessonId) return;
    let live = true;
    const beat = () => {
      if (AppState.currentState === 'background') return;
      void post<{ learningToo?: { id: string; name: string | null; avatar: string | null }[] }>('/api/network/presence', { lessonId })
        .then((r) => live && setOthers((r.learningToo ?? []).map((p) => ({ ...p, name: first(p.name) }))))
        .catch(() => undefined);
    };
    beat();
    const t = setInterval(beat, BEAT_MS);
    return () => {
      live = false;
      clearInterval(t);
      void drop('/api/network/presence').catch(() => undefined);
    };
  }, [lessonId]);
  return others;
}

// ── What the ranking learns from: cards seen and tapped ─────────────────

type CardEvent = { kind: 'IMPRESSION' | 'CTA' | 'PROFILE_OPEN'; activityId: string; position?: number };
const waiting: CardEvent[] = [];
const seen = new Set<string>();
let timer: ReturnType<typeof setTimeout> | null = null;

function flush() {
  if (timer) clearTimeout(timer);
  timer = null;
  const events = waiting.splice(0, 50);
  if (events.length) void post('/api/network/events', { events }).catch(() => undefined);
}

export function noteCard(e: CardEvent) {
  if (e.kind === 'IMPRESSION') {
    if (seen.has(e.activityId)) return;
    seen.add(e.activityId);
  }
  waiting.push(e);
  if (e.kind !== 'IMPRESSION' || waiting.length >= 20) flush();
  else timer ??= setTimeout(flush, 4000);
}

// ── Words and order ─────────────────────────────────────────────────────

export const first = (name: string | null | undefined) => (name ?? '').trim().split(/\s+/)[0] || 'A classmate';

export function ago(iso: string, now = Date.now()): string {
  const s = Math.max(0, (now - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86_400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 604_800) return `${Math.floor(s / 86_400)}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

/** What they did, after their name. */
export function didWhat(a: Activity): string {
  switch (a.type) {
    case 'COURSE_STARTED':
      return 'started a new course';
    case 'LESSON_COMPLETED':
      return a.lessonCount > 1 ? `finished ${a.lessonCount} lessons` : 'finished a lesson';
    case 'STREAK_MILESTONE':
      return `is on a ${a.streakDays ?? 0}-day streak`;
    case 'ACHIEVEMENT_UNLOCKED':
      return 'won an award';
    case 'COURSE_FINISHED':
      return 'finished a whole course';
    case 'WORK_SHARED':
      return 'wrote code that works';
  }
}

/** Quick questions of your own sit between friends' cards. */
const REVIEW_AT = [2, 7];
export type FeedRow = { key: string } & ({ kind: 'activity'; card: Activity; at: number } | { kind: 'review'; review: Review });

export function feedRows(feed: Feed | undefined, hidden: ReadonlySet<string>): FeedRow[] {
  const rows: FeedRow[] = (feed?.items ?? []).filter((c) => !hidden.has(c.author.id)).map((card, at) => ({ key: card.id, kind: 'activity', card, at }));
  (feed?.reviews ?? []).slice(0, REVIEW_AT.length).forEach((review, i) => {
    rows.splice(Math.min(REVIEW_AT[i], rows.length), 0, { key: `review-${review.id}`, kind: 'review', review });
  });
  return rows;
}

/** The evening at the fire, in one line. */
export function fireLine(b: Buddies): string {
  const n = b.buddies.length;
  if (n === 0) return 'Learning sticks better with company.';
  const away = b.buddies.filter((x) => !x.learnedToday);
  if (away.length === 0) return b.meLearnedToday ? 'Everyone learned today. Look at that fire!' : 'Everyone learned today but you.';
  if (away.length === n) return b.meLearnedToday ? 'You lit the fire. Now wake the others!' : 'The fire is nearly out. One lesson brings it back.';
  return away.length === 1 ? `Only ${first(away[0].name)} is missing.` : `${n - away.length} of ${n} learned today.`;
}

/** How high the fire burns, 0–1. An empty camp still has embers. */
export function fireSize(b: Buddies | undefined): number {
  if (!b) return 0.2;
  const lit = b.buddies.filter((x) => x.learnedToday).length + (b.meLearnedToday ? 1 : 0);
  return 0.2 + (0.8 * lit) / (b.buddies.length + 1);
}

export function buddyLine(b: Buddy): string {
  const name = first(b.name);
  const together = b.streakTogether;
  if (b.live) return `In a lesson right now${b.liveLesson ? `: ${b.liveLesson}` : ''}.`;
  if (b.learnedToday) return together > 0 ? `${daysWord(together)} in a row, both of you.` : `${name} learned today.`;
  if (b.nudgedToday) return `You nudged ${name} today. Now it's their move.`;
  return `${name} hasn't learned today.${together > 0 ? ` Your ${daysWord(together)} together ${together === 1 ? 'is' : 'are'} at risk.` : ''}`;
}

export type DuelEnd = 'won' | 'lost' | 'tied' | 'waiting' | 'over';
export function duelEnd(d: Pick<Duel, 'status' | 'myScore' | 'theirScore'>): DuelEnd {
  if (d.status === 'EXPIRED' || d.status === 'DECLINED') return 'over';
  if (d.status !== 'DONE' || d.myScore === null || d.theirScore === null) return 'waiting';
  return d.myScore > d.theirScore ? 'won' : d.myScore < d.theirScore ? 'lost' : 'tied';
}

/** A squad code out of whatever was typed or pasted: the code, or the whole link. */
export function squadCode(text: string): string {
  const link = text.match(/[?&]squad=([^&\s]+)/);
  return (link ? decodeURIComponent(link[1]) : text).replace(/[^a-z0-9_-]/gi, '').slice(0, 24);
}

const site = (q: string) => `${apiOrigin}/dashboard/network?${q}`;
const tell = (words: string, link: string) => void Share.share({ message: `${words}\n${link}` }).catch(() => undefined);
export const shareInvite = (me: string, courseId?: string | null) => tell("I'm learning on Teyro and saved you a seat. Come learn with me!", site(`invite=${enc(me)}${courseId ? `&course=${enc(courseId)}` : ''}`));
export const shareSquad = (squad: Pick<Squad, 'name' | 'inviteCode'>) => tell(`Join my squad "${squad.name}" on Teyro. We fill one chest together every week.`, site(`squad=${enc(squad.inviteCode)}`));

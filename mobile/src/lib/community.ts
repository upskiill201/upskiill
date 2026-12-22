/** Topic communities: posts, comments, boards. */
import { useCallback, useMemo, useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import type { ArtName } from '~/components/Art';
import type { About } from '~/components/friends/SafetySheet';
import type { Boards, Bootstrap, Comment, FeedItem, FullPost, MyCommunity, Poll, Post, PostPage } from '~/shared/community-types';
import { color, mix } from '~/theme/tokens';
import { api, ApiError } from './api';
import { fileFrom } from './file';

const enc = encodeURIComponent;
export type Sort = 'new' | 'top' | 'unanswered';
const query = (o: Record<string, string | number | null>) =>
  Object.entries(o)
    .flatMap(([k, v]) => (v ? [`${k}=${enc(String(v))}`] : []))
    .join('&');

const comKeys = {
  mine: '/api/community/my',
  course: (courseId: string, sort: Sort, type: string | null) => `/api/community/course/${enc(courseId)}/bootstrap?${query({ sort, type })}`,
  boards: (id: string) => `/api/community/${enc(id)}/leaderboards`,
  post: (id: string) => `/api/posts/${enc(id)}`,
  comments: (id: string) => `/api/posts/${enc(id)}/comments?page=1`,
  feed: '/api/feed?page=1',
};

export const useMyCommunities = () => useSWR<{ communities: MyCommunity[] }>(comKeys.mine);
export const useCommunityFeed = (on: boolean) => useSWR<{ items: FeedItem[] }>(on ? comKeys.feed : null);
export const useBoards = (id: string | null) => useSWR<Boards>(id ? comKeys.boards(id) : null);
export const usePost = (id: string) => useSWR<FullPost>(comKeys.post(id));
export const useComments = (id: string) => useSWR<{ total: number; pageSize: number; comments: Comment[] }>(comKeys.comments(id));

const uniq = <T extends { id: string }>(list: T[]) => [...new Map(list.map((p) => [p.id, p])).values()];
const NONE: Post[] = [];

/** A topic's community, by any of its courses or the topic itself, with more posts as you scroll. */
export function useCommunity(courseId: string, sort: Sort, type: string | null) {
  const base = useSWR<Bootstrap>(comKeys.course(courseId, sort, type), { keepPreviousData: true });
  const key = `${courseId}|${sort}|${type ?? ''}`;
  const [more, setMore] = useState({ key, page: 1, posts: NONE });
  const [loading, setLoading] = useState(false);
  const { page, posts: older } = more.key === key ? more : { page: 1, posts: NONE };
  const newest = base.data?.posts;
  const posts = useMemo(() => uniq([...(newest?.posts ?? []), ...older]), [newest, older]);
  const id = base.data?.community.id;
  const left = newest !== undefined && newest.total > page * newest.pageSize;
  const loadMore = async () => {
    if (!id || !left || loading) return;
    setLoading(true);
    try {
      const p = await api<PostPage>(`/api/community/${enc(id)}/posts?${query({ sort, type, page: page + 1 })}`);
      setMore({ key, page: page + 1, posts: [...older, ...p.posts] });
    } catch {
      // Scrolling again asks again.
    }
    setLoading(false);
  };
  return { ...base, posts, left, loading, loadMore };
}

export interface Locked {
  /** What's missing: a course in this topic, a running plan, or (the older rule, still live) a few lessons. */
  reason: 'COURSE' | 'PLAN' | 'LESSONS';
  /** Lessons still to finish, and in which course. */
  left?: number;
  courseId?: string;
  topic: string;
  name: string;
  members: number;
}

/** Says what's missing when a learner isn't in. The server has had two rules for this, and the app reads both. */
export function lockedFrom(e: unknown): Locked | null {
  if (!(e instanceof ApiError) || (e.body?.error as { code?: string } | undefined)?.code !== 'COMMUNITY_LOCKED') return null;
  const { reason, topic, communityName, memberCount, lessonsNeeded, lessonsDone, courseId } = e.body as Record<string, unknown>;
  if (lessonsNeeded !== undefined)
    return { reason: 'LESSONS', topic: '', name: String(communityName ?? 'this'), members: Number(memberCount ?? 0), left: Math.max(1, Number(lessonsNeeded) - Number(lessonsDone ?? 0)), courseId: courseId ? String(courseId) : undefined };
  return { reason: reason === 'PLAN' ? 'PLAN' : 'COURSE', topic: String(topic ?? ''), name: String(communityName ?? 'this'), members: Number(memberCount ?? 0) };
}

/** Each topic's drawing and colour. */
const ROOMS: Record<string, { art: ArtName; tone: string }> = {
  coding: { art: 'code', tone: color.brand },
  ai: { art: 'spark', tone: color.purple },
  data: { art: 'pie', tone: color.indigo },
  money: { art: 'coins', tone: mix(color.green, 88, color.ink) },
  leadership: { art: 'mountain', tone: color.red },
  communication: { art: 'mic', tone: mix(color.green, 50, color.brand) },
  negotiation: { art: 'bubbles', tone: mix(color.red, 55, color.violet) },
  business: { art: 'briefcase', tone: color.indigo },
  career: { art: 'badge', tone: mix(color.amber, 60, color.red) },
};
export const roomOf = (topic: string | null | undefined) => ROOMS[topic ?? ''] ?? { art: 'people' as ArtName, tone: color.purple };

// ── Doing ───────────────────────────────────────────────────────────────

const post = <T>(path: string, body?: unknown) => api<T>(path, { method: 'POST', body: body ?? {} });
const drop = <T>(path: string) => api<T>(path, { method: 'DELETE' });
type Paid = { xpAwarded?: { xp: number } };

const like = (path: string) => (on: boolean) => (on ? post(path) : drop(path));
/** The community a course belongs to (one per topic). */
export const communityOf = async (courseId: string) => (await api<Bootstrap>(comKeys.course(courseId, 'new', null))).community.id;

export const likePost = (id: string) => like(`/api/posts/${enc(id)}/like`);
export const likeComment = (id: string) => like(`/api/comments/${enc(id)}/like`);
export const vote = (id: string, optionId: string) => post<{ options: Poll['options']; votedOptionId: string }>(`/api/posts/${enc(id)}/vote`, { optionId });

export interface Draft {
  postType: string;
  title?: string;
  contentText: string;
  images?: string[];
  pollOptions?: { text: string }[];
  lessonId?: string;
  courseId?: string;
}

export function useCommunityActions() {
  const { mutate } = useSWRConfig();
  const lists = useCallback(() => void mutate((k) => typeof k === 'string' && /^\/api\/(community|feed)/.test(k)), [mutate]);
  return useMemo(() => {
    const thread = (postId: string) => {
      void mutate(comKeys.comments(postId));
      void mutate(comKeys.post(postId));
      lists();
    };
    return {
      publish: async (communityId: string, draft: Draft) => {
        const made = await post<Post & Paid>(`/api/community/${enc(communityId)}/posts`, draft);
        lists();
        return made;
      },
      removePost: async (id: string) => {
        await drop(`/api/posts/${enc(id)}`);
        lists();
      },
      reply: async (postId: string, contentText: string, parentId?: string) => {
        const made = await post<Comment & Paid>(`/api/posts/${enc(postId)}/comments`, { contentText, ...(parentId && { parentId }) });
        thread(postId);
        return made;
      },
      removeComment: async (postId: string, id: string) => {
        await drop(`/api/comments/${enc(id)}`);
        thread(postId);
      },
    };
  }, [mutate, lists]);
}

/** Sends one picture straight to storage, and answers with its address. */
export async function uploadPicture(uri: string): Promise<string> {
  const bytes = await fileFrom(uri);
  const contentType = 'image/jpeg';
  const { uploadUrl, cloudFrontUrl } = await api<{ uploadUrl: string; cloudFrontUrl: string }>('/api/upload/community', { method: 'POST', body: { filename: 'photo.jpg', contentType, size: bytes.size } });
  const res = await fetch(uploadUrl, { method: 'PUT', headers: { 'Content-Type': contentType }, body: bytes });
  if (!res.ok) throw new Error("That picture didn't upload. Try again?");
  return cloudFrontUrl;
}

// ── Words and pictures ──────────────────────────────────────────────────

export interface TypeLook {
  label: string;
  art: ArtName;
  tone: string;
  /** What the box says before anything is typed. */
  hint: string;
}
export const POST_TYPES: Record<string, TypeLook> = {
  QUESTION: { label: 'Question', art: 'question', tone: color.brand, hint: 'What are you stuck on? Say what you tried.' },
  WIN: { label: 'Win', art: 'trophy', tone: color.amber, hint: 'What did you manage? Show the work.' },
  TIP: { label: 'Tip', art: 'bulb', tone: color.green, hint: 'What helped you that could help someone else?' },
  DISCUSSION: { label: 'Chat', art: 'bubbles', tone: color.purple, hint: 'What do you want to talk about?' },
  POLL: { label: 'Poll', art: 'chart', tone: color.indigo, hint: 'Ask it, then give people something to pick.' },
  RESOURCE: { label: 'Resource', art: 'books', tone: color.red, hint: 'What is it, and why is it worth the time?' },
};
const OTHERS: Record<string, TypeLook> = {
  ANNOUNCEMENT: { label: 'News', art: 'bell', tone: color.red, hint: '' },
  CHALLENGE: { label: 'Challenge', art: 'target', tone: color.red, hint: '' },
};
export const lookOf = (type: string): TypeLook => POST_TYPES[type] ?? OTHERS[type] ?? { label: 'Post', art: 'bubbles', tone: color.purple, hint: '' };

/** The "more" menu for a post: delete your own, report anyone else's. */
export const aboutPost = (p: Post, myId: string | undefined, remove: () => Promise<unknown>, canModerate = false): About => ({
  target: 'POST',
  id: p.id,
  thing: 'this post',
  ...((p.author.id === myId || canModerate) && { remove: { label: 'Delete this post', warn: 'It goes for everyone, and its answers with it.', run: remove } }),
  ...(p.author.id !== myId && { who: { id: p.author.id, name: p.author.fullName, avatar: p.author.avatarUrl } }),
});

export type Piece = { text: string; mention?: string; link?: string };
/** Words, @people and links, in order. Mentions arrive as [Ana Cruz](mention:id). */
export function piecesOf(text: string): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  for (const m of text.matchAll(/\[([^\]\n]+)\]\(mention:([\w-]+)\)|(https?:\/\/[^\s<>)\]]+)/g)) {
    if (m.index > at) out.push({ text: text.slice(at, m.index) });
    if (m[2]) out.push({ text: `@${m[1]}`, mention: m[2] });
    else {
      // The full stop that ends a sentence isn't part of the address.
      const link = m[3].replace(/[.,!?;:]+$/, '');
      out.push({ text: link, link });
      if (link.length < m[3].length) out.push({ text: m[3].slice(link.length) });
    }
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}

/** Each option's share of the votes, 0–1, and who is ahead. */
export function tally(poll: Poll): { id: string; text: string; votes: number; part: number; ahead: boolean }[] {
  const all = poll.options.reduce((n, o) => n + o.voteCount, 0);
  const top = Math.max(0, ...poll.options.map((o) => o.voteCount));
  return poll.options.map((o) => ({ id: o.id, text: o.text, votes: o.voteCount, part: all ? o.voteCount / all : 0, ahead: top > 0 && o.voteCount === top }));
}

export const countOf = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString()} ${n === 1 ? one : many}`;

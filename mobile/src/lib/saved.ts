/** Posts kept to read again. They live on this phone, whole, so they open without a connection. */
import { useSyncExternalStore } from 'react';
import type { FeedItem } from '~/shared/community-types';
import { storage } from './storage';

const KEY = 'saved:posts';
const MOST = 100;
const listeners = new Set<() => void>();
let held: FeedItem[] | null = null;

function all(): FeedItem[] {
  if (held) return held;
  try {
    held = JSON.parse(storage.get(KEY) ?? '[]') as FeedItem[];
  } catch {
    held = [];
  }
  return held;
}
const put = (next: FeedItem[]) => {
  held = next;
  listeners.forEach((tell) => tell());
};

export function toggleSaved(item: FeedItem): boolean {
  const had = all().some((s) => s.post.id === item.post.id);
  const next = had ? all().filter((s) => s.post.id !== item.post.id) : [item, ...all()].slice(0, MOST);
  put(next);
  storage.set(KEY, JSON.stringify(next));
  return !had;
}

/** They belong to whoever was signed in. */
export const forgetSaved = () => put([]);

const listen = (tell: () => void) => {
  listeners.add(tell);
  return () => listeners.delete(tell);
};
export const useSaved = (): FeedItem[] => useSyncExternalStore(listen, all);

/** Who they are on Teyro: name, @username, a line about them, and their face. */
import { useCallback, useEffect, useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import type { Me } from '~/shared/course-types';
import { api, OfflineError } from './api';
import { fileFrom } from './file';
import { habitKeys } from './habits';
import { keys } from './queries';

export interface Profile {
  id: string;
  fullName: string | null;
  avatarUrl: string | null;
  createdAt: string;
  profile: { username: string | null; bio: string | null; location?: string | null } | null;
  studentProfile: { longestStreak: number } | null;
}

const PROFILE = '/api/profile';
export const useProfile = () => useSWR<Profile>(PROFILE);

export interface ProfileEdit {
  fullName?: string;
  username?: string;
  bio?: string;
  location?: string;
  avatarUrl?: string;
}

export function useSaveProfile() {
  const { mutate } = useSWRConfig();
  return useCallback(
    async (edit: ProfileEdit) => {
      await api(PROFILE, { method: 'PATCH', body: edit });
      const { fullName, avatarUrl, ...own } = edit;
      const face = { ...(fullName !== undefined && { fullName }), ...(avatarUrl !== undefined && { avatarUrl }) };
      void mutate<Profile>(PROFILE, (p) => p && { ...p, ...face, profile: { username: null, bio: null, ...p.profile, ...own } });
      void mutate<Me>('/api/auth/me', (m) => m && { ...m, ...face }, { revalidate: false });
      // Their row on the league board shows the new name and face too.
      void mutate(habitKeys.league);
    },
    [mutate],
  );
}

/** Sends a photo, puts it on the profile, and collects the one-time thank-you. Answers with the Coins it paid. */
export function useSavePhoto() {
  const save = useSaveProfile();
  const { mutate } = useSWRConfig();
  return useCallback(
    async (uri: string): Promise<number> => {
      const form = new FormData();
      form.append('file', await fileFrom(uri), 'photo.jpg');
      const { url } = await api<{ url: string }>('/api/upload/avatar', { method: 'POST', form });
      await save({ avatarUrl: url });
      const thanks = await api<{ rewarded: boolean; coins: number }>('/api/avatar/photo-reward', { method: 'POST' }).catch(() => null);
      if (!thanks?.rewarded) return 0;
      void mutate(keys.stats());
      return thanks.coins;
    },
    [save, mutate],
  );
}

export const cleanUsername = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '')
    .slice(0, 30);

export type NameCheck = { state: 'same' | 'checking' | 'free' } | { state: 'no'; why: string };

/** Asks the server about a @username once they stop typing. */
export function useNameCheck(name: string, mine: string): NameCheck {
  const [answer, setAnswer] = useState<{ name: string; check: NameCheck } | null>(null);
  const skip = name === mine || name.length < 3;
  useEffect(() => {
    if (skip) return;
    let live = true;
    const t = setTimeout(() => {
      void api<{ available: boolean; message?: string }>(`/api/profile/check-username/${name}`)
        .then((r): NameCheck => (r.available ? { state: 'free' } : { state: 'no', why: r.message ?? "That one's taken." }))
        // Can't ask right now: saving will tell.
        .catch((e: unknown): NameCheck => (e instanceof OfflineError ? { state: 'same' } : { state: 'no', why: "I couldn't check that one. Try again in a moment." }))
        .then((check) => live && setAnswer({ name, check }));
    }, 450);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [name, skip]);
  if (name === mine) return { state: 'same' };
  if (name.length < 3) return { state: 'no', why: 'Use 3 letters or more.' };
  return answer?.name === name ? answer.check : { state: 'checking' };
}

/** "Learning here since May 2026" */
export const sinceLine = (iso: string) => `Learning here since ${new Date(iso).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}`;

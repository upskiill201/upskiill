/** Keeping your courses open by bringing friends who keep learning. The server counts; this shows it. */
import { useMemo } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { friendStateLabel, type AmbassadorFriend, type AmbassadorMe, type InviterStatus } from '~/shared/ambassador-types';
import { api, apiOrigin } from './api';
import { netKeys } from './network';
import { send } from './share';

const ROOT = '/api/ambassador';
const ME = `${ROOT}/me`;
const INVITER = `${ROOT}/inviter`;

export const useAmbassador = () => useSWR<AmbassadorMe>(ME);
/** Who invited this learner, if anyone did. */
export const useInviter = () => useSWR<InviterStatus>(INVITER, { revalidateOnFocus: false });

const post = <T>(path: string, body: unknown = {}) => api<T>(path, { method: 'POST', body });

export function useAmbassadorActions() {
  const { mutate } = useSWRConfig();
  return useMemo(
    () => ({
      join: async () => {
        await mutate(ME, await post<AmbassadorMe>(`${ROOT}/join`, { source: 'APP' }), { revalidate: false });
        // They may have been given a squad for their friends to join.
        void mutate(netKeys.squad);
      },
      encourage: async (f: AmbassadorFriend) => {
        const kind = f.canCheer ? 'CHEER' : 'NUDGE';
        await post(`${ROOT}/encourage`, { friendId: f.id, kind });
        await mutate<AmbassadorMe>(ME, (me) => me && { ...me, friends: me.friends.map((x) => (x.id === f.id ? { ...x, canCheer: false, canNudge: false } : x)) }, { revalidate: false });
      },
      learnWith: async () => {
        const r = await post<{ buddies: boolean; squad: string | null; squadFull: boolean }>(`${ROOT}/learn-with`);
        void mutate(INVITER);
        for (const k of [netKeys.buddies, netKeys.squad, netKeys.feed]) void mutate(k);
        return r;
      },
      claimCode: async (code: string) => {
        await post('/api/referrals/claim', { code });
        await mutate(INVITER);
      },
    }),
    [mutate],
  );
}

export const sendInvite = (me: Pick<AmbassadorMe, 'path'>) => send({ words: `I'm learning on Teyro and want you with me. Short daily lessons, and we keep each other going: ${apiOrigin}${me.path}` });

/** An invite code out of whatever was typed or pasted: the code, or the whole link. */
export function inviteCode(text: string): string {
  const link = text.match(/\/i\/([a-z0-9]+)/i);
  return (link ? link[1] : text).replace(/[^a-z0-9]/gi, '').toUpperCase().slice(0, 12);
}
export const isInviteCode = (code: string) => code.length >= 6;

// ── Words ─────────────────────────────────────────────────────────────────

const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
const friends = (n: number) => (n === 1 ? 'one friend' : `${n} friends`);

/** Where they stand, in one headline and one line. */
export function standing(me: AmbassadorMe): { title: string; line: string; mood: 'on' | 'warn' | 'off' } {
  const { pro, counts, rules } = me;
  if (pro.active && pro.graceUntil) return { mood: 'warn', title: `Bring ${friends(Math.max(1, counts.needed))} back`, line: `Your courses stay open until ${day(pro.graceUntil)}. A nudge can be enough.` };
  if (pro.active) return { mood: 'on', title: 'Every course is open!', line: `It stays that way while ${rules.friendsForPro} friends keep learning.` };
  if (counts.active === 0 && counts.invited > 0) return { mood: 'off', title: 'They joined!', line: `Each friend counts after ${rules.qualifyLessons} lessons and a ${rules.qualifyStreak}-day streak. Cheer them on.` };
  if (counts.active === 0) return { mood: 'off', title: `${rules.friendsForPro} seats to fill`, line: 'Send your link to one friend today.' };
  return { mood: 'off', title: `${friends(counts.needed).replace(/^o/, 'O')} to go!`, line: `${counts.active} of ${rules.friendsForPro} are learning with you.` };
}

export function friendLine(f: AmbassadorFriend, rules: AmbassadorMe['rules']): string {
  if (f.state === 'INACTIVE') return `No lesson in ${rules.activeDays} days. Wake them up!`;
  if (f.state === 'AT_RISK') return f.countsUntil ? `Slipping. Counts until ${day(f.countsUntil)}.` : 'Slipping. Send a nudge.';
  if (f.state === 'ACTIVE') return f.learnedToday ? 'Counts for you. Learned today!' : 'Counts for you.';
  return `${friendStateLabel(f, rules)} before they count`;
}

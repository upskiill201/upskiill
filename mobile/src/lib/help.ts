/** Messages between a learner and the people at Teyro, and the answers most people are looking for. */
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { useCallback } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import type { ArtName } from '~/components/Art';
import { color } from '~/theme/tokens';
import { api } from './api';

export type Kind = 'HELP' | 'BUG' | 'IDEA' | 'FEEDBACK' | 'ACCOUNT' | 'PAYMENT' | 'COURSE';
export type Status = 'OPEN' | 'ANSWERED' | 'CLOSED';

export interface Ticket {
  id: string;
  kind: Kind;
  subject: string;
  status: Status;
  userUnread: boolean;
  lastActivityAt: string;
  preview: { text: string; fromTeyro: boolean } | null;
}
export interface Thread {
  id: string;
  publicId: string;
  kind: Kind;
  subject: string;
  status: Status;
  replies: { id: string; fromTeyro: boolean; message: string; createdAt: string }[];
}

const ROOT = '/api/support/tickets';
const MINE = `${ROOT}?audience=LEARNER`;
const threadKey = (id: string) => `${ROOT}/${encodeURIComponent(id)}`;

export const useTickets = () => useSWR<Ticket[]>(MINE);
export function useThread(id: string) {
  const { mutate } = useSWRConfig();
  // Opening it marks the answer read on the server, so the list asks again.
  return useSWR<Thread>(threadKey(id), { onSuccess: () => void mutate(MINE) });
}

export function useHelpActions() {
  const { mutate } = useSWRConfig();
  const put = useCallback(
    (t: Thread) => {
      void mutate(threadKey(t.id), t, { revalidate: false });
      void mutate(MINE);
    },
    [mutate],
  );
  return {
    send: async (kind: Kind, message: string, mood?: number) => {
      const made = await api<{ id: string }>(ROOT, {
        method: 'POST',
        // Which app they were holding, so a problem can be found.
        body: { audience: 'LEARNER', kind, message, ...(mood && { mood }), pagePath: `Teyro app ${Constants.expoConfig?.version ?? ''} on ${Platform.OS} ${Platform.Version ?? ''}`.trim() },
      });
      void mutate(MINE);
      return made.id;
    },
    reply: async (id: string, message: string) => put(await api<Thread>(`${threadKey(id)}/replies`, { method: 'POST', body: { message } })),
    solve: async (t: Thread) => {
      await api(`${threadKey(t.id)}/close`, { method: 'POST', body: {} });
      put({ ...t, status: 'CLOSED' });
    },
  };
}

export interface Ask {
  kind: 'HELP' | 'BUG' | 'IDEA' | 'FEEDBACK';
  label: string;
  art: ArtName;
  tone: string;
  title: string;
  hint: string;
}
export const ASKS: Ask[] = [
  { kind: 'HELP', label: 'I need help', art: 'lifebuoy', tone: color.brand, title: 'What do you need?', hint: 'Tell us what you are trying to do, and where you got stuck.' },
  { kind: 'BUG', label: 'Something broke', art: 'linkBroken', tone: color.red, title: 'What happened?', hint: 'What were you doing, and what did you see instead?' },
  { kind: 'IDEA', label: 'I have an idea', art: 'bulb', tone: color.amber, title: "What's your idea?", hint: 'What should Teyro do, and how would it help you?' },
  { kind: 'FEEDBACK', label: 'How it feels', art: 'bubbles', tone: color.purple, title: 'How does Teyro feel?', hint: 'What do you love? What gets in your way?' },
];
/** What help can be about. */
export const TOPICS: { kind: Kind; label: string }[] = [
  { kind: 'HELP', label: 'Lessons' },
  { kind: 'COURSE', label: 'A course' },
  { kind: 'PAYMENT', label: 'Payments' },
  { kind: 'ACCOUNT', label: 'My account' },
];

const KIND: Record<Kind, { label: string; art: ArtName; tone: string }> = {
  HELP: { label: 'Help', art: 'lifebuoy', tone: color.brand },
  BUG: { label: 'Something broke', art: 'linkBroken', tone: color.red },
  IDEA: { label: 'Your idea', art: 'bulb', tone: color.amber },
  FEEDBACK: { label: 'How it feels', art: 'bubbles', tone: color.purple },
  ACCOUNT: { label: 'Your account', art: 'avatar', tone: color.indigo },
  PAYMENT: { label: 'Payments', art: 'card', tone: color.indigo },
  COURSE: { label: 'A course', art: 'book', tone: color.green },
};
export const kindOf = (k: string) => KIND[k as Kind] ?? KIND.HELP;

export const STATUS: Record<Status, { label: string; tone: string }> = {
  OPEN: { label: 'We have it', tone: color.textSecondary },
  ANSWERED: { label: 'Teyro answered', tone: color.correctInk },
  CLOSED: { label: 'Solved', tone: color.textSecondary },
};

export const ANSWERS: { q: string; a: string }[] = [
  { q: 'I lost my streak. Can I get it back?', a: "Yes, for a short while. Open your streak and I'll show you how to repair it with Coins. Next time, a streak freeze from the shop covers a missed day by itself." },
  { q: 'Can I run out of hearts?', a: 'No. Your plan comes with unlimited hearts, so a wrong answer never stops your lesson.' },
  { q: 'How do leagues work?', a: 'Every week you learn next to a group of people. The XP from your lessons moves you up the board, and the top of the board moves up a league. A new week starts every Monday.' },
  { q: 'How do I join a community?', a: "You're in one from the day you start a course. Each topic has one community, so everyone learning it is there. Open Friends, then Communities." },
  { q: 'Someone is being unkind.', a: 'Tap the three dots on what they wrote. You can report it to us, and block them so you never see each other again. They are not told.' },
  { q: 'Can I learn without internet?', a: "Your next two lessons are already on your phone, and what you finish is saved until you're back online. Videos and some practice need a connection." },
];

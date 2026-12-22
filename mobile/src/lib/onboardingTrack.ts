/**
 * Onboarding steps for Teyro HQ's funnel: who finishes, where people stop.
 * The same events and step names the website sends (lib/onboarding/v3/track.ts),
 * so the app and the site add up in one funnel. The name and any typed text
 * never leave the phone. Sent in small batches; a failed send is dropped,
 * never retried into the learner's way.
 */
import { AppState, Platform } from 'react-native';
import type { Step } from './onboarding';
import { api } from './api';
import { storage } from './storage';

export type TrackType = 'VIEW' | 'ANSWER' | 'BACK' | 'QUIT' | 'RESUME' | 'LESSON_START' | 'LESSON_EXIT' | 'LESSON_DONE' | 'SIGNUP_START' | 'SIGNUP' | 'COMPLETE';

/** The website's step for each of the app's, and where it sits in the website's flow. */
export const SITE_STEP: Record<Step, { id: string; index: number; key?: string }> = {
  welcome: { id: 'welcome', index: 1 },
  learn: { id: 'learn', index: 3, key: 'courseId' },
  name: { id: 'name', index: 4 },
  // The app's own screens that show instead of ask; the website has none.
  race: { id: 'app-race', index: 5 },
  goal: { id: 'goal', index: 6, key: 'goal' },
  level: { id: 'experience', index: 7, key: 'experienceLevel' },
  crew: { id: 'app-friends', index: 8 },
  pace: { id: 'daily', index: 8, key: 'dailyCommitment' },
  able: { id: 'outcome', index: 9 },
  plan: { id: 'commit', index: 12, key: 'committed' },
  test: { id: 'placement', index: 17 },
  lesson: { id: 'lesson', index: 14 },
  streak: { id: 'taste-done', index: 15 },
  gift: { id: 'chest', index: 18 },
  // Asked after the gift here, so nobody has to answer it before their first lesson.
  source: { id: 'source', index: 18, key: 'source' },
  save: { id: 'save', index: 19 },
};

const ID_KEY = 'teyro.onboarding.device';

/** A random v4 id for this phone's onboarding (the server checks it is one). */
export function newDeviceId(rand: () => number = Math.random): string {
  const hex = (n: number) => Array.from({ length: n }, () => Math.floor(rand() * 16).toString(16)).join('');
  return `${hex(8)}-${hex(4)}-4${hex(3)}-${'89ab'[Math.floor(rand() * 4)]}${hex(3)}-${hex(12)}`;
}

/** Ties every step to the account once it exists (the server links them at sign-up). */
export function deviceId(): string {
  const held = storage.get(ID_KEY);
  if (held) return held;
  const id = newDeviceId();
  storage.set(ID_KEY, id);
  return id;
}

interface Queued {
  anonymousId: string;
  sessionId: string;
  step: string;
  stepIndex: number;
  type: TrackType;
  answerKey?: string;
  answerValue?: string;
  ms?: number;
  device: 'mobile' | 'tablet';
  clientTs: string;
}

const SESSION = `app-${Date.now().toString(36)}`;
const queue: Queued[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

function flush() {
  if (timer) clearTimeout(timer);
  timer = null;
  while (queue.length > 0) {
    const events = queue.splice(0, 25);
    void api('/api/onboarding-flow/events', { method: 'POST', body: { events } }).catch(() => undefined);
  }
}

// Leaving the app is when the last screen matters most.
AppState.addEventListener('change', (s) => {
  if (s !== 'active') flush();
});

export function track(step: Step, type: TrackType, extra: { answer?: string; ms?: number } = {}) {
  const site = SITE_STEP[step];
  queue.push({
    anonymousId: deviceId(),
    sessionId: SESSION,
    step: site.id,
    stepIndex: site.index,
    type,
    ...(extra.answer !== undefined && site.key && { answerKey: site.key, answerValue: extra.answer.slice(0, 120) }),
    ...(extra.ms !== undefined && { ms: Math.min(3_600_000, Math.max(0, Math.round(extra.ms))) }),
    device: Platform.OS === 'ios' && Platform.isPad ? 'tablet' : 'mobile',
    clientTs: new Date().toISOString(),
  });
  if (type === 'QUIT' || type === 'SIGNUP' || type === 'COMPLETE') flush();
  else if (!timer) timer = setTimeout(flush, 1500);
}

/** How did you hear about Teyro: the website's answers, in its order. */
export const SOURCES: { id: string; label: string }[] = [
  { id: 'tiktok', label: 'TikTok' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'google', label: 'Google' },
  { id: 'friend', label: 'A friend' },
  { id: 'x', label: 'X' },
  { id: 'linkedin', label: 'LinkedIn' },
  // One answer for HQ: the store this phone gets its apps from.
  { id: 'app-store', label: Platform.OS === 'android' ? 'Google Play' : 'App Store' },
  { id: 'other', label: 'Other' },
];

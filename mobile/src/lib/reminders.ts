/**
 * Reminders the phone makes by itself: no server and no internet. They are
 * planned afresh each time the learner leaves the app, from what was true at
 * that moment, and taken back when they return. So none can say something
 * that has stopped being true while the app was open.
 */
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { AppState, Platform } from 'react-native';
import { isOn } from './settings';
import { storage } from './storage';

const here = Platform.OS !== 'web';
const HOUR = 'remind:hour';
const ASKED = 'remind:asked';
const HOURS: Record<string, number> = { morning: 8, afternoon: 13, evening: 19 };

/** Their answer to "when do you like to learn?". */
export const rememberHour = (time: string | undefined) => storage.set(HOUR, String(HOURS[time ?? ''] ?? 18));

export interface Now {
  streak: number;
  doneToday: boolean;
  /** What's next on their map. */
  next: { title: string; minutes: number | null } | null;
}
let now: Now | null = null;
export const remindAbout = (n: Now) => {
  now = n;
};
/** They're inside a lesson: what's waiting there if they wander off. */
let lesson: { title: string; pot: number } | null = null;
export const inLesson = (l: { title: string; pot: number } | null) => {
  lesson = l;
};

export interface Planned {
  at: Date;
  title: string;
  body: string;
  sound: 'teyro_tey.wav' | 'teyro_streak.wav';
}

const MIDWAY_MS = 4 * 60_000;
const WARN_HOUR = 20;

/** What to send, and when. Never more than one a day after the first minutes, and nothing after three days away. */
export function planFor(leftAt: Date, n: Now | null, l: typeof lesson, hour: number): Planned[] {
  const out: Planned[] = [];
  const quiet = (d: Date) => d.getHours() < 8 || d.getHours() >= 22;
  if (l) {
    const at = new Date(leftAt.getTime() + MIDWAY_MS);
    if (!quiet(at)) out.push({ at, title: l.pot > 0 ? `Your ${l.pot} XP pot is still burning` : 'Your lesson is where you left it', body: `Pick up "${l.title}" right where you stopped.`, sound: 'teyro_tey.wav' });
  }
  if (n && n.streak > 0 && !n.doneToday) {
    const at = new Date(leftAt);
    at.setHours(WARN_HOUR, 0, 0, 0);
    if (at.getTime() - leftAt.getTime() > 30 * 60_000) out.push({ at, title: `Your ${n.streak}-day streak needs today`, body: n.next?.minutes ? `One lesson keeps it. The next one is ${n.next.minutes} minutes.` : 'One lesson keeps it burning.', sound: 'teyro_streak.wav' });
  }
  for (let day = 1; day <= 3; day++) {
    const at = new Date(leftAt);
    at.setDate(at.getDate() + day);
    at.setHours(hour, 0, 0, 0);
    // Only tomorrow's is sure about the streak; after that, just the lesson.
    const alive = n !== null && n.doneToday && n.streak > 0 && day === 1;
    out.push({
      at,
      title: alive ? `Day ${n.streak + 1} is waiting` : day === 3 ? 'Tey here. Your spot is still saved' : 'Got a few minutes?',
      body: n?.next ? `Next up: ${n.next.title}${n.next.minutes ? `, ${n.next.minutes} minutes` : ''}.` : 'Your next lesson is ready when you are.',
      sound: alive ? 'teyro_streak.wav' : 'teyro_tey.wav',
    });
  }
  return out;
}

async function allowed(): Promise<boolean> {
  return here && isOn('reminders') && (await Notifications.getPermissionsAsync()).granted;
}

async function plan(): Promise<void> {
  if (!(await allowed())) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
  for (const p of planFor(new Date(), now, lesson, Number(storage.get(HOUR) ?? 18))) {
    await Notifications.scheduleNotificationAsync({
      content: { title: p.title, body: p.body, sound: p.sound },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: p.at, channelId: p.sound === 'teyro_streak.wav' ? 'streak' : 'lessons' },
    });
  }
}

const quietly = () => undefined;

/** Called once, when the app opens. */
export function watchReminders(): () => void {
  if (!here) return quietly;
  if (Platform.OS === 'android') {
    // Android ties a sound to a channel, for good, the first time it's made.
    void Notifications.setNotificationChannelAsync('lessons', { name: 'Lessons', importance: AndroidImportance.HIGH, sound: 'teyro_tey.wav' }).catch(quietly);
    void Notifications.setNotificationChannelAsync('streak', { name: 'Streak', importance: AndroidImportance.HIGH, sound: 'teyro_streak.wav' }).catch(quietly);
  }
  const back = () => {
    void Notifications.cancelAllScheduledNotificationsAsync().catch(quietly);
    void Notifications.dismissAllNotificationsAsync().catch(quietly);
  };
  back();
  const sub = AppState.addEventListener('change', (s) => {
    if (s === 'background') void plan().catch(quietly);
    else if (s === 'active') back();
  });
  return () => sub.remove();
}

/** The phone's own question. It only ever asks a person once or twice, so it comes after they've said yes to us. */
export async function askToRemind(): Promise<boolean> {
  if (!here) return false;
  storage.set(ASKED, String(Number(storage.get(ASKED) ?? 0) + 1));
  try {
    return (await Notifications.requestPermissionsAsync()).granted;
  } catch {
    return false;
  }
}

/** Worth offering: they've been asked fewer than twice and haven't answered the phone yet. */
export async function couldAsk(): Promise<boolean> {
  if (!here || !isOn('reminders') || Number(storage.get(ASKED) ?? 0) >= 2) return false;
  const p = await Notifications.getPermissionsAsync().catch(() => null);
  return p !== null && !p.granted && p.canAskAgain;
}

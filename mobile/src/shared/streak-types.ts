/**
 * What the streak endpoints answer, and the day helpers the shared week rules
 * (frontend/lib/streak/week.ts) ask for. Mirrors frontend/context/StreakContext
 * and hooks/useStreak, which are React/Next modules (see tsconfig paths).
 */

export type CalendarDayStatus = 'lesson' | 'frozen' | 'repaired' | 'none';

export interface CalendarDay {
  date: string;
  dayNumber: number;
  lessonsCompleted: number;
  xpEarned: number;
  isCompleted: boolean;
  isToday: boolean;
  isFuture: boolean;
  isFreezeUsed?: boolean;
  status?: CalendarDayStatus;
  inCurrentStreak?: boolean;
}

export interface CalendarData {
  month: string;
  year: number;
  monthNumber: number;
  days: CalendarDay[];
}

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  lastStreakDate: string | null;
  freezesAvailable: number;
  maxFreezes?: number;
  hasCompletedToday: boolean;
  isNewPersonalBest: boolean;
  streakSocietyUnlocked: boolean;
  goal?: { target: number; previous: number; daysLeft: number };
  repair?: { available: boolean; lostStreak: number; costCoins: number; expiresAt: string | null; freeWithPro?: boolean };
}

/** "YYYY-MM" for the month containing `d`, in local time. */
export function monthOf(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split('-').map(Number);
  return monthOf(new Date(y, m - 1 + by, 1));
}

/** Local "YYYY-MM-DD". */
export function dayKey(d: Date): string {
  return `${monthOf(d)}-${String(d.getDate()).padStart(2, '0')}`;
}

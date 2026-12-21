/** The ambassador programme's answers. Copied from the website's lib/ambassador.ts, whose calls only work in a browser. */
export type FriendState = 'LEARNING' | 'ACTIVE' | 'AT_RISK' | 'INACTIVE';

export interface AmbassadorFriend {
  id: string;
  name: string;
  avatarUrl: string | null;
  state: FriendState;
  lessonsDone: number;
  streakDays: number;
  lastLessonAt: string | null;
  countsUntil: string | null;
  learnedToday: boolean;
  joinedAt: string;
  canNudge: boolean;
  canCheer: boolean;
}

export interface AmbassadorBadge {
  key: 'AMBASSADOR' | 'CHAMPION' | 'LEGEND';
  name: string;
  at: number;
  earned: boolean;
  left: number;
}

export interface AmbassadorMe {
  enabled: boolean;
  rules: { friendsForPro: number; qualifyLessons: number; qualifyStreak: number; activeDays: number; graceDays: number };
  isAmbassador: boolean;
  code: string;
  path: string;
  pro: { active: boolean; since: string | null; graceUntil: string | null };
  counts: { invited: number; qualified: number; active: number; needed: number };
  badges: AmbassadorBadge[];
  squad: { name: string; code: string; members: number; max: number } | null;
  friends: AmbassadorFriend[];
}

export interface InvitePreview {
  code: string;
  firstName: string;
  avatarUrl: string | null;
  streakDays: number;
  courseTitle: string | null;
  squadName: string | null;
  isAmbassador: boolean;
}

export interface InviterStatus {
  inviter: (InvitePreview & { id: string }) | null;
  together?: { buddies: boolean; squad: boolean };
}

export function friendStateLabel(
  f: Pick<AmbassadorFriend, 'state' | 'lessonsDone' | 'streakDays'>,
  rules: { qualifyLessons: number; qualifyStreak: number },
): string {
  switch (f.state) {
    case 'LEARNING': {
      const lessons = Math.min(f.lessonsDone, rules.qualifyLessons);
      const streak = Math.min(f.streakDays, rules.qualifyStreak);
      if (lessons < rules.qualifyLessons) return `${lessons} of ${rules.qualifyLessons} lessons`;
      return `Streak ${streak} of ${rules.qualifyStreak} days`;
    }
    case 'ACTIVE':
      return 'Learning';
    case 'AT_RISK':
      return 'Slipping';
    case 'INACTIVE':
      return 'Stopped';
  }
}

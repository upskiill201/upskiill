/** What /api/network, /api/social and /api/safety answer. Mirrors frontend/lib/network.ts, which is a browser module. */
import type { LeagueTier } from '@/lib/leagues';

export type ActivityType = 'COURSE_STARTED' | 'LESSON_COMPLETED' | 'STREAK_MILESTONE' | 'ACHIEVEMENT_UNLOCKED' | 'COURSE_FINISHED' | 'WORK_SHARED';

export interface Person {
  id: string;
  name: string;
  avatar: string | null;
}

export interface Activity {
  id: string;
  type: ActivityType;
  createdAt: string;
  author: Person & { isBuddy: boolean };
  course: { id: string; title: string; enrolled: boolean; thumbnailUrl: string | null } | null;
  lessonTitle: string | null;
  lessonCount: number;
  streakDays: number | null;
  achievement: { name: string; description: string | null } | null;
  /** A friend's card brought them to this course. */
  inspiredBy: { id: string; name: string } | null;
  /** Code that passed a lesson's checks. Shown as text, never run. */
  work: { language: 'python' | 'sql'; code: string } | null;
  cheerCount: number;
  cheeredByMe: boolean;
  isMine: boolean;
}

/** One of your own past questions, answered in the feed. */
export interface Review {
  id: string;
  lessonId: string;
  lessonTitle: string;
  courseId: string;
  daysAgo: number;
  prompt: string;
  message: string | null;
  code: string | null;
  options: { id: string; text: string; why: string | null }[];
  correctOptionId: string;
  explanation: string | null;
}

export interface Feed {
  items: Activity[];
  reviews?: Review[];
  hasNetwork: boolean;
}

export interface StreakPerson extends Person {
  streak: number;
}

export interface Buddy extends StreakPerson {
  streakTogether: number;
  learnedToday: boolean;
  nudgedToday: boolean;
  canNudge: boolean;
  live?: boolean;
  liveLesson?: string | null;
}

export interface Buddies {
  buddies: Buddy[];
  incoming: StreakPerson[];
  outgoing: StreakPerson[];
  max: number;
  meLearnedToday: boolean;
}

export interface Suggestion extends StreakPerson {
  reason: string;
  courseId: string;
}

export interface Relation {
  status: 'SELF' | 'NONE' | 'OUTGOING' | 'INCOMING' | 'BUDDIES';
  streakTogether: number;
}

export interface Match {
  person: Person;
  course: { id: string; title: string };
  reasons: string[];
  relation: Relation;
}

export interface Classmate extends Person {
  progress: number;
  lessonsThisWeek: number;
  rank: number;
  isMe: boolean;
  learning?: string | null;
}

export interface SquadMember extends Person {
  role: 'OWNER' | 'MEMBER';
  lessonsThisWeek: number;
  learnedToday: boolean;
  live: boolean;
  isMe: boolean;
}

export interface Squad {
  id: string;
  name: string;
  inviteCode: string;
  weeklyGoal: number;
  lessonsThisWeek: number;
  goalMet: boolean;
  isOwner: boolean;
  max: number;
  members: SquadMember[];
}

export type DuelStatus = 'CHALLENGER_TURN' | 'OPPONENT_TURN' | 'DONE' | 'EXPIRED' | 'DECLINED';

export interface DuelSummary {
  id: string;
  status: DuelStatus;
  myTurn: boolean;
  lessonTitle: string;
  other: { id: string; name: string };
  myScore: number | null;
  theirScore: number | null;
}

export interface DuelQuestion {
  id: string;
  prompt: string;
  message: string | null;
  code: string | null;
  options: { id: string; text: string }[];
  /** Only once you've answered. */
  mine?: string | null;
  correct?: string;
  theirs?: string | null;
  explanation?: string | null;
}

export interface Duel {
  id: string;
  status: DuelStatus;
  myTurn: boolean;
  lessonTitle: string;
  opponent: Person;
  expiresAt: string;
  myScore: number | null;
  theirScore: number | null;
  total: number;
  questions: DuelQuestion[];
}

export interface DuelLesson {
  lessonId: string;
  title: string;
  courseTitle: string;
  questions: number;
}

export interface Learner {
  id: string;
  fullName: string | null;
  username: string | null;
  avatarUrl: string | null;
  bio: string | null;
  location: string | null;
  joinedAt: string;
  isMe: boolean;
  isFollowing: boolean;
  followsYou: boolean;
  followersCount: number;
  followingCount: number;
  stats: { xp: number; streakDays: number; longestStreak: number; leagueTier: LeagueTier; tournamentWins: number; achievementsUnlocked: number; coursesCount: number };
  sharedCourses: { id: string; title: string; thumbnailUrl: string | null; progress: number }[];
}

export interface Timeline {
  items: Activity[];
  relation: Relation;
  /** Answers of theirs that unstuck somebody. */
  helped?: number;
}

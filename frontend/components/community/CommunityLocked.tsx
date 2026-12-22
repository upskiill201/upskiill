'use client';

/**
 * A topic's community, seen from outside. Learners are in the moment they
 * have a course in the topic and a running plan or free trial, so this only
 * ever says which of those two is missing, with one button to fix it.
 */

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Glyph } from '@/components/art/Glyph';
import { Art } from '@/components/art/Art';
import { topicArt } from '@/lib/courses/topicArt';
import { playSound } from '@/lib/audio/lessonSounds';
import PostTypeArt from './PostTypeArt';
import styles from './CommunityLocked.module.css';

export interface CommunityLockInfo {
  /** What's missing: a course in this topic, or a running plan. */
  reason: 'COURSE' | 'PLAN';
  topic: string | null;
  communityName?: string;
  memberCount?: number;
}

/** Pulls the lock out of a fetcher error (lib/swr attaches the JSON body as `info`). */
export function communityLockFrom(error: unknown): CommunityLockInfo | null {
  const info = (error as { info?: Record<string, unknown> } | null)?.info;
  const code = (info?.error as { code?: string } | undefined)?.code;
  if (!info || code !== 'COMMUNITY_LOCKED') return null;
  return {
    reason: info.reason === 'PLAN' ? 'PLAN' : 'COURSE',
    topic: typeof info.topic === 'string' ? info.topic : null,
    communityName: typeof info.communityName === 'string' ? info.communityName : undefined,
    memberCount: typeof info.memberCount === 'number' ? info.memberCount : undefined,
  };
}

export default function CommunityLocked({ lock }: { lock: CommunityLockInfo }) {
  const needsPlan = lock.reason === 'PLAN';
  const name = lock.communityName ?? 'this';

  useEffect(() => {
    playSound('nodeLocked');
  }, []);

  return (
    <section className={styles.wrap} aria-labelledby="community-locked-title">
      <div className={styles.art}>
        <Art name={topicArt(lock.topic)} size={132} />
        <span className={styles.lock} aria-hidden="true">
          <Glyph name="lock" size={22} strokeWidth={3} />
        </span>
      </div>

      <h1 id="community-locked-title" className={styles.title}>
        {needsPlan ? 'Start your free trial and you’re in' : `Pick a ${name} course and you’re in`}
      </h1>
      <p className={styles.sub}>
        {lock.communityName ? <b>{lock.communityName} community</b> : 'Your community'}
        {typeof lock.memberCount === 'number' && lock.memberCount > 0
          ? ` · ${lock.memberCount.toLocaleString()} ${lock.memberCount === 1 ? 'learner' : 'learners'} inside`
          : ''}
      </p>

      <div className={styles.perks}>
        <h2 className={styles.perksTitle}>What&apos;s waiting inside</h2>
        <ul className={styles.perkList}>
          <li>
            <PostTypeArt postType="QUESTION" size={36} />
            <span>
              <b>Get unstuck fast.</b> Ask the people who hit the same wall last week.
            </span>
          </li>
          <li>
            <Image src="/Icons/burn.png" alt="" width={36} height={36} />
            <span>
              <b>Learn with friends.</b> Follow classmates, see their streaks, keep each other going.
            </span>
          </li>
          <li>
            <PostTypeArt postType="WIN" size={36} />
            <span>
              <b>Share your wins.</b> Post what you build and get cheered on.
            </span>
          </li>
          <li>
            <Image src="/art/ui/medal-1.svg" alt="" width={36} height={36} />
            <span>
              <b>Climb the leaderboard.</b> Helping others earns points and levels.
            </span>
          </li>
        </ul>
      </div>

      <Link href={needsPlan ? '/pro?m=PRO_REQUIRED&returnTo=%2Fdashboard%2Fcommunities' : '/dashboard/explore'} className={styles.cta} onClick={() => playSound('navTap', 1)}>
        {needsPlan ? 'See plans' : 'Find a course'}
      </Link>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { TeyMark } from '@/components/brand/TeyMark';
import { LEARNER_ENTRY } from '@/lib/launch';
import { getCachedUser } from '@/lib/user-cache';
import s from './AirHome.module.css';

/** The homepage's links, straight on the sky: no bar behind them (founder, 2026-12-22). */
export function HomeNav() {
  // Someone signed in on this device gets the way back in instead of "Log in"
  // (read after mount: server and client agree).
  const [app, setApp] = useState<string | null>(null);
  useEffect(() => {
    const me = getCachedUser();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read from localStorage after mount
    if (me?.id) setApp(me.hasCreatorAccess && !me.hasStudentAccess ? '/creator' : '/dashboard');
  }, []);

  return (
    <nav className={s.nav} aria-label="Main">
      <Link href="/" className={s.mark} aria-label="Teyro home">
        <TeyMark size={48} priority />
        <span>Teyro</span>
      </Link>
      <div className={s.links}>
        <Link href="/blog" className={`${s.link} ${s.blog}`}>
          Blog
        </Link>
        <Link href="/download" className={`${s.link} ${s.app}`}>
          Get the app
        </Link>
        {app ? (
          <Link href={app} className={s.link}>
            Open Teyro
          </Link>
        ) : (
          !LEARNER_ENTRY.gated && (
            <Link href="/login?mode=signin" className={s.link}>
              Log in
            </Link>
          )
        )}
      </div>
    </nav>
  );
}

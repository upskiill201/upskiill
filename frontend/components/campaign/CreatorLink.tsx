'use client';

/**
 * A creator's tracked link (teyro.app/<code>): credit the device to them, then
 * straight into onboarding, the same door the /money campaign uses.
 */

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { TeyMark } from '@/components/brand/TeyMark';
import { captureCreator } from '@/lib/acquisition/creators';
import { gateHref } from '@/lib/launch';
import css from './CreatorLink.module.css';

const ONBOARDING = gateHref('/onboarding/0') ?? '/onboarding/0';

export default function CreatorLink({ code }: { code: string }) {
  const router = useRouter();
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    captureCreator(code);
    router.replace(ONBOARDING);
  }, [code, router]);

  return (
    <main className={css.wrap} aria-busy="true">
      <TeyMark size={72} priority />
      <p className={css.line}>Opening Teyro…</p>
    </main>
  );
}

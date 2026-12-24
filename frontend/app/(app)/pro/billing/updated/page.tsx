'use client';

/**
 * Back from Stripe's "Update card" page after a payment failed. Charges the
 * waiting payment to the new card now, so Pro comes back at once instead of
 * whenever Stripe next tries.
 */

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { proApi, ProApiError } from '@/lib/pro/api';
import styles from '@/components/pro/ProPaywall.module.css';

type State = 'working' | 'paid' | { problem: string };

export default function CardUpdatedPage() {
  const router = useRouter();
  const [state, setState] = useState<State>('working');

  useEffect(() => {
    let gone = false;
    proApi
      .retryPayment()
      .then(({ paid }) => !gone && setState(paid ? 'paid' : { problem: 'The payment is still waiting. Update your card to finish it.' }))
      .catch((err) => !gone && setState({ problem: err instanceof ProApiError ? err.message : 'We lost the connection. Try again.' }));
    return () => {
      gone = true;
    };
  }, []);

  const problem = typeof state === 'object' ? state.problem : null;
  return (
    <div className={styles.backdrop}>
      <div className={styles.scroll}>
        <div className={styles.viewWrap}>
          <div className={styles.panel} role="status">
            <h1 className={styles.panelTitle}>
              {state === 'working' ? 'Checking your card…' : state === 'paid' ? "You're all set" : "That didn't go through"}
            </h1>
            <p className={styles.panelBody}>
              {state === 'working' ? 'This only takes a moment.' : state === 'paid' ? 'Teyro Pro is on. Every course is open.' : problem}
            </p>
            {state === 'paid' && (
              <button type="button" className={`${styles.cta} ${styles.ctaGreen}`} onClick={() => router.replace('/dashboard')}>
                Keep learning
              </button>
            )}
            {problem && (
              <button type="button" className={styles.cta} onClick={() => router.replace('/pro/billing/update-card')}>
                Update card
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

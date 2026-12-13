'use client';

/**
 * Teyro HQ's error screen. Before it, a page that threw while rendering took
 * the whole HQ down to Next's bare "This page couldn't load", with no hint of
 * what broke. Now the menu stays, the page says what went wrong, and Try again
 * re-renders just this page.
 */

import Link from 'next/link';
import { useEffect } from 'react';
import { hq as h } from '@/components/admin/hq/HQ';

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('[Teyro HQ] page crashed', error);
  }, [error]);

  return (
    <div className={h.page}>
      <div className={h.error} role="alert" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
        <strong>This HQ page hit a problem.</strong>
        <span>{error.message || 'Something went wrong while drawing it.'}</span>
        {error.digest && <span style={{ opacity: 0.7, fontSize: 12 }}>Reference: {error.digest}</span>}
        <span style={{ display: 'flex', gap: 8 }}>
          <button type="button" className={h.retry} onClick={reset}>
            Try again
          </button>
          <Link href="/admin" className={h.retry}>
            Back to HQ
          </Link>
        </span>
      </div>
    </div>
  );
}

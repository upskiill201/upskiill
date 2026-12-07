import type { Metadata } from 'next';
import { Baloo_2 } from 'next/font/google';
import PartnerDashboard from '@/components/partner/PartnerDashboard';

/**
 * /partners/<code>?key=… — a creator partner's private dashboard: link visits,
 * sign-ups, trials, paying learners and what they've earned. The key in the
 * link is the only access; HQ → Campaigns lists each creator's link.
 */

const baloo2 = Baloo_2({ variable: '--font-celebration', subsets: ['latin'], weight: ['700', '800'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Your Teyro partner dashboard',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

export default async function PartnerPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ key?: string }>;
}) {
  const [{ code }, { key }] = await Promise.all([params, searchParams]);
  return (
    <div className={baloo2.variable}>
      <PartnerDashboard code={code} partnerKey={key ?? ''} />
    </div>
  );
}

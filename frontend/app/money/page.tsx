import type { Metadata } from 'next';
import { Baloo_2 } from 'next/font/google';
import MoneyLanding from '@/components/campaign/MoneyLanding';

/**
 * /money — the "Money with Teyro" landing page (founder, 2026-12-06).
 *
 * Our Instagram, TikTok and YouTube accounts ("Money with Teyro": money
 * explainer videos) link here from their bio. One hero, one button, and the
 * button goes straight into onboarding (no /start install screen). Every step is
 * logged per device so Teyro HQ → Campaigns shows the funnel day by day.
 *
 * Bio links, one per platform so HQ can split them:
 *   teyro.app/money?s=ig   teyro.app/money?s=tt   teyro.app/money?s=yt
 *
 * A campaign page, not a search page: kept out of the index.
 */

const baloo2 = Baloo_2({
  variable: '--font-celebration',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
});

const TITLE = "The money lessons you don't learn in school — Money with Teyro";
const DESCRIPTION =
  'Budgeting, saving, investing and building wealth, in short daily lessons you play like a game. Ten minutes a day.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.teyro.app/money' },
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    url: 'https://www.teyro.app/money',
    siteName: 'Teyro',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', site: '@teyroapp', title: TITLE, description: DESCRIPTION },
};

export default function MoneyPage() {
  return (
    <div className={baloo2.variable}>
      <MoneyLanding />
    </div>
  );
}

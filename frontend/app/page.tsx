/**
 * Teyro homepage: one hero in the shape of airlearn.com, in Teyro's colours
 * (founder, 2026-12-21). Sky with drifting clouds and mountains, the headline,
 * one "Start learning for free" button, and a fan of six real app screens that
 * the white curve cuts across. Under the curve, a short line about Teyro and
 * only the essential links. No header and no big footer on this page
 * (HeaderWrapper / FooterWrapper skip "/").
 *
 * The previous sections (components/homepage/v3) are kept in the repo, unused.
 */

import type { Metadata } from 'next';
import { Baloo_2 } from 'next/font/google';
import { AirHome } from '@/components/homepage/air/AirHome';
import { AirAbout } from '@/components/homepage/air/AirAbout';

/**
 * Self-hosted for this route only; the same display face as the in-app
 * celebration screens (app/(app)/layout.tsx's --font-celebration).
 */
const baloo2 = Baloo_2({
  variable: '--font-celebration',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
});

// The intro video link and the course list come from HQ; rebuild at most
// hourly. Five minutes (and the video fetch's 60 s, which set the real pace)
// rebuilt the homepage up to every minute for crawlers, over Vercel Hobby's
// Active CPU and ISR write limits (Dec 2026).
export const revalidate = 3600;

const TITLE = 'Teyro — The fun and effective way to learn skills';
const DESCRIPTION =
  'Learn coding, AI, money, leadership, communication and more in short daily lessons, with streaks, leagues and friends that keep you going. Free to start.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.teyro.app/' },
  openGraph: { type: 'website', url: 'https://www.teyro.app/', siteName: 'Teyro', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', site: '@teyroapp', title: TITLE, description: DESCRIPTION },
};

export default function Home() {
  return (
    <main className={baloo2.variable}>
      <AirHome />
      <AirAbout />
    </main>
  );
}

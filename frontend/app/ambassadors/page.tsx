import type { Metadata } from 'next';
import { Baloo_2 } from 'next/font/google';
import { AmbassadorLanding } from '@/components/ambassadors/AmbassadorLanding';
import { AirAbout } from '@/components/homepage/air/AirAbout';

const baloo2 = Baloo_2({ variable: '--font-celebration', subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });

const TITLE = 'Become a Teyro ambassador: get paid to share Teyro';
const DESCRIPTION =
  "We\'ll pay you up to $18 for every user you bring to Teyro. Paid every month to your bank or mobile money, with free access to every course. Anyone can join, creator or not.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.teyro.app/ambassadors' },
  openGraph: { type: 'website', url: 'https://www.teyro.app/ambassadors', siteName: 'Teyro', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', site: '@teyroapp', title: TITLE, description: DESCRIPTION },
};

export default function AmbassadorsPage() {
  return (
    <main className={baloo2.variable}>
      <AmbassadorLanding />
      <AirAbout />
    </main>
  );
}

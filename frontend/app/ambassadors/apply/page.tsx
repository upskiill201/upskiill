import type { Metadata } from 'next';
import { Baloo_2 } from 'next/font/google';
import { ApplicationForm } from '@/components/ambassadors/ApplicationForm';
import { HomeNav } from '@/components/homepage/air/HomeNav';
import { Clouds, Land } from '@/components/homepage/air/Sky';
import air from '@/components/homepage/air/AirHome.module.css';
import { COUNTRIES } from '@/lib/ambassadors';
import s from '@/components/ambassadors/Ambassadors.module.css';

const baloo2 = Baloo_2({ variable: '--font-celebration', subsets: ['latin'], weight: ['600', '700', '800'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Apply to be a Teyro ambassador',
  description: 'Tell us who you are and how you would share Teyro.',
  alternates: { canonical: 'https://www.teyro.app/ambassadors/apply' },
};

export default function ApplyPage() {
  return (
    <main className={`${baloo2.variable} ${air.hero} ${s.applyPage}`}>
      <Clouds />
      <Land />
      <HomeNav />
      <ApplicationForm countries={COUNTRIES} />
    </main>
  );
}

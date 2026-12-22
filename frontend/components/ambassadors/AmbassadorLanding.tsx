/**
 * /ambassadors: the homepage's sky with one offer on it (founder, 2026-12-22:
 * "just the deal", nothing that slows someone down).
 * What each user pays by country and plan is told to people when they're
 * selected; the amounts are in backend/src/partner/partners.ts, top one $18.
 */
import Image from 'next/image';
import Link from 'next/link';
import { Art, type ArtName } from '@/components/art/Art';
import { Glyph } from '@/components/art/Glyph';
import { HomeNav } from '@/components/homepage/air/HomeNav';
import { Clouds, Land, Wave } from '@/components/homepage/air/Sky';
import air from '@/components/homepage/air/AirHome.module.css';
import s from './Ambassadors.module.css';

const APPLY = '/ambassadors/apply';
const PHONES = [
  { src: 'friends', tier: 2 },
  { src: 'lesson-tey', tier: 1 },
  { src: 'profile-tey', tier: 1 },
  { src: 'league', tier: 2 },
] as const;

/** Tey's faces, floating beside the phones and lined up at the foot of the page. */
const FLOATING = ['champion', 'proud', 'fire', 'look'] as const;
const FACES = ['look', 'proud', 'fire', 'worried', 'crying', 'sulk', 'asleep', 'champion'] as const;

const PERKS: { art: ArtName; title: string; text: string }[] = [
  { art: 'wallet', title: 'Paid every month', text: 'Straight to your bank or mobile money.' },
  { art: 'gift', title: 'Teyro, free', text: 'Every course, on us.' },
  { art: 'phone', title: 'The app, early', text: 'Use it before everyone else.' },
];

function Apply({ children }: { children: string }) {
  return (
    <Link href={APPLY} className={air.cta}>
      <span className={air.ctaIcon}>
        <Glyph name="megaphone" size={22} strokeWidth={2.8} />
      </span>
      {children}
    </Link>
  );
}

export function AmbassadorLanding() {
  return (
    <>
      <section className={air.hero} aria-labelledby="amb-title">
        <Clouds />
        <Land />
        <HomeNav />
        <div className={air.top}>
          <h1 id="amb-title" className={air.title}>
            Get paid to
            <br />
            share Teyro
          </h1>
          <p className={air.lede}>We&rsquo;ll pay you up to $18 for every user you bring.</p>
          <Apply>Become an ambassador</Apply>
          <p className={s.anyone}>Anyone can join. You don&rsquo;t need to be a creator.</p>
        </div>
        <div className={`${air.fan} ${s.fan}`}>
          {PHONES.map((p, i) => (
            <div key={p.src} className={`${air.phone} ${air[`t${p.tier}`]}`} style={{ ['--i' as string]: Math.abs(i - 1.5) }}>
              <Image src={`/home/phones/${p.src}.webp`} alt="" width={720} height={1428} sizes="(max-width: 700px) 54vw, 390px" priority />
            </div>
          ))}
          {FLOATING.map((f) => (
            <Image key={f} className={`${s.float} ${s[f]}`} src={`/ambassadors/moods/${f}.svg`} alt="" width={130} height={130} unoptimized />
          ))}
          <Image className={s.tey} src="/ambassadors/tey-cash.svg" alt="Tey, Teyro's robot, holding up a fan of banknotes in each hand" width={460} height={325} priority unoptimized />
        </div>
        <Wave />
      </section>

      <section className={s.deal} aria-labelledby="deal-title">
        <h2 id="deal-title" className={s.h2}>
          What you get
        </h2>
        <ul className={s.perks}>
          {PERKS.map((p) => (
            <li key={p.title}>
              <Art name={p.art} size={120} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>

        <div className={s.faces} aria-hidden="true">
          {FACES.map((f) => (
            <Image key={f} src={`/ambassadors/moods/${f}.svg`} alt="" width={112} height={112} unoptimized />
          ))}
        </div>

        <div className={s.end}>
          <h2 className={s.h2}>Not a creator? Join anyway.</h2>
          <p className={s.open}>You don&rsquo;t need followers, and you don&rsquo;t have to post. Tell your friends, your class or your coworkers.</p>
          <Apply>Apply now</Apply>
        </div>
      </section>
    </>
  );
}

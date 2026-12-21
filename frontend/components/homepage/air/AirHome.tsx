/**
 * The homepage, rebuilt in the Airlearn shape (founder, 2026-12-21): the Tey
 * mark, one headline, one button, and the real iPhone app fanned out on a
 * sky with drifting clouds, cut by a soft white curve. Every link lives in the
 * footer. The App Store and Google Play badges wait until the apps are out.
 *
 * The phones are real app screens the founder framed (public/home/phones).
 * Everything else is drawn here, coloured from the site tokens.
 */
import Image from 'next/image';
import Link from 'next/link';
import { Glyph } from '@/components/art/Glyph';
import { TeyMark } from '@/components/brand/TeyMark';
import { START_HREF } from '@/lib/seo/facts';
import s from './AirHome.module.css';

/** Left to right. The middle two are the biggest; size and height step down outward. */
const PHONES = [
  { src: 'shop', alt: "Tey's shop in the Teyro app: Coins, daily rewards and a winter deal", tier: 3 },
  { src: 'coding', alt: 'A Teyro coding exercise: a SQL query written on the phone with every check passed', tier: 2 },
  { src: 'league', alt: 'The Silver League in the Teyro app, in the promotion zone at number 2', tier: 1 },
  { src: 'friends', alt: 'Friends in the Teyro app: a squad around the campfire, a friend request and a team chest', tier: 1 },
  { src: 'profile', alt: 'A Teyro profile with a 47-day streak, level and Coins', tier: 2 },
  { src: 'awards', alt: 'Awards in the Teyro app: 14 of 26 medals won', tier: 3 },
] as const;

function Cloud({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 220 90" aria-hidden="true">
      <path d="M38 82c-19 0-32-11-32-25 0-13 11-24 26-24 3-17 19-29 38-29 15 0 28 7 35 19 5-3 11-4 17-4 19 0 34 13 35 30 16 1 29 11 29 23 0 6-4 10-10 10z" />
    </svg>
  );
}

/** Pale hills and pines behind the phones: the same world as the app's headers. */
function Land() {
  return (
    <svg className={s.land} viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className={s.back} d="M0 330 L150 150 L260 250 L400 40 L560 260 L660 170 L760 280 L900 60 L1040 250 L1150 130 L1290 270 L1440 120 V720 H0Z" />
      <path className={s.backShade} d="M400 40 L560 260 L470 260Z M900 60 L1040 250 L955 250Z M150 150 L260 250 L195 250Z M1150 130 L1290 270 L1205 270Z M1440 120 L1440 300 L1390 300Z" />
      <path className={s.snow} d="M400 40 L360 100 L384 94 L402 110 L420 92 L446 100Z M900 60 L862 116 L885 110 L902 126 L919 108 L944 116Z M150 150 L122 192 L140 188 L152 200 L165 187 L183 192Z M1150 130 L1120 174 L1139 170 L1151 182 L1164 168 L1183 174Z" />
      <path className={s.far} d="M0 440 L190 290 L330 400 L470 320 L620 430 L760 330 L900 440 L1060 300 L1200 410 L1330 320 L1440 400 V720 H0Z" />
      <path className={s.snow} d="M190 290 L162 316 L178 313 L191 324 L204 312 L222 316Z M1060 300 L1032 327 L1049 323 L1061 334 L1074 322 L1092 327Z M760 330 L736 352 L750 349 L761 358 L772 348 L788 352Z" />
      <path className={s.near} d="M0 560 C180 510 330 544 480 532 C640 518 760 556 940 540 C1110 524 1270 550 1440 526 V720 H0Z" />
      {[60, 118, 170, 1270, 1325, 1385].map((x, i) => (
        <path key={x} className={s.pine} d={`M${x} ${480 - (i % 2) * 26} l-30 60 h16 l-23 42 h74 l-23 -42 h16z`} />
      ))}
    </svg>
  );
}

export function AirHome() {
  return (
    <section className={s.hero} aria-labelledby="home-title">
      <div className={s.sky} aria-hidden="true">
        <Cloud className={`${s.cloud} ${s.c1}`} />
        <Cloud className={`${s.cloud} ${s.c2}`} />
        <Cloud className={`${s.cloud} ${s.c3}`} />
        <Cloud className={`${s.cloud} ${s.c4}`} />
        <Cloud className={`${s.cloud} ${s.c5}`} />
        <Cloud className={`${s.cloud} ${s.c6}`} />
      </div>
      <Land />

      <div className={s.top}>
        <Link href="/" className={s.mark} aria-label="Teyro home">
          <TeyMark size={52} priority />
          <span>Teyro</span>
        </Link>
        <h1 id="home-title" className={s.title}>
          Learn a new skill
          <br />
          with Teyro
        </h1>
        <p className={s.lede}>Coding, AI, money and more made interactive, effective and full of fun!</p>
        <Link href={START_HREF} className={s.cta}>
          <span className={s.ctaIcon}>
            <Glyph name="rocket" size={22} strokeWidth={3} />
          </span>
          Start learning for free
        </Link>
      </div>

      <div className={s.fan}>
        {PHONES.map((p, i) => (
          <div key={p.src} className={`${s.phone} ${s[`t${p.tier}`]}`} style={{ ['--i' as string]: Math.abs(i - 2.5) }}>
            <Image
              src={`/home/phones/${p.src}.webp`}
              alt={p.alt}
              width={720}
              height={1428}
              sizes="(max-width: 700px) 54vw, 390px"
              priority
            />
          </div>
        ))}
      </div>

      <svg className={s.wave} viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path className={s.waveFill} d="M0 140 V96 C240 40 470 18 720 34 C980 50 1200 96 1440 62 V140Z" />
        <path className={s.waveEdge} d="M0 96 C240 40 470 18 720 34 C980 50 1200 96 1440 62" />
      </svg>
    </section>
  );
}

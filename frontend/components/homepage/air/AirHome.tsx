/**
 * The homepage, rebuilt in the Airlearn shape (founder, 2026-12-21): the Tey
 * mark, one headline, one button, and the real iPhone app fanned out on a
 * sky with drifting clouds, cut by a soft white curve. A few links sit straight
 * on the sky (HomeNav), the rest in the footer. The App Store and Google Play badges wait until the apps are out.
 *
 * The phones are real app screens the founder framed (public/home/phones).
 * Everything else is drawn here, coloured from the site tokens.
 */
import Image from 'next/image';
import Link from 'next/link';
import { Glyph } from '@/components/art/Glyph';
import { START_HREF } from '@/lib/seo/facts';
import { HomeNav } from './HomeNav';
import { Clouds, Land, Wave } from './Sky';
import s from './AirHome.module.css';

/** Left to right. The middle two are the biggest; size and height step down outward. */
const PHONES = [
  { src: 'shop-tey', alt: "Tey behind the counter of the shop in the Teyro app, with Coins, daily rewards and a winter deal", tier: 3 },
  { src: 'lesson-tey', alt: 'A Python question in the Teyro app, answered right: six in a row, flames, and Tey dancing', tier: 2 },
  { src: 'league', alt: 'The Silver League in the Teyro app, in the promotion zone at number 2', tier: 1 },
  { src: 'friends', alt: 'Friends in the Teyro app: a squad around the campfire, a friend request and a team chest', tier: 1 },
  { src: 'profile-tey', alt: 'A Teyro profile with a 47-day streak, level and Coins', tier: 2 },
  { src: 'awards', alt: 'Awards in the Teyro app: 14 of 26 medals won', tier: 3 },
] as const;

export function AirHome() {
  return (
    <section className={s.hero} aria-labelledby="home-title">
      <Clouds />
      <Land />

      <HomeNav />

      <div className={s.top}>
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

      <Wave />
    </section>
  );
}

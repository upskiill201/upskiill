import Link from 'next/link';
import { Glyph } from '@/components/art/Glyph';
import { TeyMark } from '@/components/brand/TeyMark';
import s from './AirHome.module.css';

/** Only the essential links, Airlearn style: the homepage has no other footer (founder, 2026-12-21). */
const LINKS: Array<[string, string]> = [
  ['Home', '/'],
  ['Blog', '/blog'],
  ['Terms of Use', '/terms'],
  ['Privacy Policy', '/privacy'],
  ['Contact us', 'mailto:support@teyro.app'],
];

/** The white band under the curve: who Teyro is, and the few links that matter. */
export function AirAbout() {
  return (
    <footer className={s.about}>
      <div className={s.aboutIn}>
        <div className={s.aboutBrand}>
          <div className={s.aboutMark}>
            <TeyMark size={40} />
            <span>Teyro</span>
          </div>
          <p>
            Teyro is dedicated to making real-world skills easy, effective and fun to learn for everyone. From coding and
            AI to money and leadership, our goal is to make every learner&rsquo;s journey fun and fulfilling.
          </p>
        </div>
        <nav className={s.aboutLinks} aria-label="Teyro">
          <h2>Company</h2>
          <ul>
            {LINKS.map(([label, href]) => (
              <li key={label}>
                <Link href={href}>
                  {label}
                  <Glyph name="upRight" size={15} strokeWidth={3} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={s.copy}>© {new Date().getFullYear()} Teyro. All rights reserved.</p>
    </footer>
  );
}

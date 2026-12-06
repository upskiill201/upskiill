'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { Art, type ArtName } from '@/components/art/Art';
import { TeyMark } from '@/components/brand/TeyMark';
import { captureCampaign, readCampaign } from '@/lib/acquisition/campaign';
import { flushOnboarding, trackOnboarding } from '@/lib/onboarding/v3/track';
import { gateHref } from '@/lib/launch';
import css from './MoneyLanding.module.css';

const CAMPAIGN = 'money';
const STEP = 'lp_money';
/** Straight into onboarding, no install screen in between (founder, 2026-12-06). */
const ONBOARDING = gateHref('/onboarding/0') ?? '/onboarding/0';

/**
 * Real, legal strategies wealthy people use, each a well-documented one:
 *  1. Buy assets, not liabilities: the core of Rich Dad Poor Dad.
 *  2. Buy, borrow, die: borrow against assets that keep growing instead of
 *     selling them; a loan is not income, so no tax is due on it.
 *  3. Business owners spend from pre-tax money: expenses that are ordinary
 *     and necessary for the business are deducted before tax.
 *  4. Pay yourself first: save and invest the moment money arrives, then live
 *     on what is left.
 * Kept short on purpose; the lessons carry the detail and the caveats.
 */
const SECRETS: { art: ArtName; label: string }[] = [
  { art: 'chart', label: 'Buy assets that pay you, not things that cost you' },
  { art: 'coins', label: 'Borrow against your assets instead of selling them' },
  { art: 'briefcase', label: 'Own a business and pay expenses before tax' },
  { art: 'piggy', label: 'Pay yourself first, before any bill' },
];

export default function MoneyLanding() {
  const reduce = useReducedMotion();
  const viewed = useRef(false);

  // Stamp the device and log the landing view once.
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    const c = captureCampaign(CAMPAIGN, window.location.search, navigator.userAgent);
    trackOnboarding(c.funnelId, STEP, 'VIEW', { answerValue: c.src });
  }, []);

  const onCta = () => {
    const c = readCampaign();
    if (c) trackOnboarding(c.funnelId, STEP, 'ANSWER', { answerKey: 'cta', answerValue: c.src });
    flushOnboarding();
  };

  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    // A <div>: the root layout already wraps every route in <main>.
    <div className={css.page}>
      <div className={css.inner}>
        <header className={css.brand}>
          <TeyMark size={40} priority />
          <span className={css.brandName}>Money with Teyro</span>
          <span className={css.socials} aria-label="On Instagram, TikTok and YouTube">
            <FaInstagram aria-hidden />
            <FaTiktok aria-hidden />
            <FaYoutube aria-hidden />
          </span>
        </header>

        <section className={css.hero}>
          <div className={css.copy}>
            <motion.p className={css.kicker} {...rise(0)}>
              Making wealth simple, one move at a time
            </motion.p>
            <motion.h1 className={css.title} {...rise(1)}>
              The money secrets <span className={css.mark}>the rich</span> use to get richer.
            </motion.h1>
            <motion.p className={css.sub} {...rise(2)}>
              Your roadmap to financial freedom starts here. Short, playful lessons that turn what the rich know
              about money into moves you can make this week.
            </motion.p>
            <motion.p className={css.tax} {...rise(3)}>
              <Art name="shield" size={32} />
              <span>
                Learn <strong>47 legal ways</strong> to reduce your taxes.
              </span>
            </motion.p>

            <motion.div className={css.ctaWrap} {...rise(4)}>
              <Link href={ONBOARDING} className={css.cta} onClick={onCta}>
                Start my money roadmap
              </Link>
              <p className={css.ctaNote}>No finance background needed.</p>
            </motion.div>
          </div>

          <motion.ol className={css.road} aria-label="Secrets of the rich" {...rise(2)}>
            {SECRETS.map((m, i) => (
              <motion.li
                key={m.art}
                className={css.stop}
                {...(reduce
                  ? {}
                  : {
                      initial: { opacity: 0, x: 16 },
                      animate: { opacity: 1, x: 0 },
                      transition: { duration: 0.35, delay: 0.35 + 0.12 * i },
                    })}
              >
                <span className={css.stopArt}>
                  <Art name={m.art} size={48} />
                </span>
                <span className={css.stopText}>
                  <span className={css.stopNum}>Secret {i + 1}</span>
                  <span className={css.stopLabel}>{m.label}</span>
                </span>
              </motion.li>
            ))}
          </motion.ol>
        </section>
      </div>
    </div>
  );
}

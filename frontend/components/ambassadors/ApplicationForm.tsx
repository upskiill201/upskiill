'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaWhatsapp, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { Glyph } from '@/components/art/Glyph';
import { PLATFORMS, whatsappNumber, type Platform } from '@/lib/ambassadors';
import { START_HREF } from '@/lib/seo/facts';
import s from './Ambassadors.module.css';

const LOGO: Partial<Record<Platform, typeof FaTiktok>> = {
  TIKTOK: FaTiktok,
  INSTAGRAM: FaInstagram,
  YOUTUBE: FaYoutube,
  FACEBOOK: FaFacebookF,
  X: FaXTwitter,
  LINKEDIN: FaLinkedinIn,
  WHATSAPP: FaWhatsapp,
};
const HANDLE: Partial<Record<Platform, string>> = { WHATSAPP: 'Your channel or group link', LINKEDIN: 'Your profile link', FACEBOOK: 'Your page or profile link' };

type Field = 'name' | 'email' | 'whatsapp' | 'country' | 'platform' | 'handle' | 'plan';
const ORDER: Field[] = ['name', 'email', 'whatsapp', 'country', 'platform', 'handle', 'plan'];
const EMPTY = { name: '', email: '', whatsapp: '', country: '', handle: '', plan: '', website: '' };

function check(v: typeof EMPTY, platform: Platform | null): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = 'Tell us your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email doesn't look right.";
  if (!whatsappNumber(v.whatsapp)) e.whatsapp = 'Start with + and your country code, like +44.';
  if (!v.country) e.country = 'Pick your country.';
  if (!platform) e.platform = 'Pick one. "I don\'t post" is fine too.';
  else if (platform !== 'NONE' && v.handle.trim().length < 2) e.handle = 'Add your handle or link.';
  if (v.plan.trim().length < 20) e.plan = 'Tell us a little more: a sentence or two.';
  return e;
}

/** The country list comes from the page (server): browsers name a few countries differently. */
export function ApplicationForm({ countries }: { countries: { code: string; name: string }[] }) {
  const [v, setV] = useState(EMPTY);
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [failed, setFailed] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  // The country the site already knows from the connection saves a scroll.
  useEffect(() => {
    const c = /(?:^|; )teyro_country=([A-Z]{2})/.exec(document.cookie)?.[1];
    if (c && countries.some((x) => x.code === c)) setV((old) => (old.country ? old : { ...old, country: c }));
  }, [countries]);
  useEffect(() => {
    if (state === 'sent') {
      window.scrollTo({ top: 0 });
      done.current?.focus();
    }
  }, [state]);

  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setV((old) => ({ ...old, [k]: value }));
    setErrors((old) => ({ ...old, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === 'sending') return;
    const wrong = check(v, platform);
    setErrors(wrong);
    setFailed(null);
    const first = ORDER.find((k) => wrong[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    // Ready for the thank-you screen before it shows.
    new window.Image().src = '/ambassadors/tey-yes.svg';
    try {
      const res = await fetch('/api/ambassador/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: v.name.trim(),
          email: v.email.trim(),
          whatsapp: whatsappNumber(v.whatsapp),
          country: v.country,
          platform,
          handle: platform === 'NONE' ? undefined : v.handle.trim(),
          plan: v.plan.trim(),
          website: v.website || undefined,
        }),
      });
      if (!res.ok) throw new Error(res.status === 429 ? 'busy' : 'failed');
      setState('sent');
    } catch (err) {
      setState('idle');
      setFailed(
        err instanceof Error && err.message === 'busy'
          ? 'Too many tries from here. Wait a few minutes, then send it again.'
          : "That didn't send. Your answers are still here, so try again.",
      );
    }
  }

  if (state === 'sent') {
    return (
      <div className={`${s.sheet} ${s.sent}`} role="status">
        <Image key="yes" className={s.yes} src="/ambassadors/tey-yes.svg" alt="" width={310} height={285} unoptimized priority />
        <h1 ref={done} tabIndex={-1} className={s.formTitle}>
          We got it, {v.name.trim().split(/\s+/)[0]}!
        </h1>
        <p className={s.sentText}>
          Your application is in. We&rsquo;ll read it, and if you&rsquo;re selected you&rsquo;ll hear from us on WhatsApp or by email.
        </p>
        <Link href={START_HREF} className={s.send}>
          Try Teyro while you wait
        </Link>
        <Link href="/" className={s.back}>
          Back to Teyro
        </Link>
      </div>
    );
  }

  const tie = (k: Field) => ({ 'data-field': k, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  return (
    <div className={s.formWrap}>
      <Image className={s.peek} src="/ambassadors/tey-peek.svg" alt="" width={240} height={176} unoptimized priority />
      <form ref={form} className={s.sheet} onSubmit={submit} noValidate>
        <h1 className={s.formTitle}>Become an ambassador</h1>
        <p className={s.formSub}>Anyone can join, creator or not.</p>

        <Row label="Your name" id="name" error={errors.name}>
          <input id="name" autoComplete="name" maxLength={80} value={v.name} onChange={set('name')} {...tie('name')} />
        </Row>
        <Row label="Email" id="email" error={errors.email}>
          <input id="email" type="email" inputMode="email" autoComplete="email" maxLength={160} value={v.email} onChange={set('email')} {...tie('email')} />
        </Row>
        <div className={s.two}>
          <Row label="WhatsApp number" id="whatsapp" error={errors.whatsapp}>
            <input id="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+44 7700 900123" maxLength={24} value={v.whatsapp} onChange={set('whatsapp')} {...tie('whatsapp')} />
          </Row>
          <Row label="Country" id="country" error={errors.country}>
            <span className={s.select}>
              <select id="country" autoComplete="country" value={v.country} onChange={set('country')} {...tie('country')}>
                <option value="">Choose…</option>
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
              <Glyph name="chevronDown" size={18} strokeWidth={3} />
            </span>
          </Row>
        </div>

        <fieldset className={s.row} aria-describedby={errors.platform ? 'platform-error' : undefined}>
          <legend>Do you post anywhere?</legend>
          <div className={s.chips}>
            {PLATFORMS.map(([id, label], i) => {
              const Logo = LOGO[id];
              return (
                <label key={id} className={s.chip}>
                  <input
                    type="radio"
                    name="platform"
                    value={id}
                    checked={platform === id}
                    onChange={() => {
                      setPlatform(id);
                      setErrors((old) => ({ ...old, platform: undefined, handle: undefined }));
                    }}
                    {...(i === 0 ? { 'data-field': 'platform' } : {})}
                  />
                  <span>
                    {Logo && <Logo size={18} aria-hidden="true" />}
                    {label}
                  </span>
                </label>
              );
            })}
          </div>
          <Problem id="platform" text={errors.platform} />
        </fieldset>

        {platform && platform !== 'NONE' && (
          <Row label={HANDLE[platform] ?? 'Your handle'} id="handle" error={errors.handle}>
            <input id="handle" autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder={HANDLE[platform] ? 'https://' : '@you'} maxLength={200} value={v.handle} onChange={set('handle')} {...tie('handle')} />
          </Row>
        )}

        <Row label="How will you bring users to Teyro?" id="plan" error={errors.plan}>
          <textarea id="plan" rows={4} maxLength={1500} placeholder="Tell friends, my class, a WhatsApp group, people at work, videos…" value={v.plan} onChange={set('plan')} {...tie('plan')} />
        </Row>

        {/* People never see this one; scripts fill it in. */}
        <div className={s.trap} aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
        </div>

        {failed && (
          <p className={s.failed} role="alert">
            {failed}
          </p>
        )}
        <button type="submit" className={s.send} disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send my application'}
        </button>
        <p className={s.privacy}>
          We only use this to review your application and contact you about it. <Link href="/privacy">Privacy</Link>
        </p>
      </form>
    </div>
  );
}

function Row({ label, id, error, children }: { label: string; id: Field; error?: string; children: ReactNode }) {
  return (
    <div className={s.row}>
      <label htmlFor={id}>{label}</label>
      {children}
      <Problem id={id} text={error} />
    </div>
  );
}

const Problem = ({ id, text }: { id: Field; text?: string }) =>
  text ? (
    <p id={`${id}-error`} className={s.error}>
      {text}
    </p>
  ) : null;

import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Glyph } from '@/components/art/Glyph';
import { LessonVisual } from '@/components/homepage/v3/Visuals';
import {
  LEARN_MONEY_HUB,
  MONEY_CHECKED,
  MONEY_START_HREF,
  MONEY_TOPICS,
  MONEY_TRIAL_LINE,
  getMoneyTopic,
  moneyPath,
} from '@/lib/seo/learnMoney';
import type { MoneyTopic } from '@/lib/seo/learnMoney';
import { getPostBySlug } from '@/lib/blog/posts';
import { gateHref, LEARNER_ENTRY, LEARNER_GATE } from '@/lib/launch';
import { LEARN_HUB } from '@/lib/seo/learn';
import { TEYRO } from '@/lib/seo/facts';
import { articleSchema, breadcrumbSchema, collectionSchema, faqSchema, itemListSchema, schemas } from '@/lib/seo/schema';
import JsonLd from '@/components/features/blog/JsonLd';
import FaqAccordion from '@/components/features/blog/FaqAccordion';
import CtaBlock from '@/components/features/blog/CtaBlock';
import { AnswerCard, Callout, LinkCards, ListCard, SectionHead, SeoHeader } from '@/components/seo/Blocks';
import type { LinkCardItem } from '@/components/seo/Blocks';
import s from '@/components/seo/Seo.module.css';

/*
 * Money landing pages: hub /learn-money and topic pages /learn-money/<slug>.
 * Server components; app/learn-money only picks which to render. Every button
 * goes to onboarding, and pricing is only ever "free trial" (lib/seo/learnMoney.ts).
 */

// Brand-blue accent (Seo.module.css default); --success-green is too light for text on white.
const ACCENT = { '--accent': 'var(--color-brand)' } as React.CSSProperties;
const DAILY = TEYRO.dailyTime.split(' —')[0];

/** Onboarding, or the notify-me form while the app is gated. */
const START = {
  href: gateHref(MONEY_START_HREF) ?? MONEY_START_HREF,
  label: LEARNER_GATE ? 'Get notified at launch' : 'Start your free trial',
};
const FINEPRINT = `${MONEY_TRIAL_LINE} · ${TEYRO.ads} · iPhone, Android and web`;
const CTA_TEXT = `${DAILY}, with streaks, leagues and Coins that keep you going. ${MONEY_TRIAL_LINE}.`;

const titleOf = (t: MoneyTopic) => `${t.title} | Teyro`;

/** Guide cards from real posts; a missing slug fails the build rather than shipping a dead link. */
function guideCards(t: MoneyTopic): LinkCardItem[] {
  return t.guides.map((slug) => {
    const post = getPostBySlug(slug);
    if (!post) throw new Error(`learn-money/${t.slug}: no blog post "${slug}"`);
    const title = post.frontmatter.title.replace(/\s*[:(].*$/, '');
    return { href: `/blog/${slug}`, kicker: 'Guide', title, text: post.frontmatter.description };
  });
}

function topicCard(t: MoneyTopic): LinkCardItem {
  return {
    href: moneyPath(t),
    kicker: t.status === 'path' ? 'Course' : 'Topic guide',
    title: t.label,
    text: t.dek,
  };
}

/* ── Metadata ────────────────────────────────────────────────────────── */

const HUB_TITLE = 'Learn Personal Finance Online in Minutes a Day | Teyro';
const HUB_DESCRIPTION =
  'Learn personal finance with short, game-like lessons: budgeting, saving, investing, spending habits and spotting scams. Start with a free trial.';

export const moneyHubMetadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  alternates: { canonical: LEARN_MONEY_HUB },
  openGraph: { type: 'website', url: LEARN_MONEY_HUB, title: HUB_TITLE, description: HUB_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: HUB_TITLE, description: HUB_DESCRIPTION },
};

export function moneyTopicMetadata(t: MoneyTopic): Metadata {
  const title = titleOf(t);
  const path = moneyPath(t);
  return {
    title,
    description: t.description,
    alternates: { canonical: path },
    openGraph: { type: 'article', url: path, title, description: t.description },
    twitter: { card: 'summary_large_image', title, description: t.description },
  };
}

/* ── Hub ─────────────────────────────────────────────────────────────── */

export function MoneyHub() {
  const live = MONEY_TOPICS.filter((t) => t.status === 'path');
  const guides = MONEY_TOPICS.filter((t) => t.status === 'coming');
  const faq = [
    {
      question: 'What is the best way to learn personal finance?',
      answer: `Little and often. Short daily practice on real situations, like building a budget or checking a scam text, sticks better than one long course. Teyro asks for ${DAILY}, and each lesson is ${TEYRO.lessonFormat.charAt(0).toLowerCase()}${TEYRO.lessonFormat.slice(1)}.`,
    },
    {
      question: 'What personal finance topics can I learn on Teyro?',
      answer: `There are money courses on ${live.map((t) => t.noun).join(', ')}. Each is a series of short, playable lessons with streaks and rewards.`,
    },
    {
      question: 'How much does Teyro cost?',
      answer: `You start with a ${MONEY_TRIAL_LINE}. After that, Teyro Pro opens every course. You see the exact price before you pay anything.`,
    },
    {
      question: 'Is this financial advice?',
      answer:
        'No. Teyro teaches general money skills and how things work. For decisions about your own situation, speak to a qualified, independent adviser.',
    },
  ];

  return (
    <div className={s.page} style={ACCENT}>
      <JsonLd
        data={schemas(
          collectionSchema({ name: 'Learn personal finance online', path: LEARN_MONEY_HUB, description: HUB_DESCRIPTION }),
          breadcrumbSchema([
            { name: 'Learn', path: LEARN_HUB },
            { name: 'Learn money', path: LEARN_MONEY_HUB },
          ]),
          itemListSchema(
            'Money topics',
            MONEY_TOPICS.map((t) => ({ name: t.label, url: moneyPath(t) })),
          ),
          faqSchema(faq),
        )}
      />

      <div className={s.hubBand}>
        <header className={s.hubHero}>
          <div className={s.hubCopy}>
            <span className={s.eyebrow}>Learn money on Teyro</span>
            <h1 className={`${s.display} ${s.hubTitle}`}>
              Learn personal finance, <em>five minutes at a time.</em>
            </h1>
            <p className={s.lead}>
              Budgeting, saving, smarter spending, investing and spotting scams, taught as short, playable lessons
              with streaks and rewards. The money skills school never taught you, in {DAILY}.
            </p>
            <div className={s.pillRow}>
              <a href="#courses" className={s.pill}>Money courses · {live.length}</a>
              <a href="#guides" className={s.pill}>Topic guides · {guides.length}</a>
              <Link href={LEARN_HUB} className={s.pill}>
                Learn coding and AI instead
              </Link>
            </div>
            <Link href={START.href} className={s.btn}>
              {START.label}
              <Glyph name="arrow" size={18} />
            </Link>
          </div>
          <div className={s.hubArt}>
            <Image src="/User onbarding Assets/tey/tablet.webp" alt="" width={260} height={300} className={s.hubTey} priority />
          </div>
        </header>
      </div>

      <div className={s.container}>
        <section className={s.section} aria-labelledby="courses">
          <SectionHead
            id="courses"
            eyebrow="Money courses"
            title="What you can learn"
            lead="Each topic is a full Teyro course of short lessons. Pick one when you start."
          />
          <LinkCards items={live.map(topicCard)} />
        </section>

        <section className={s.section} aria-labelledby="guides">
          <SectionHead
            id="guides"
            eyebrow="Topic guides"
            title="Go deeper on money"
            lead="Guides to the bigger ideas behind wealth, with a course to start from."
          />
          <LinkCards items={guides.map(topicCard)} columns={2} />
        </section>

        <section className={s.section} aria-labelledby="how">
          <SectionHead
            id="how"
            eyebrow="How Teyro teaches"
            title="Four short steps per lesson"
            lead="Every lesson follows the same rhythm, so a few minutes always moves you forward."
          />
          <Steps />
        </section>

        <div className={s.narrow}>
          <FaqAccordion items={faq} />
          <CtaBlock
            source="learn-money"
            cta={{ title: 'Get better with money, starting today', text: CTA_TEXT, href: MONEY_START_HREF, label: START.label }}
          />
          <p className={s.note}>General education, not personal financial advice.</p>
        </div>
      </div>
    </div>
  );
}

/* ── Topic page ──────────────────────────────────────────────────────── */

function Steps() {
  return (
    <ol className={s.steps}>
      {[
        ['Learn', 'One money idea, explained simply.'],
        ['Apply', 'Use it straight away on a real situation.'],
        ['Reflect', 'Lock it in with a quick check.'],
        ['Deepen', 'Go further with extra resources, if you want to.'],
      ].map(([t, body], i) => (
        <li key={t} className={s.card}>
          <span className={s.num}>{i + 1}</span>
          <h3 className={s.cardTitle}>{t}</h3>
          <p className={s.cardText}>{body}</p>
        </li>
      ))}
    </ol>
  );
}

export function MoneyTopicPage({ topic }: { topic: MoneyTopic }) {
  const path = moneyPath(topic);
  const title = titleOf(topic);
  const start = topic.startWith ? getMoneyTopic(topic.startWith) : null;
  const launchNote = LEARNER_GATE ? ` (The Teyro app opens soon; ${LEARNER_ENTRY.label.toLowerCase()}.)` : '';

  const faq = [
    ...topic.faq,
    {
      question: `Can I learn ${topic.noun} in a few minutes a day?`,
      answer: `Yes, if you are consistent. Short daily practice beats occasional long sessions because you remember more and keep going. Teyro asks for ${DAILY}, with a daily streak to keep you at it.`,
    },
    {
      question: topic.course ? `What is the ${topic.course} course?` : `Is there a ${topic.label} course on Teyro?`,
      answer: topic.course
        ? `${topic.course} is a Teyro course of short, playable lessons on ${topic.noun}. Every lesson is ${TEYRO.lessonFormat.charAt(0).toLowerCase()}${TEYRO.lessonFormat.slice(1)}. You start with a ${MONEY_TRIAL_LINE}.`
        : `Not a dedicated one yet (checked ${MONEY_CHECKED}). Start with ${start!.course}, which builds the foundations ${topic.noun} rests on.`,
    },
  ];

  const crumbs = [
    { name: 'Learn', path: LEARN_HUB },
    { name: 'Learn money', path: LEARN_MONEY_HUB },
  ];
  const siblings = MONEY_TOPICS.filter((t) => t.slug !== topic.slug).slice(0, 6).map(topicCard);

  return (
    <div className={s.page} style={ACCENT}>
      <JsonLd
        data={schemas(
          articleSchema({ path, title, description: topic.description, dateModified: MONEY_CHECKED }),
          breadcrumbSchema([...crumbs, { name: topic.label, path }]),
          faqSchema(faq),
        )}
      />

      <SeoHeader
        crumbs={crumbs}
        chip={`Money · ${topic.status === 'path' ? 'Teyro course' : 'Topic guide'}`}
        title={topic.h1}
        dek={topic.dek}
      />

      <div className={s.container}>
        <AnswerCard
          answer={`${topic.answer}${launchNote}`}
          visualNode={<LessonVisual question={topic.question} />}
          caption="A Teyro lesson: learn, apply, reflect, deepen"
          cta={START}
          fineprint={FINEPRINT}
        />

        {start && (
          <div className={s.narrow}>
            <Callout>
              No dedicated {topic.label} course on Teyro yet. <Link href={moneyPath(start)}>Start with {start.course}</Link>
              , which covers the foundations.
            </Callout>
          </div>
        )}

        <section className={s.section} aria-labelledby="covers">
          <SectionHead id="covers" eyebrow="What you’ll learn" title={`What learning ${topic.noun} covers`} />
          <div className={s.grid2}>
            <ListCard title="The skills" items={topic.covers} />
            <ListCard title="What changes for you" items={topic.outcomes} tinted />
          </div>
        </section>

        <section className={s.section} aria-labelledby="who">
          <SectionHead id="who" eyebrow="Who it’s for" title="This is for you if…" />
          <ListCard title="Sound familiar?" items={topic.forWho} />
        </section>

        <section className={s.section} aria-labelledby="how">
          <SectionHead
            id="how"
            eyebrow="How Teyro teaches"
            title="Four short steps per lesson"
            lead={`Learn in ${DAILY}. Every lesson follows the same rhythm, so a few minutes always moves you forward.`}
          />
          <Steps />
        </section>

        <section className={s.section} aria-labelledby="guides">
          <SectionHead id="guides" eyebrow="Free guides" title={`Read more about ${topic.noun}`} />
          <LinkCards items={guideCards(topic)} />
        </section>

        <div className={s.narrow}>
          <FaqAccordion items={faq} />
          <CtaBlock
            source={`learn-money:${topic.slug}`}
            cta={{
              title: start ? `Start with ${start.course}` : `Learn ${topic.noun} on Teyro`,
              text: CTA_TEXT,
              href: MONEY_START_HREF,
              label: START.label,
            }}
          />
          <p className={s.note}>General education, not personal financial advice.</p>
        </div>

        <section className={s.section} aria-labelledby="more">
          <SectionHead id="more" title="More money skills" />
          <LinkCards items={siblings} />
          <p className={s.note}>
            See every topic on <Link href={LEARN_MONEY_HUB}>Learn personal finance</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}

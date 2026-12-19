import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MoneyTopicPage, moneyTopicMetadata } from '@/components/seo/learn/MoneyPages';
import { MONEY_TOPICS, getMoneyTopic } from '@/lib/seo/learnMoney';

// /learn-money/<topic>: one landing page per money course or topic guide.
// Content lives in the repo, so it only changes on deploy: build once, never
// regenerate (hourly/daily ISR made every crawler visit rebuild the page and
// pushed Teyro over Vercel Hobby's Active CPU and ISR write limits, Dec 2026).
export const revalidate = false;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return MONEY_TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getMoneyTopic((await params).slug);
  return topic ? moneyTopicMetadata(topic) : {};
}

export default async function Page({ params }: Props) {
  const topic = getMoneyTopic((await params).slug);
  if (!topic) notFound();
  return <MoneyTopicPage topic={topic} />;
}

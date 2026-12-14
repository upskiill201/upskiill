import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MoneyTopicPage, moneyTopicMetadata } from '@/components/seo/learn/MoneyPages';
import { MONEY_TOPICS, getMoneyTopic } from '@/lib/seo/learnMoney';

// /learn-money/<topic>: one landing page per money course or topic guide.
export const revalidate = 86400;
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

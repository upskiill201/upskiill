import { MoneyHub, moneyHubMetadata } from '@/components/seo/learn/MoneyPages';

// /learn-money: the personal finance hub (registry: lib/seo/learnMoney.ts).
export const revalidate = 86400;
export const metadata = moneyHubMetadata;

export default function Page() {
  return <MoneyHub />;
}

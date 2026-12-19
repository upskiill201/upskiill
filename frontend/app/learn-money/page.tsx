import { MoneyHub, moneyHubMetadata } from '@/components/seo/learn/MoneyPages';

// /learn-money: the personal finance hub (registry: lib/seo/learnMoney.ts).
// Content lives in the repo, so it only changes on deploy: build once, never
// regenerate (hourly/daily ISR made every crawler visit rebuild the page and
// pushed Teyro over Vercel Hobby's Active CPU and ISR write limits, Dec 2026).
export const revalidate = false;
export const metadata = moneyHubMetadata;

export default function Page() {
  return <MoneyHub />;
}

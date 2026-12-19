import { trackSlugRoute } from '@/components/seo/learn/routes';

// A topic (/learn-coding/<topic>) or a place (/learn-coding/<place>).
const route = trackSlugRoute('coding');

// Content lives in the repo, so it only changes on deploy: build once, never
// regenerate (hourly/daily ISR made every crawler visit rebuild the page and
// pushed Teyro over Vercel Hobby's Active CPU and ISR write limits, Dec 2026).
export const revalidate = false;
export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

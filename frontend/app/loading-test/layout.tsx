import type { Metadata } from 'next';

/** Dev page for the loading screen. Kept out of search: noindex, so Google stops counting it as a duplicate. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

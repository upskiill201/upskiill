import type { Metadata } from 'next';

/** The installed app's start_url: a splash that forwards to home or sign-in. Kept out of search: noindex, so Google stops counting it as a duplicate. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

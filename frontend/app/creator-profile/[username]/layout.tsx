import type { Metadata } from 'next';

type Props = { params: Promise<{ username: string }>; children: React.ReactNode };

/**
 * The page is a client component, so its metadata lives here. Without its own
 * canonical, Search Console reported creator pages as "Duplicate without
 * user-selected canonical" (they inherited the old site-wide one).
 */
export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { username } = await params;
  const path = `/creator-profile/${encodeURIComponent(username)}`;
  return {
    title: `${username} | Teyro creator profile`,
    alternates: { canonical: path },
  };
}

export default function CreatorProfileLayout({ children }: Props) {
  return children;
}

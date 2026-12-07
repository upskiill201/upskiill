import type { Metadata } from 'next';
import CreatorLink from '@/components/campaign/CreatorLink';

/** teyro.app/bless — creator partner Bless's tracked link (lib/acquisition/creators). */

export const metadata: Metadata = {
  title: 'Teyro',
  robots: { index: false, follow: false },
};

export default function BlessLink() {
  return <CreatorLink code="bless" />;
}

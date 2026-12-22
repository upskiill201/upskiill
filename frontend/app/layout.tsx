import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import HeaderWrapper from "../components/layout/HeaderWrapper";
import FooterWrapper from "../components/layout/FooterWrapper";
import iosSplash from "../lib/pwa/iosSplash.json";
import { THEME_BOOT_SCRIPT } from "../lib/theme/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// NOTE: Baloo_2 (--font-celebration) is declared in app/(app)/layout.tsx, not
// here. It is used only by Celebration Engine scenes and the quests page, all
// of which live inside that group — loading it at the root meant serving three
// weights on /, /blog, /terms and /login, where a celebration cannot render.

export const viewport: Viewport = {
  themeColor: '#0172FD',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  // ── Base URL (required for Next.js to resolve relative OG/canonical URLs) ──
  metadataBase: new URL('https://www.teyro.app'),

  // ── Primary SEO ──
  // Describes what actually ships. The previous copy called Teyro an
  // "AI-personalized learning platform"; AI is Phase Two and disarmed, so that
  // was promising a product nobody could use yet.
  title: 'Teyro — The fun and effective way to learn skills',
  description:
    'Learn coding, AI, money, leadership, communication and more in short daily lessons, with streaks, leagues and friends that keep you going. Free to start.',

  // ── Keywords ──
  keywords: [
    // Core brand
    'Teyro', 'Teyro.app', 'Teyro learning platform', 'Teyro online learning',
    'Teyro platform', 'Teyro app', 'what is Teyro', 'Teyro learning', 'Teyro edtech',
    // Core product
    'online learning platform', 'skill learning platform', 'learn skills online',
    'edtech platform', 'gamified learning app', 'project-based learning platform',
    // Problem-based (high conversion)
    'online learning not working', 'why online courses fail', 'low course completion rates',
    'tired of online courses', 'ineffective online learning', 'problems with Udemy courses',
    'online learning frustration', 'boring online courses', 'outdated online courses',
    // Outcome-based
    'learn skills faster', 'build real skills', 'job-ready skills online',
    'project-based learning', 'learn by doing', 'practical skill learning',
    'structured learning programs', 'stay consistent learning',
    'skill development platform', 'personalized learning platform',
    // How it actually works — the shipped mechanics
    'learning app with streaks', 'earn XP learning', 'learning leaderboards',
    'weekly leagues learning app', 'daily learning habit app',
    'learning app rewards', 'short lessons app', 'learn and practice app',
    'installable learning app', 'offline learning app',
    // Creator side
    'create and sell courses', 'sell courses online', 'course creator platform',
    // Comparison / positioning
    'Duolingo for learning skills', 'Duolingo for coding', 'Duolingo for skill learning',
    'Duolingo for professional skills', 'learn personal finance online', 'learn leadership skills online', 'learn communication skills online', 'learn negotiation skills', 'learn AI tools', 'learn to code for beginners', 'Duolingo but for skills',
    'platform like Duolingo for skills', 'gamified learning platform for skills',
    'interactive learning like Duolingo', 'skill learning app like Duolingo',
    'Duolingo-style learning for skills', 'gamified skill learning platform',
    'interactive project-based learning platform', 'learn skills like Duolingo',
    'daily skill learning app', 'habit-based learning platform',
    'consistent learning system', 'skill learning with streaks',
    // Alternative platform comparison
    'better than Udemy', 'Coursera alternative', 'platforms like Udemy but better',
    'modern alternative to Coursera', 'interactive learning vs Udemy',
    'project-based learning vs Coursera',
    // Long-tail high-intent
    'best platform to learn skills online', 'how to learn skills faster online',
    'platforms better than Udemy', 'project-based learning platforms online',
    'how to stay consistent learning online',
    'platforms that help you build real skills',
    'is there a Duolingo for learning skills', 'apps like Duolingo for coding or skills',
    'how to learn skills daily like Duolingo', 'best gamified learning platforms for skills',
    'platforms that help you build skills not just watch',
  ],

  // ── Open Graph (social sharing) ──
  openGraph: {
    type: 'website',
    url: 'https://www.teyro.app',
    siteName: 'Teyro',
    title: 'Teyro — The fun and effective way to learn skills',
    description:
      'Learn coding, AI, money, leadership, communication and more in short daily lessons, with streaks, leagues and friends that keep you going. Free to start.',
    locale: 'en_US',
    images: [
      {
        url: '/teyro-og.png',
        width: 1200,
        height: 630,
        alt: 'Teyro — learn practical skills in short lessons',
      },
    ],
  },

  // ── Twitter Card ──
  twitter: {
    card: 'summary_large_image',
    site: '@teyroapp',
    title: 'Teyro — The fun and effective way to learn skills',
    description:
      'Learn coding, AI, money, leadership, communication and more in short daily lessons, with streaks, leagues and friends that keep you going. Free to start.',
    images: ['/teyro-og.png'],
  },

  // ── Robots ──
  // No site-wide canonical here: a canonical set in the root layout is
  // inherited by every page that forgets its own, which tells Google the page
  // is a copy of the homepage. The homepage sets its canonical in app/page.tsx.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': 160,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/Icons/tey-look-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Teyro',
    // Launch screens for the installed app (scripts/gen-app-icons.mjs); without
    // one per screen size iOS shows a blank white screen while Teyro boots.
    startupImage: iosSplash,
  },
  manifest: '/manifest.webmanifest',
};


import { SWRProvider } from "../components/providers/SWRProvider";
import { ServiceWorkerRegistrar } from "../components/providers/ServiceWorkerRegistrar";
import { TeyPushNavigation } from "../components/providers/TeyPushProvider";
import { PostHogProvider } from "../components/PostHogProvider";
import ReferralCapture from "../components/referral/ReferralCapture";
import SiteTracker from "../components/analytics/SiteTracker";

/**
 * Root layout — deliberately light.
 *
 * The entire authenticated student runtime (Gamification, Celebration, Herald,
 * Streak, ShopEngine, RewardAnimation, Audio, the four watchers and the two
 * engines) used to live here, which meant every visitor to the landing page,
 * the blog and the legal pages downloaded and booted it, and fired a handful of
 * authenticated requests that could only ever 401. It now lives in
 * app/(app)/layout.tsx, scoped to the routes that actually consume it.
 *
 * What stays here, and why:
 *  - ServiceWorkerRegistrar — PWA install has to work from the landing page.
 *  - SWRProvider — small, and NotificationBell/AdminUI need it outside (app).
 *  - PostHogProvider — removing it from marketing would delete the top of the
 *    acquisition funnel.
 *  - TeyPushNavigation — a notification tap must route from whatever page the
 *    learner happens to have open. Its authenticated other half (TeyPushSync)
 *    moved into (app).
 *  - HeaderWrapper / FooterWrapper — these already switch on pathname and
 *    render the right chrome (or none) per route; leaving them here keeps that
 *    behaviour byte-identical rather than re-deriving it per group.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Sets the dark theme before first paint (lib/theme/config.ts). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ServiceWorkerRegistrar />
        <ReferralCapture />
        <SiteTracker />
        <TeyPushNavigation />
        <SWRProvider>
          <PostHogProvider>
            <HeaderWrapper />
            <main className="flex-1" style={{ overflow: 'visible' }}>
              {children}
            </main>
            <FooterWrapper />
          </PostHogProvider>
        </SWRProvider>
      </body>
    </html>
  );
}

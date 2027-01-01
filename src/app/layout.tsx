import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import { QueryProvider } from "@/providers/query-provider";
import { GoogleAuthProvider } from "@/providers/google-auth-provider";
import { StoreHydration } from "@/components/providers/store-hydration";
import { BotProtection } from "@/components/providers/bot-protection";
import { SwipeHistory } from "@/components/common/swipe-history";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { CartDrawer } from "@/components/cart/cart-summary";
import { Toaster } from "@/components/ui/toaster";
import { PromotionCampaign } from "@/components/common/promotion-campaign";
import { BackToTop } from "@/components/layout/back-to-top";
import { ChatButtons } from "@/components/layout/chat-buttons";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { AnalyticsConsentBanner } from "@/components/analytics/analytics-consent";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/constants/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo/metadata";
import "./globals.css";

/**
 * Typography: **Inter** for English text and **Hind Siliguri** for Bangla.
 * Self-hosted through the @fontsource CSS bundles imported above (no build-time
 * Google Fonts fetch), so the storefront always renders the real Inter face.
 */
export const metadata: Metadata = {
  // `metadataBase` makes every relative canonical/Open Graph/Twitter URL
  // absolute. Without it Next warns and emits relative URLs, which crawlers and
  // social scrapers silently ignore.
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Thoughtful Tech for Everyday Life`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ["Helix", "electronics", "charger", "cable", "power bank", "mobile accessories", "bangladesh"],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  alternates: {
    types: {
      "application/xml": [
        { url: "/sitemap.xml", title: "Sitemap" },
      ],
    },
  },
  // Site-wide default. Transactional routes opt out with
  // `buildPageMetadata({ noIndex: true })`; there is deliberately NO root-level
  // `alternates.canonical`, because metadata is inherited — a canonical of "/"
  // here would point every page that forgets its own at the homepage.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${SITE_NAME} — Thoughtful Tech for Everyday Life`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Thoughtful Tech for Everyday Life`,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-surface text-ink font-sans antialiased" suppressHydrationWarning>
        <BotProtection />
        <GoogleAuthProvider>
          <QueryProvider>
            <SwipeHistory />
            <StoreHydration />
            <GoogleAnalytics />
            <AnalyticsConsentBanner />
            <Navbar />
            <CartDrawer />
            <Toaster />
            <PromotionCampaign />
            <BackToTop />
            <ChatButtons />
            <div className="flex flex-1 flex-col bg-[#06070a]">
              <main className="relative flex-1 overflow-clip rounded-b-[32px] bg-surface sm:rounded-b-[64px] lg:rounded-b-[96px]">{children}</main>
              <Footer />
            </div>
            <MobileBottomBar />
          </QueryProvider>
        </GoogleAuthProvider>
      </body>
    </html>
  );
}

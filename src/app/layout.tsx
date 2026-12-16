import type { Metadata, Viewport } from "next";
import { Anton, IBM_Plex_Sans_Arabic, Inter_Tight } from "next/font/google";
import { I18nProvider } from "@/i18n/I18nProvider";
import { localeBootScript } from "@/i18n/config";
import { en } from "@/i18n/locales/en";
import { ar } from "@/i18n/locales/ar";
import { site } from "@/content/site";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({
  weight: ["300", "400", "500", "700"],
  subsets: ["arabic"],
  variable: "--font-plex-arabic",
  display: "swap",
});

const hasDomain = Boolean(site.siteUrl);

export const metadata: Metadata = {
  ...(hasDomain ? { metadataBase: new URL(site.siteUrl) } : {}),
  title: en.meta.title,
  description: en.meta.description,
  applicationName: "The Black Horse",
  authors: [{ name: site.name }],
  keywords: [
    "Aziz Mezdag",
    "The Black Horse",
    "personal trainer",
    "online coach",
    "bodybuilding",
    "physique development",
    "fitness model",
  ],
  // Canonical + hreflang only once a real domain is configured (NEXT_PUBLIC_SITE_URL).
  ...(hasDomain
    ? {
        alternates: {
          canonical: "/",
          // Single URL serves both languages (client-side switch). If you later add
          // /ar routing, point "ar" at that path.
          languages: { en: "/", ar: "/", "x-default": "/" },
        },
      }
    : {}),
  openGraph: {
    type: "profile",
    title: en.meta.title,
    description: en.meta.description,
    siteName: "The Black Horse",
    locale: "en_US",
    alternateLocale: ["ar_AR"],
    firstName: "Aziz",
    lastName: "Mezdag",
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.title,
    description: en.meta.description,
  },
  other: {
    // Arabic SEO metadata (the page also swaps title/description live on language change)
    "title:ar": ar.meta.title,
    "description:ar": ar.meta.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Only verifiable facts: name, brand, roles from the client brief, official profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.brand,
  jobTitle: ["Personal Trainer", "Online Fitness Coach"],
  sameAs: [site.social.instagram.url, site.social.youtube.url],
  ...(hasDomain ? { url: site.siteUrl } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${anton.variable} ${interTight.variable} ${plexArabic.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}

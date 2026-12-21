import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ScrollToTop } from "../components/shared/scroll-to-top";
import { portfolioTheme } from "../components/shared/theme";
import { SeoContent } from "../components/shared/seo-content";
import { ThemeCanvas } from "../components/shared/theme-canvas";
import {
  alternateNames,
  personName,
  siteDescription,
  siteUrl,
  socialProfiles,
} from "../lib/site";

const bebasNeue = localFont({
  src: "../public/fonts/BebasNeue/BebasNeue-Regular.ttf",
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  verification: {
    google: "o9d30xApY-Jdi1zVpi2NrLXwXVZgmpcc9SOJSup87-Q",
  },

  title: {
    default: `${personName} | Software Engineer`,
    template: `%s | ${personName}`,
  },
  description: siteDescription,
  applicationName: `${personName} Portfolio`,
  category: "technology",
  keywords: [
    personName,
    ...alternateNames,
    "software engineer",
    "Next.js developer",
    "React developer",
    "TypeScript developer",
  ],
  authors: [{ name: personName, url: siteUrl }],
  creator: personName,
  publisher: personName,
  alternates: { canonical: "/" },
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
    title: `${personName} | Software Engineer`,
    description: siteDescription,
    siteName: `${personName} Portfolio`,
    url: siteUrl,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: `${personName} — Software Engineer`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${personName} | Software Engineer`,
    description: siteDescription,
    images: ["/og-image.webp"],
  },

  icons: {
    icon: [
      {
        url: "/favicon-light.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={`lg:overflow-hidden ${bebasNeue.variable}`}
      lang="en"
      style={
        {
          "--bg": portfolioTheme.surface,
          "--primary": portfolioTheme.primary,
          "--ink": portfolioTheme.ink,
          "--deep": portfolioTheme.deep,
          "--glow": portfolioTheme.glow,
          "--ink-color-1": portfolioTheme.inkColor1,
          "--ink-color-2": portfolioTheme.inkColor2,
          "--grain-opacity": portfolioTheme.grainOpacity,
          "--grain-size": portfolioTheme.grainSize,
          "--ink-overlay-blur": portfolioTheme.overlayBlur,
        } as React.CSSProperties
      }
    >
      <head>
        <link rel="preload" as="image" href="/textures/grain.png" />
      </head>
      <body className="bg-[var(--bg)]">
        <ScrollToTop />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: personName,
                  alternateName: alternateNames,
                  url: siteUrl,
                  jobTitle: "Software Engineer",
                  description: siteDescription,
                  sameAs: socialProfiles,
                  knowsAbout: [
                    "Next.js",
                    "React",
                    "React Native",
                    "TypeScript",
                    "Express.js",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: `${personName} Portfolio`,
                  description: siteDescription,
                  inLanguage: "en",
                  about: { "@id": `${siteUrl}/#person` },
                  publisher: { "@id": `${siteUrl}/#person` },
                },
                {
                  "@type": "ProfilePage",
                  "@id": `${siteUrl}/#profile`,
                  url: siteUrl,
                  name: `${personName} | Software Engineer`,
                  isPartOf: { "@id": `${siteUrl}/#website` },
                  mainEntity: { "@id": `${siteUrl}/#person` },
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <SeoContent page="home" />
        <div className="min-h-screen w-full">
          <ThemeCanvas>{children}</ThemeCanvas>
        </div>
      </body>
    </html>
  );
}

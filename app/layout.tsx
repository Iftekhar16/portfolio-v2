import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ScrollToTop } from "../components/shared/scroll-to-top";
import { portfolioTheme } from "../components/shared/theme";

const bebasNeue = localFont({
  src: "../public/fonts/BebasNeue/BebasNeue-Regular.ttf",
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-iftekhar.vercel.app"),

  title: "Iftekhar Hossain • Software Engineer",
  description:
    "Software Engineer specializing in Next.js, React, Express.js, and TypeScript",

  openGraph: {
    title: "Iftekhar Hossain • Software Engineer",
    description:
      "Software Engineer specializing in Next.js, React, Express.js, and TypeScript",
    siteName: "Iftekhar Hossain • Portfolio",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Iftekhar Hossain • Software Engineer",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Iftekhar Hossain • Software Engineer",
    description:
      "Software Engineer specializing in Next.js, React, Express.js, and TypeScript",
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
        <div className="min-h-screen w-full">{children}</div>
      </body>
    </html>
  );
}

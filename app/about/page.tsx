import type { Metadata } from "next";
import { ResponsiveAboutPage } from "../../components/about/about-page";
import { SeoContent } from "../../components/shared/seo-content";
import { personName, siteUrl } from "../../lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${personName}, a software engineer specializing in modern web, mobile, and backend applications.`,
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: `About ${personName}`,
    description: `Learn about ${personName}, a software engineer specializing in modern web, mobile, and backend applications.`,
    url: `${siteUrl}/about`,
    type: "profile",
  },
};

export default function Page() {
  return <><SeoContent page="about" /><ResponsiveAboutPage /></>;
}

import type { Metadata } from "next";
import { ResponsiveSelectedProjectsPage } from "../../components/selected-projects/selected-projects-page";
import { SeoContent } from "../../components/shared/seo-content";
import { personName, siteUrl } from "../../lib/site";

export const metadata: Metadata = {
  title: `Selected Projects by ${personName}`,
  description: `Explore selected software engineering projects by ${personName}, including Exambinary, Pawslyf, PlayrPadel, and CDMB.`,
  alternates: { canonical: `${siteUrl}/selected-projects` },
};

export default function Page() {
  return (
    <>
      <SeoContent page="projects" />
      <ResponsiveSelectedProjectsPage />
    </>
  );
}

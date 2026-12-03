"use client";

import { SelectedProjectsView } from "../../components/selected-projects/selected-projects-view";
import { MobileSelectedProjectsView } from "../../components/mobile/mobile-selected-projects-view";
import { useDesktopLayout } from "../../components/shared/use-desktop-layout";

const Page = () => {
  const isDesktop = useDesktopLayout();
  if (isDesktop === null) return null;
  return isDesktop ? <SelectedProjectsView /> : <MobileSelectedProjectsView />;
};
export default Page;

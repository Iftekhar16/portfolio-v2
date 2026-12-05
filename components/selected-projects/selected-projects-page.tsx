"use client";
import { SelectedProjectsView } from "./selected-projects-view";
import { MobileSelectedProjectsView } from "../mobile/mobile-selected-projects-view";
import { useDesktopLayout } from "../shared/use-desktop-layout";
export const ResponsiveSelectedProjectsPage = () => {
  const isDesktop = useDesktopLayout();
  if (isDesktop === null) return null;
  return isDesktop ? <SelectedProjectsView /> : <MobileSelectedProjectsView />;
};

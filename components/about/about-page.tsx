"use client";
import { AboutView } from "./about-view";
import { MobileAboutView } from "../mobile/mobile-about-view";
import { useDesktopLayout } from "../shared/use-desktop-layout";
export const ResponsiveAboutPage = () => {
  const isDesktop = useDesktopLayout();
  if (isDesktop === null) return null;
  return isDesktop ? <AboutView /> : <MobileAboutView />;
};

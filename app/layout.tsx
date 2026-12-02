import type { Metadata } from "next";
import "./globals.css";
import { ScrollToTop } from "../components/shared/scroll-to-top";

export const metadata: Metadata = {
  title: "Iftekhar • Portfolio",
  description: "Software Engineer | Next.js | React | Express.js | TypeScript",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-white">
        <ScrollToTop />
        <div className="min-h-screen w-full">
          {children}
        </div>
      </body>
    </html>
  );
}

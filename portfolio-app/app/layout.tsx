import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/header";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const jomolhari = localFont({
  src: "../public/fonts/Jomolhari-Regular.ttf",
  display: "swap",
  variable: "--font-jomolhari",
});

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jomolhari.variable} h-full antialiased`}>
      <body className="min-h-full">
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-50 bg-[#7F011F] px-4 py-2 text-sm text-[#FFF9EA] focus:not-sr-only"
        >
          Skip to content
        </a>
        <Header
          brandName={SITE_CONFIG.name}
          fullName={SITE_CONFIG.fullName}
          menuItems={SITE_CONFIG.navItems}
        />
        {children}
      </body>
    </html>
  );
}

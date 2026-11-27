import type { Metadata, Viewport } from "next";
import { MissionTrail } from "@/components/MissionTrail";
import localFont from "next/font/local";
import { PersonalCursor } from "@/components/PersonalCursor";
import { CursorInkTrail } from "@/components/CursorInkTrail";
import { CaseStudyPreviewProvider } from "@/components/CaseStudyDirectory";
import { HOME_DESCRIPTION, HOME_PATH, HOME_SOCIAL_IMAGE, HOME_TITLE, SITE_NAME, SITE_URL, TITLE_TEMPLATE } from "@/lib/seo";
import "@/app/globals.css";
import "@/i18n/localized.css";
import { languageAlternates } from "@/i18n/routes";

const display = localFont({ src: "../../public/fonts/BarlowCondensed-Black.ttf", variable: "--font-display", weight: "900", display: "swap" });
const mono = localFont({ src: "../../public/fonts/IBMPlexMono-Regular.ttf", variable: "--font-mono", weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: HOME_PATH, languages: languageAlternates(HOME_PATH) },
  title: {
    default: HOME_TITLE,
    template: TITLE_TEMPLATE,
  },
  description: HOME_DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: {
    url: `${SITE_URL}${HOME_PATH}`,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description:
      "Real problems. Working systems. Product engineering, frontend and AI integration.",
    type: "website",
    images: [HOME_SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_SOCIAL_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg?v=tg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png?v=tg", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${mono.variable}`}><PersonalCursor /><CursorInkTrail /><CaseStudyPreviewProvider>{children}</CaseStudyPreviewProvider><MissionTrail /></body>
    </html>
  );
}

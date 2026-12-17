import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import type { SiteContent } from "../_i18n/types";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07111F",
  colorScheme: "dark",
};

export function buildMetadata(content: SiteContent): Metadata {
  const { title, description, ogLocale } = content.meta;

  return {
    metadataBase: new URL("https://1ailab.com"),
    title,
    description,
    applicationName: "1AI",
    alternates: {
      canonical: content.path,
      languages: {
        ko: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      shortcut: "/favicon.svg",
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale: content.locale === "ko" ? ["en_US"] : ["ko_KR"],
      url: content.path,
      siteName: "1AI",
      title,
      description,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function RootShell({
  locale,
  children,
}: {
  locale: SiteContent["locale"];
  children: ReactNode;
}) {
  return (
    <html lang={locale} className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

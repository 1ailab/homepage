import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const title = "1AI | AI로 일하는 회사를 설계합니다";
const description =
  "1AI는 비즈니스 병목에서 시작해 업무·에이전트·역량 시스템을 연결하고, 에이전트 실행과 사람의 책임이 조화를 이루는 AI 네이티브 운영모델을 설계합니다.";

export const metadata: Metadata = {
  metadataBase: new URL("https://1ailab.com"),
  title,
  description,
  applicationName: "1AI",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07111F",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

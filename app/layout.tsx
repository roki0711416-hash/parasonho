import type { Metadata } from "next";
import { Geist, Geist_Mono, Saira_Condensed } from "next/font/google";
import { OG_IMAGE, SITE_URL } from "./lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sairaCondensed = Saira_Condensed({
  variable: "--font-saira",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Para Sonho｜ブラジルサッカー留学・海外サッカー挑戦サポート",
    template: "%s｜Para Sonho / パラソーニョ",
  },
  description:
    "Para Sonho（パラソーニョ）は、本場ブラジルでサッカー留学に挑戦する選手をサポートします。現地クラブ練習、生活サポート、通訳、チーム遠征まで対応。",
  keywords: [
    "パラソーニョ",
    "Para Sonho",
    "ブラジルサッカー留学",
    "サッカー留学",
    "海外サッカー留学",
    "ブラジル 留学 サッカー",
    "ブラジル留学",
    "サッカー海外挑戦",
  ],
  authors: [{ name: "松永 ケビン" }],
  creator: "松永 ケビン",
  publisher: "Para Sonho / パラソーニョ",
  alternates: {
    canonical: "/ja",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: "Para Sonho / パラソーニョ",
    title: "Para Sonho｜ブラジルサッカー留学・海外サッカー挑戦サポート",
    description:
      "Para Sonho（パラソーニョ）は、本場ブラジルでサッカー留学に挑戦する選手をサポートします。",
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Para Sonho｜ブラジルサッカー留学・海外サッカー挑戦サポート",
    description:
      "本場ブラジルでのサッカー留学・海外サッカー挑戦をサポート。現地クラブ練習・生活・通訳・チーム遠征まで対応。",
    site: "@Para_Sonho",
    creator: "@Para_Sonho",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "sports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} ${sairaCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

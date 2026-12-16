import type { Metadata } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import { OG_IMAGE, SITE_URL } from "./lib/site";
import "./globals.css";

const display = Shippori_Mincho({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["Hiragino Mincho ProN", "Yu Mincho", "serif"],
});

const body = Zen_Kaku_Gothic_New({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  fallback: ["Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Para Sonho｜ブラジルサッカー留学・海外サッカー挑戦サポート",
    template: "%s｜Para Sonho / パラソーニョ",
  },
  description:
    "Para Sonho（パラソーニョ）は、ブラジルの提携クラブでサッカーを続ける選手を支えます。練習の調整、生活、通訳、チーム遠征まで。運営は静岡県磐田市の個人事業、代表は松永ケビンです。費用は個別見積もりです。",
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
      "ブラジルの提携クラブでの練習、生活、通訳を支えるサッカー留学サポート。運営は静岡県磐田市、代表は松永ケビンです。",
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
      "ブラジルの提携クラブでの練習、生活、通訳、チーム遠征まで。費用は個別見積もりです。",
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
    <html lang="ja" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

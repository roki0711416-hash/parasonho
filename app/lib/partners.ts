/**
 * 提携サービスの固定情報。表示文言は各言語の辞書にある。
 * FOOTLINK のロゴは https://footlink.jp/brand/footlink-icon-400.png を同梱している。
 */
export const partnerLinks = {
  shimizu: {
    href: "https://hiroki-soccer.vercel.app/",
    image: "/images/staff/hiroki-shimizu.jpg",
    frameClassName: "h-28 w-[4.5rem] bg-[#E7EEEA] sm:h-32 sm:w-24",
    imageClassName: "object-cover object-[center_22%]",
  },
  footlink: {
    href: "https://footlink.jp",
    image: "/images/partners/footlink-icon.png",
    frameClassName: "h-24 w-24 bg-[#12382A] sm:h-28 sm:w-28",
    imageClassName: "object-cover",
  },
} as const;

export const partnerIds = ["shimizu", "footlink"] as const;

export type PartnerId = (typeof partnerIds)[number];

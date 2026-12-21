/**
 * 提携サービスの固定情報。表示文言は各言語の辞書にある。
 */
export const partnerLinks = {
  shimizu: {
    href: "https://hiroki-soccer.vercel.app/",
    image: "/images/staff/hiroki-shimizu.jpg",
    frameClassName: "h-28 w-[4.5rem] bg-[#E7EEEA] sm:h-32 sm:w-24",
    imageClassName: "object-cover object-[center_22%]",
  },
} as const;

export const partnerIds = ["shimizu"] as const;

export type PartnerId = (typeof partnerIds)[number];

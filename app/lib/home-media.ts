/** トップの写真。Instagramの画面キャプチャや暗いシルエットは使わない。 */
export const homeMedia = {
  hero: {
    src: "/images/local-network/cta-background.webp",
    className: "object-[center_22%]",
  },
  about: {
    src: "/images/local-network/02-apafut-trust.webp",
    className: "object-[center_18%]",
  },
  strengths: {
    support: {
      src: "/images/local-network/05-apafut-facility.webp",
      className: "object-[center_42%]",
    },
    interpreting: {
      src: "/images/staff/kevin-matsunaga-card.jpg",
      className: "object-[center_18%]",
    },
    matches: {
      src: "/images/clubs/apafut/grass-field.jpg",
      className: "object-[center_55%]",
    },
    reports: {
      src: "/images/local-network/06-paulo-miranda-exchange.webp",
      className: "object-center",
    },
  },
  clubs: {
    apafut: {
      src: "/images/clubs/apafut/indoor-court.jpg",
      className: "object-center",
    },
    "academia-paulo-miranda": {
      src: "/images/clubs/paulo-miranda/grass-field.jpg",
      className: "object-[center_42%]",
    },
  },
  programs: {
    short: {
      src: "/images/clubs/paulo-miranda/artificial-turf.jpg",
      className: "object-[center_62%]",
    },
    mid: {
      src: "/images/clubs/apafut/covered-turf.jpg",
      className: "object-center",
    },
    long: {
      src: "/images/clubs/apafut/training-gym.jpg",
      className: "object-center",
    },
    pro: {
      src: "/images/IMG_5800.jpg",
      className: "object-center",
    },
  },
  staff: {
    kevin: {
      src: "/images/staff/kevin-matsunaga-card.jpg",
      className: "object-[center_15%]",
    },
    wellington: {
      src: "/images/staff/wellington-monteiro.jpg",
      className: "object-[68%_18%]",
    },
    hiroki: {
      src: "/images/staff/hiroki-shimizu.jpg",
      className: "object-[center_22%]",
    },
  },
  final: {
    src: "/images/clubs/paulo-miranda/grass-field.jpg",
    className: "object-[center_40%]",
  },
} as const;

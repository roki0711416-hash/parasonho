"use client";

import type { ReactNode } from "react";
import Photo from "./Photo";
import PhotoBackdrop from "./PhotoBackdrop";
import { useI18n } from "../lib/i18n/I18nProvider";
import { FIELD_IMAGE, HERO_IMAGE } from "../lib/images";

type PagePhotoSectionVariant = "hero" | "footer" | "cta";

interface PagePhotoSectionProps {
  children: ReactNode;
  src?: string;
  alt?: string;
  variant?: PagePhotoSectionVariant;
  className?: string;
  contentClassName?: string;
  priority?: boolean;
}

const defaultSrc: Record<PagePhotoSectionVariant, string> = {
  hero: HERO_IMAGE,
  footer: FIELD_IMAGE,
  cta: FIELD_IMAGE,
};

const defaultAlt: Record<"ja" | "en" | "pt", Record<PagePhotoSectionVariant, string>> = {
  ja: {
    hero: "ブラジルのグラウンドで練習する選手",
    footer: "ブラジルの天然芝グラウンド",
    cta: "ブラジルの天然芝グラウンド",
  },
  en: {
    hero: "Players training on a pitch in Brazil",
    footer: "A natural grass pitch in Brazil",
    cta: "A natural grass pitch in Brazil",
  },
  pt: {
    hero: "Jogadores treinando em um campo no Brasil",
    footer: "Um campo de grama natural no Brasil",
    cta: "Um campo de grama natural no Brasil",
  },
};

export default function PagePhotoSection({
  children,
  src,
  alt,
  variant = "hero",
  className = "",
  contentClassName = "",
  priority = false,
}: PagePhotoSectionProps) {
  const { locale } = useI18n();
  const alts = locale === "ja" || locale === "pt" ? defaultAlt[locale] : defaultAlt.en;
  const image = { src: defaultSrc[variant], alt: alts[variant] };

  if (variant === "hero") {
    return (
      <section className="border-b border-[#d5e6dc]">
        <div className="relative aspect-[16/9] max-h-80 w-full overflow-hidden bg-[#009C3B] sm:aspect-[2.4/1] sm:max-h-[26rem]">
          <Photo
            src={src ?? image.src}
            alt={alt ?? image.alt}
            priority={priority}
            sizes="100vw"
            className="h-full w-full"
            imageClassName="object-cover object-[center_42%]"
          />
        </div>
        <div className={`ps-container py-8 sm:py-12 ${contentClassName}`}>{children}</div>
      </section>
    );
  }

  return (
    <section className={`relative overflow-hidden ${className}`}>
      <PhotoBackdrop src={src ?? image.src} alt={alt ?? image.alt} variant={variant} priority={priority} />
      <div className={`relative z-10 ps-on-photo ${contentClassName}`}>{children}</div>
    </section>
  );
}

import type { ReactNode } from "react";
import Photo from "./Photo";
import PhotoBackdrop from "./PhotoBackdrop";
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

const defaultImage: Record<PagePhotoSectionVariant, { src: string; alt: string }> = {
  hero: { src: HERO_IMAGE, alt: "ブラジルのグラウンドで練習する選手" },
  footer: { src: FIELD_IMAGE, alt: "ブラジルの天然芝グラウンド" },
  cta: { src: FIELD_IMAGE, alt: "ブラジルの天然芝グラウンド" },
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
  const image = defaultImage[variant];

  if (variant === "hero") {
    return (
      <section className="border-b border-[#d9d1c3]">
        <div className="relative aspect-[16/9] max-h-80 w-full overflow-hidden bg-[#1b3d2f] sm:aspect-[2.4/1] sm:max-h-[26rem]">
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

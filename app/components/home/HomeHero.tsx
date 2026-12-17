"use client";

import Image from "next/image";
import LineIcon from "../LineIcon";
import { homeMedia } from "../../lib/home-media";
import type { Dictionary } from "../../lib/i18n/dictionaries/types";

type HeroCopy = Dictionary["home"]["landing"]["hero"];

type HomeHeroProps = {
  hero: HeroCopy;
  lineUrl: string;
  lineLabel: string;
  formHref: string;
  guideHref: string;
  guideLabel: string;
};

export default function HomeHero({ hero, lineUrl, lineLabel, formHref, guideHref, guideLabel }: HomeHeroProps) {
  return (
    <section>
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#009C3B] sm:aspect-[2.35/1] sm:max-h-[32rem]">
        <Image
          src={homeMedia.hero.src}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className={`object-cover ${homeMedia.hero.className}`}
        />
      </div>
      <div className="ps-container py-8 sm:py-12">
        <p className="text-sm text-[#5c6560]">{hero.eyebrow}</p>
        <h1 className="mt-3 text-[1.7rem] leading-[1.45] sm:text-[2.6rem] lg:text-[3.15rem]">
          {hero.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-4 max-w-[38rem] text-lg">{hero.subtitle}</p>
        <p className="mt-3 max-w-[38rem]">{hero.lead}</p>
        <div className="mt-6 hidden max-w-xl flex-col gap-3 sm:flex sm:flex-row sm:flex-wrap">
          <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="ps-action ps-action-line">
            <LineIcon className="h-5 w-5" />
            {lineLabel}
          </a>
          <a href={guideHref} className="ps-action ps-action-ink">
            {guideLabel}
          </a>
          <a href={formHref} className="ps-action ps-action-ghost">
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}

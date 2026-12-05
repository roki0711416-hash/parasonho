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
};

export default function HomeHero({ hero, lineUrl, lineLabel, formHref }: HomeHeroProps) {
  return (
    <section className="relative h-[calc(100svh-4.625rem)] w-full overflow-hidden sm:h-auto sm:min-h-[calc(100svh-4.75rem)]">
      <Image
        src={homeMedia.hero.src}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover ${homeMedia.hero.className}`}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#061910]/90 via-[#061910]/48 to-[#061910]/28"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 hidden bg-gradient-to-r from-[#061910]/55 via-[#061910]/15 to-transparent sm:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-5 pb-24 pt-5 sm:h-auto sm:min-h-[calc(100svh-4.75rem)] sm:justify-center sm:px-8 sm:pb-20 sm:pt-24">
        <p className="br-animate text-xs font-bold tracking-[0.28em] text-[#F0D78A]">{hero.eyebrow}</p>
        <h1 className="br-animate br-animate-delay-1 mt-3 max-w-5xl text-[clamp(2.15rem,7vw,4.6rem)] font-extrabold leading-[1.08] tracking-tight text-white">
          {hero.titleLines.map((line, index) => (
            <span key={line} className="block sm:inline">
              {index > 0 && <span className="hidden sm:inline"> </span>}
              {line}
            </span>
          ))}
        </h1>
        <p className="br-animate br-animate-delay-1 mt-3 max-w-3xl text-[clamp(1.05rem,2.4vw,1.45rem)] font-bold leading-snug text-white">
          {hero.subtitle}
        </p>
        <p className="br-animate br-animate-delay-2 mt-3 max-w-xl text-base leading-7 text-white/88">{hero.lead}</p>

        <div className="br-animate br-animate-delay-3 mt-6 flex w-full max-w-xl flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0B7A3A] px-6 text-base font-bold text-white shadow-[0_12px_30px_-16px_rgba(0,0,0,0.8)] transition motion-safe:hover:-translate-y-0.5 hover:bg-[#096832]"
          >
            <LineIcon className="h-5 w-5" />
            {lineLabel}
          </a>
          <a
            href={formHref}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 text-base font-bold text-white backdrop-blur-sm transition motion-safe:hover:-translate-y-0.5 hover:bg-white/20"
          >
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}

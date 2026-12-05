import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Locale } from "../lib/i18n/config";
import type { Dictionary } from "../lib/i18n/dictionaries/types";
import { partnerIds, partnerLinks, type PartnerId } from "../lib/partners";

type PartnersCopy = Dictionary["about"]["partners"];

function PartnerCard({
  id,
  copy,
  tone,
}: {
  id: PartnerId;
  copy: PartnersCopy;
  tone: "home" | "embedded";
}) {
  const meta = partnerLinks[id];
  const item = copy[id];
  const titleColor = tone === "home" ? "text-[#0A3D2C]" : "text-[#14213D]";
  const bodyColor = tone === "home" ? "text-[#1C2B24]" : "text-[#111111]/70";
  const kindColor = tone === "home" ? "text-[#7A5A10]" : "text-[#C4842A]";

  return (
    <a
      href={meta.href}
      target="_blank"
      rel="noopener noreferrer"
      className="ps-card group flex h-full gap-4 p-4 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017] sm:gap-5 sm:p-5"
    >
      <div className={`relative shrink-0 overflow-hidden rounded-xl ${meta.frameClassName}`}>
        <Image
          src={meta.image}
          alt={item.imageAlt}
          fill
          sizes="112px"
          className={meta.imageClassName}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className={`text-xs font-bold tracking-[0.14em] ${kindColor}`}>{item.kind}</p>
        {item.reading ? (
          <p className="mt-1 text-[10px] font-semibold tracking-[0.16em] text-[#111111]/45">{item.reading}</p>
        ) : null}
        <h3 className={`text-base font-extrabold leading-snug sm:text-lg ${titleColor} ${item.reading ? "mt-0.5" : "mt-1"}`}>
          {item.name}
        </h3>
        <p className={`mt-1 text-sm font-semibold leading-6 ${titleColor}`}>{item.relation}</p>
        <p className={`mt-2 text-sm leading-6 ${bodyColor} ${tone === "home" ? "sm:text-base sm:leading-7" : ""}`}>
          {item.description}
        </p>
        <p className={`mt-3 inline-flex items-center gap-1.5 text-sm font-bold ${titleColor} group-hover:text-[#7A5A10]`}>
          {copy.visit}
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="sr-only">（{copy.newTab}）</span>
        </p>
      </div>
    </a>
  );
}

export default function PartnerServices({
  copy,
  locale,
  variant,
}: {
  copy: PartnersCopy;
  locale: Locale;
  variant: "home" | "embedded";
}) {
  const showLanguageNote = locale !== "ja";
  const cards = (
    <div className={variant === "home" ? "mt-6 grid gap-4 lg:grid-cols-2" : "mt-6 grid gap-4"}>
      {partnerIds.map((id) => (
        <PartnerCard key={id} id={id} copy={copy} tone={variant} />
      ))}
    </div>
  );

  if (variant === "home") {
    return (
      <section
        id="partners"
        aria-labelledby="partner-services-title"
        className="scroll-mt-24 border-t border-[rgba(10,61,44,0.08)] bg-white py-10 sm:py-14 lg:py-16"
      >
        <div className="ps-container">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#7A5A10]">{copy.eyebrow}</p>
            <h2
              id="partner-services-title"
              className="mt-2 text-[clamp(1.7rem,4.4vw,2.55rem)] font-extrabold leading-[1.15] tracking-tight text-[#0A3D2C]"
            >
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-[#1C2B24]">{copy.lead}</p>
            {showLanguageNote ? (
              <p className="mt-2 text-sm leading-6 text-[#1C2B24]/70">{copy.japaneseSiteNote}</p>
            ) : null}
          </div>
          {cards}
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="partner-services-title" className="mt-12 border-t border-[rgba(20,33,61,0.08)] pt-10">
      <p className="text-[10px] font-bold tracking-[0.22em] text-[#C4842A]">{copy.eyebrow}</p>
      <h2 id="partner-services-title" className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
        {copy.title}
      </h2>
      <p className="ps-lead mt-3 text-sm sm:text-base">{copy.lead}</p>
      {showLanguageNote ? <p className="mt-2 text-xs leading-6 text-[#111111]/55">{copy.japaneseSiteNote}</p> : null}
      {cards}
    </section>
  );
}

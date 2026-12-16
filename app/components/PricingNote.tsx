"use client";

import Link from "next/link";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function PricingNote({ hideIntro = false }: { hideIntro?: boolean }) {
  const { locale, dict } = useI18n();
  const pricing = dict.common.pricing;

  return (
    <div className="max-w-[40rem]">
      {hideIntro ? null : (
        <>
          <p className="text-sm text-[#5c564c]">{pricing.eyebrow}</p>
          <h2 className="mt-2 text-[clamp(1.65rem,3.4vw,2.4rem)]">{pricing.title}</h2>
          <p className="mt-3">{pricing.lead}</p>
        </>
      )}

      <div className={hideIntro ? "" : "mt-6"}>
        <h3 className="text-lg">{pricing.driversTitle}</h3>
        <ul className="mt-2 list-disc pl-5">
          {pricing.drivers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-lg">{pricing.includedTitle}</h3>
          <p className="mt-2">{pricing.includedLead}</p>
          <ul className="mt-2 list-disc pl-5">
            {pricing.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg">{pricing.separateTitle}</h3>
          <ul className="mt-2 list-disc pl-5">
            {pricing.separate.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3">{pricing.prepNote}</p>
          <p className="mt-2">{pricing.lodgingNote}</p>
        </div>
      </div>

      <p className="mt-8 font-bold">{pricing.offer}</p>
      <p className="mt-4">
        <Link href={localePath(locale, "/contact")} className="underline decoration-[#c8962e] underline-offset-4">
          {pricing.cta}
        </Link>
      </p>
    </div>
  );
}

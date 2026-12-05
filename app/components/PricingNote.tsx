"use client";

import Link from "next/link";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function PricingNote() {
  const { locale, dict } = useI18n();
  const pricing = dict.common.pricing;

  return (
    <div className="rounded-[1.5rem] border border-[rgba(10,61,44,0.1)] bg-white p-6 sm:p-8">
      <p className="text-[11px] font-bold tracking-[0.22em] text-[#D4A017]">{pricing.eyebrow}</p>
      <h2 className="mt-3 text-2xl font-black tracking-tight text-[#0A3D2C] sm:text-3xl">{pricing.title}</h2>
      <p className="ps-lead mt-3 max-w-3xl text-sm sm:text-base">{pricing.lead}</p>

      <div className="mt-6">
        <p className="text-sm font-black text-[#0A3D2C]">{pricing.driversTitle}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {pricing.drivers.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[rgba(10,61,44,0.12)] bg-[#F4F6F5] px-3 py-1.5 text-sm font-semibold text-[#0A3D2C]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-base font-black text-[#0A3D2C]">{pricing.includedTitle}</h3>
          <p className="ps-lead mt-2 text-sm">{pricing.includedLead}</p>
          <ul className="mt-3 space-y-2 text-sm text-[#111111]/85">
            {pricing.included.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A017]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-base font-black text-[#0A3D2C]">{pricing.separateTitle}</h3>
          <ul className="mt-3 space-y-2 text-sm text-[#111111]/85">
            {pricing.separate.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A3D2C]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="ps-lead mt-4 text-sm">{pricing.prepNote}</p>
          <p className="ps-lead mt-2 text-sm">{pricing.lodgingNote}</p>
        </div>
      </div>

      <p className="mt-8 text-sm font-bold leading-7 text-[#0A3D2C] sm:text-base">{pricing.offer}</p>
      <Link
        href={`${localePath(locale, "")}#contact`}
        className="mt-4 inline-flex text-sm font-bold text-[#0A3D2C] underline-offset-4 hover:text-[#D4A017] hover:underline"
      >
        {pricing.cta}
      </Link>
    </div>
  );
}

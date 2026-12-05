"use client";

import Image from "next/image";
import ContactForm from "./ContactForm";
import LineIcon from "./LineIcon";
import { GFORM_URL, LINE_URL } from "../lib/contact";
import { homeMedia } from "../lib/home-media";
import { useI18n } from "../lib/i18n/I18nProvider";

export default function ConsultationSection() {
  const { dict } = useI18n();
  const consult = dict.common.consult;
  const finalCta = dict.home.landing.finalCta;

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="relative isolate min-h-[240px] overflow-hidden sm:min-h-[340px]">
        <Image
          src={homeMedia.final.src}
          alt={finalCta.imageAlt}
          fill
          sizes="100vw"
          className={`object-cover ${homeMedia.final.className}`}
        />
        <div className="absolute inset-0 bg-[#061910]/74" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[240px] max-w-3xl flex-col items-center justify-center px-5 py-10 text-center sm:min-h-[340px] sm:py-16">
          <h2 className="text-[clamp(1.8rem,5vw,3rem)] font-extrabold leading-[1.15] tracking-tight text-white">
            {finalCta.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/90">{finalCta.lead}</p>
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[#0B7A3A] px-6 text-base font-bold text-white transition motion-safe:hover:-translate-y-0.5 hover:bg-[#096832] sm:w-auto sm:min-w-[240px]"
          >
            <LineIcon className="h-5 w-5" />
            {consult.lineButton}
          </a>
          <p className="mt-3 text-sm font-semibold text-white/85">
            {dict.common.cta.lineId}
          </p>
        </div>
      </div>

      <div className="bg-[#F4F6F5] py-8 sm:py-14">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-6">
          <ContactForm />
          <div className="mt-6 rounded-2xl border border-[rgba(10,61,44,0.1)] bg-white px-5 py-5 sm:px-6">
            <h3 className="text-base font-extrabold text-[#0A3D2C]">{consult.applyTitle}</h3>
            <p className="mt-2 text-base leading-7 text-[#1C2B24]">{consult.applyLead}</p>
            <a
              href={GFORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center text-base font-bold text-[#0A3D2C] underline-offset-4 hover:text-[#7A5A10] hover:underline"
            >
              {consult.applyButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

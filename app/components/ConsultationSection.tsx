"use client";

import Image from "next/image";
import ContactForm from "./ContactForm";
import LineIcon from "./LineIcon";
import { GFORM_URL, LINE_URL } from "../lib/contact";
import { homeMedia } from "../lib/home-media";
import { GUIDE_PDF_PATH, LINE_QR_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";

export default function ConsultationSection() {
  const { locale, dict } = useI18n();
  const consult = dict.common.consult;
  const finalCta = dict.home.landing.finalCta;
  const isJapanese = locale === "ja";

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="relative isolate min-h-[220px] overflow-hidden">
        <Image
          src={homeMedia.final.src}
          alt={finalCta.imageAlt}
          fill
          sizes="100vw"
          className={`object-cover ${homeMedia.final.className}`}
        />
        <div className="absolute inset-0 bg-[#12241c]/68" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[220px] max-w-3xl flex-col justify-end px-5 py-8 sm:px-6 sm:py-12">
          <h2 className="max-w-[16em] text-[clamp(1.6rem,4vw,2.5rem)] text-[#fbf8f2]">{finalCta.title}</h2>
          <p className="mt-3 max-w-[36rem] text-[#fbf8f2]">{finalCta.lead}</p>
        </div>
      </div>

      <div className="bg-[#fbf8f2] py-8 sm:py-12">
        <div className="mx-auto grid w-full max-w-5xl gap-8 px-5 sm:px-6 lg:grid-cols-[16rem_1fr]">
          <aside className="border border-[#d9d1c3] bg-[#f4f0e6] p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LINE_QR_PATH}
              alt={isJapanese ? "公式LINEのQRコード" : "Official LINE QR code"}
              width={160}
              height={160}
              className="h-40 w-40 bg-white p-1"
            />
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="ps-action ps-action-line mt-4 w-full">
              <LineIcon className="h-5 w-5" />
              {consult.lineButton}
            </a>
            <p className="mt-2 text-sm">{dict.common.cta.lineId}</p>
            <a href={GUIDE_PDF_PATH} className="mt-3 inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4">
              {dict.common.cta.materials}
            </a>
          </aside>
          <div>
            <ContactForm />
            <div className="mt-6 border border-[#d9d1c3] bg-[#f4f0e6] px-5 py-5">
              <h3 className="text-lg">{consult.applyTitle}</h3>
              <p className="mt-2">{consult.applyLead}</p>
              <a
                href={GFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4"
              >
                {consult.applyButton}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

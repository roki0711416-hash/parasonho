"use client";

import ContactForm from "./ContactForm";
import LineIcon from "./LineIcon";
import { GFORM_URL, LINE_ID, LINE_URL } from "../lib/contact";
import { useI18n } from "../lib/i18n/I18nProvider";

export default function ConsultationSection() {
  const { dict } = useI18n();
  const consult = dict.common.consult;

  return (
    <section id="contact" className="ps-section-tight scroll-mt-24 bg-[#F4F6F5]">
      <div className="ps-container">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#D4A017]">{consult.eyebrow}</p>
            <h2 className="ps-heading mt-3">{consult.title}</h2>
            <p className="ps-lead mt-4 text-sm sm:text-base">{consult.lead}</p>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#16A34A] sm:w-auto"
            >
              <LineIcon className="h-5 w-5" />
              {consult.lineButton}
            </a>
            <p className="mt-3 text-sm font-semibold text-[#0A3D2C]/70">LINE ID：{LINE_ID}</p>
          </div>
          <ContactForm />
        </div>

        <div className="mt-10 rounded-2xl border border-[rgba(10,61,44,0.1)] bg-white px-5 py-6 sm:px-7">
          <h3 className="text-base font-black text-[#0A3D2C]">{consult.applyTitle}</h3>
          <p className="ps-lead mt-2 text-sm">{consult.applyLead}</p>
          <a
            href={GFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex text-sm font-bold text-[#0A3D2C] underline-offset-4 hover:text-[#D4A017] hover:underline"
          >
            {consult.applyButton} →
          </a>
        </div>
      </div>
    </section>
  );
}

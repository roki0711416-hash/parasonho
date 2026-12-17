"use client";

import Link from "next/link";
import ContactForm from "./ContactForm";
import PageShell from "./PageShell";
import { GFORM_URL, LINE_URL } from "../lib/contact";
import { hearingCopy } from "../lib/hearing";
import { localePath } from "../lib/i18n/locale-path";
import { LINE_QR_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";

export default function ContactPageContent() {
  const { locale, dict } = useI18n();
  const consult = dict.common.consult;
  const hearing = hearingCopy(locale);

  return (
    <PageShell title={consult.title} lead={consult.lead} wide>
      <div className="grid gap-10 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LINE_QR_PATH}
            alt={dict.common.lineQrAlt}
            width={160}
            height={160}
            className="h-40 w-40 border border-[#d5e6dc] bg-white p-1"
          />
          <p className="mt-3">
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-[#009C3B] underline-offset-4">
              {consult.lineButton}
            </a>
          </p>
          <p className="mt-1 text-sm text-[#5c6560]">{dict.common.cta.lineId}</p>
          <p className="mt-4 text-sm">
            {hearing.contactHint}{" "}
            <Link href={localePath(locale, "/hearing")} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
              {hearing.navLabel}
            </Link>
          </p>
        </div>
        <div>
          <ContactForm />
          <div className="mt-8 border-t border-[#d5e6dc] pt-6">
            <h2 className="text-xl">{consult.applyTitle}</h2>
            <p className="mt-2 max-w-[36rem]">{consult.applyLead}</p>
            <p className="mt-3">
              <a href={GFORM_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-[#009C3B] underline-offset-4">
                {consult.applyButton}
              </a>
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

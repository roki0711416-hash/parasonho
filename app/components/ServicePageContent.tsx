"use client";

import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ConsultCtaButtons from "./ConsultCtaButtons";
import PricingNote from "./PricingNote";
import PagePhotoSection from "./PagePhotoSection";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function ServicePageContent() {
  const { locale, dict } = useI18n();
  const s = dict.service;
  const c = dict.common;

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />

      <main>
        <PagePhotoSection variant="hero" priority>
          <div className="max-w-3xl">
            <p className="ps-eyebrow">{s.heroEyebrow}</p>
            <h1 className="ps-heading mt-3">
              {s.heroTitle1}
              <br />
              {s.heroTitle2}
            </h1>
            <p className="ps-lead mt-4">{s.heroLead}</p>
            <ConsultCtaButtons className="mt-6" />
          </div>
        </PagePhotoSection>

        <section className="ps-section ps-container">
          <p className="ps-eyebrow">{s.mainEyebrow}</p>
          <h2 className="ps-heading mt-4">{s.mainTitle}</h2>
          <p className="ps-lead mt-4 max-w-2xl text-sm sm:text-base">{s.mainLead}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {s.services.map((service) => (
              <article key={service.title} className="ps-card border-l-4 border-[#F5B041] p-6">
                <h3 className="text-lg font-bold text-[#14213D]">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#111111]/65">{service.description}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-base">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="ps-section ps-bg-subtle">
          <div className="ps-container">
            <p className="ps-eyebrow">{s.flowEyebrow}</p>
            <h2 className="ps-heading mt-4">{s.flowTitle}</h2>
            <p className="ps-lead mt-4 max-w-2xl text-sm sm:text-base">{s.flowLead}</p>
            <ol className="mt-8 max-w-2xl border-t border-[#d9d1c3]">
              {s.steps.map((step) => (
                <li key={step.number} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#d9d1c3] py-4">
                  <span className="text-xl text-[#1b3d2f]">{step.number}</span>
                  <div>
                    <h3 className="text-lg">{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ps-section ps-container">
          <div className="ps-card p-8 sm:p-10">
            <p className="ps-eyebrow">{s.parentsEyebrow}</p>
            <h2 className="ps-heading mt-4 text-2xl">{s.parentsTitle}</h2>
            <p className="ps-lead mt-4 text-sm sm:text-base">{s.parentsLead}</p>
            <ul className="mt-4 list-disc space-y-1 pl-5">
              {s.parentSupports.map((support) => (
                <li key={support}>{support}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pricing" className="ps-section ps-bg-subtle scroll-mt-24">
          <div className="ps-container">
            <PricingNote />
          </div>
        </section>

        <PagePhotoSection variant="cta" className="py-24">
          <div className="mx-auto w-full max-w-2xl px-4 text-center sm:px-6">
            <h2 className="ps-heading text-2xl sm:text-3xl">{s.ctaTitle}</h2>
            <p className="ps-lead mx-auto mt-4 max-w-xl text-sm sm:text-base">{s.ctaLead}</p>
            <ConsultCtaButtons variant="onDark" align="center" showLineId className="mx-auto mt-10 max-w-sm sm:max-w-none" />
            <p className="mt-6">
              <Link href={localePath(locale, "")} className="text-sm text-white/60 underline underline-offset-4 hover:text-[#F5B041]">
                {c.backToTop}
              </Link>
            </p>
          </div>
        </PagePhotoSection>
      </main>

      <SiteFooter />
    </div>
  );
}

"use client";

import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ConsultCtaButtons from "./ConsultCtaButtons";
import PagePhotoSection from "./PagePhotoSection";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function TeamPageContent() {
  const { locale, dict } = useI18n();
  const t = dict.team;
  const c = dict.common;

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />

      <main>
        <PagePhotoSection variant="hero" className="py-20 md:py-32">
          <div className="max-w-3xl">
            <p className="ps-eyebrow">{t.heroEyebrow}</p>
            <h1 className="ps-heading mt-3">{t.heroTitle}</h1>
            <p className="mt-3 text-lg">{t.heroSubtitle}</p>
            <p className="ps-lead mt-3">{t.heroLead}</p>
            <ConsultCtaButtons lineLabel={t.heroCta} className="mt-6" />
          </div>
        </PagePhotoSection>

        <section className="ps-section ps-container">
          <p className="ps-eyebrow">{t.supportEyebrow}</p>
          <h2 className="ps-heading mt-4">{t.supportTitle}</h2>
          <p className="ps-lead mt-4 max-w-2xl text-sm sm:text-base">{t.supportLead}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="ps-card border-t-4 border-[#F5B041] p-6">
              <h3 className="text-lg font-extrabold text-[#14213D]">{t.tournamentTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-[#111111]/70">
                {t.tournamentPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
            <article className="ps-card border-t-4 border-[#F5B041] p-6">
              <h3 className="text-lg font-extrabold text-[#14213D]">{t.travelTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-[#111111]/70">
                {t.travelPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="ps-section ps-bg-subtle">
          <div className="ps-container">
            <p className="ps-eyebrow">{t.targetEyebrow}</p>
            <h2 className="ps-heading mt-4">{t.targetTitle}</h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {t.targets.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-[rgba(20,33,61,0.08)] bg-white px-5 py-4 text-sm font-semibold text-[#14213D]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5B041]/15 text-xs font-extrabold text-[#C4842A]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ps-container py-10">
          <h2 className="text-2xl">{t.ctaTitle}</h2>
          <p className="mt-3 max-w-[36rem]">{t.ctaLead}</p>
          <p className="mt-4">
            <Link href={localePath(locale, "/contact")} className="underline decoration-[#c8962e] underline-offset-4">
              {c.nav.contact}
            </Link>
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

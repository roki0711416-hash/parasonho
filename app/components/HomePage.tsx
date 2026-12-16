"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import HomeHero from "./home/HomeHero";
import PartnerServices from "./PartnerServices";
import ConsultationSection from "./ConsultationSection";
import PricingNote from "./PricingNote";
import { LINE_URL } from "../lib/contact";
import { homeMedia } from "../lib/home-media";
import { GUIDE_PDF_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

function mediaById<T extends Record<string, { src: string; className: string }>>(map: T, id: string) {
  return (map as Record<string, { src: string; className: string } | undefined>)[id];
}

function SectionIntro({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="max-w-[40rem]">
      <p className="text-sm text-[#5c564c]">{eyebrow}</p>
      <h2 className="mt-2 text-[clamp(1.65rem,3.4vw,2.4rem)]">{title}</h2>
      {lead ? <p className="mt-3">{lead}</p> : null}
    </div>
  );
}

export default function HomePage() {
  const { locale, dict } = useI18n();
  const lp = (path = "") => localePath(locale, path);
  const landing = dict.home.landing;
  const contactHref = `${lp()}#contact`;
  const isJapanese = locale === "ja";

  const jumps = [
    { href: "#about", label: isJapanese ? "サービス" : dict.common.nav.service },
    { href: "#support-flow", label: isJapanese ? "流れ" : dict.common.nav.plans },
    { href: "#staff-home", label: isJapanese ? "スタッフ" : dict.common.nav.staff },
    { href: "#pricing", label: isJapanese ? "費用" : "Fees" },
    { href: "#faq", label: isJapanese ? "質問" : dict.common.nav.faq },
    { href: GUIDE_PDF_PATH, label: dict.common.cta.materialsShort },
  ];

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />

      <main id="top">
        <HomeHero
          hero={landing.hero}
          lineUrl={LINE_URL}
          lineLabel={dict.common.cta.lineFree}
          formHref={contactHref}
          guideHref={GUIDE_PDF_PATH}
          guideLabel={dict.common.cta.materials}
        />

        <nav aria-label={isJapanese ? "このページの案内" : dict.common.contents} className="border-y border-[#d9d1c3] bg-[#fbf8f2]">
          <ul className="ps-container flex gap-x-5 gap-y-1 overflow-x-auto py-3 text-base">
            {jumps.map((item) => (
              <li key={item.href} className="shrink-0">
                {item.href.startsWith("#") ? (
                  <a href={item.href} className="inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4">
                    {item.label}
                  </a>
                ) : (
                  <a href={item.href} className="inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <section id="about" className="scroll-mt-24 border-b border-[#d9d1c3] py-10 sm:py-14">
          <div className="ps-container grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#1b3d2f]">
              <Image
                src={homeMedia.about.src}
                alt={landing.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover ${homeMedia.about.className}`}
              />
            </div>
            <div>
              <SectionIntro eyebrow={landing.about.eyebrow} title={landing.about.title} lead={landing.about.lead} />
              <div className="mt-6 max-w-[40rem] space-y-5 border-t border-[#d9d1c3] pt-5">
                {landing.about.points.map((point) => (
                  <div key={point.title}>
                    <h3 className="text-xl">{point.title}</h3>
                    <p className="mt-1">{point.body}</p>
                  </div>
                ))}
              </div>
              <Link href={lp("/service")} className="mt-5 inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4">
                {dict.common.nav.service}
              </Link>
            </div>
          </div>
        </section>

        <section id="worries" className="scroll-mt-24 border-b border-[#d9d1c3] bg-[#fbf8f2] py-10 sm:py-14">
          <div className="ps-container">
            <SectionIntro eyebrow={landing.worries.eyebrow} title={landing.worries.title} lead={landing.worries.lead} />
            <dl className="mt-6 max-w-[40rem] border-t border-[#d9d1c3]">
              {landing.worries.items.map((item) => (
                <div key={item.q} className="border-b border-[#d9d1c3] py-4">
                  <dt className="text-lg">{item.q}</dt>
                  <dd className="mt-1">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="strengths" className="scroll-mt-24 border-b border-[#d9d1c3] py-10 sm:py-14">
          <div className="ps-container">
            <SectionIntro eyebrow={landing.strengths.eyebrow} title={landing.strengths.title} lead={landing.strengths.lead} />
            <ul className="mt-6 divide-y divide-[#d9d1c3] border-y border-[#d9d1c3]">
              {landing.strengths.items.map((item) => {
                const photo = mediaById(homeMedia.strengths, item.id);
                return (
                  <li key={item.id} className="grid grid-cols-[5.5rem_1fr] gap-4 py-4 sm:grid-cols-[8rem_1fr]">
                    <div className="relative aspect-square overflow-hidden bg-[#1b3d2f]">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={item.imageAlt}
                          fill
                          sizes="128px"
                          className={`object-cover ${photo.className}`}
                        />
                      ) : null}
                    </div>
                    <div className="max-w-[40rem]">
                      <h3 className="text-xl">{item.title}</h3>
                      <p className="mt-1">{item.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="clubs-home" className="scroll-mt-24 border-b border-[#d9d1c3] bg-[#fbf8f2] py-10 sm:py-14">
          <div className="ps-container">
            <SectionIntro eyebrow={landing.clubs.eyebrow} title={landing.clubs.title} lead={landing.clubs.lead} />
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              {landing.clubs.items.map((club) => {
                const photo = mediaById(homeMedia.clubs, club.slug);
                return (
                  <article key={club.slug} className="border border-[#d9d1c3] bg-[#f4f0e6]">
                    <div className="relative aspect-[16/9]">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={club.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className={`object-cover ${photo.className}`}
                        />
                      ) : null}
                    </div>
                    <div className="p-5">
                      <p className="text-sm text-[#5c564c]">
                        {club.region} / {landing.clubs.agesLabel} {club.ages}
                      </p>
                      <h3 className="mt-1 text-2xl">{club.name}</h3>
                      <dl className="mt-3 space-y-2">
                        <div>
                          <dt className="font-bold">{landing.clubs.facilitiesLabel}</dt>
                          <dd>{club.facilities}</dd>
                        </div>
                        <div>
                          <dt className="font-bold">{landing.clubs.matchesLabel}</dt>
                          <dd>{club.matches}</dd>
                        </div>
                        <div>
                          <dt className="font-bold">{landing.clubs.rainLabel}</dt>
                          <dd>{club.rain}</dd>
                        </div>
                      </dl>
                      <Link href={lp(`/clubs/${club.slug}`)} className="ps-action ps-action-ink mt-5">
                        {landing.clubs.detail}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <Link href={lp("/clubs")} className="mt-5 inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4">
              {landing.clubs.all}
            </Link>
          </div>
        </section>

        <section id="programs" className="scroll-mt-24 border-b border-[#d9d1c3] py-10 sm:py-14">
          <div id="plans" className="ps-container scroll-mt-24">
            <SectionIntro eyebrow={landing.programs.eyebrow} title={landing.programs.title} lead={landing.programs.lead} />
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {landing.programs.items.map((program) => {
                const photo = mediaById(homeMedia.programs, program.id);
                return (
                  <article key={program.id} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-[#d9d1c3] pt-4 sm:grid-cols-[10rem_1fr]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#1b3d2f]">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={program.imageAlt}
                          fill
                          sizes="160px"
                          className={`object-cover ${photo.className}`}
                        />
                      ) : null}
                    </div>
                    <div>
                      <p className="text-sm text-[#5c564c]">{program.period}</p>
                      <h3 className="text-xl">{program.title}</h3>
                      <p className="mt-1">{program.description}</p>
                      <p className="mt-2 text-[#3d3832]">{program.points.join("、")}</p>
                      <Link href={contactHref} className="mt-2 inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4">
                        {landing.programs.cta}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 border-b border-[#d9d1c3] bg-[#fbf8f2] py-10 sm:py-14">
          <div className="ps-container">
            <PricingNote />
          </div>
        </section>

        <section id="support-flow" className="scroll-mt-24 border-b border-[#d9d1c3] py-10 sm:py-14">
          <div className="ps-container">
            <SectionIntro eyebrow={landing.flow.eyebrow} title={landing.flow.title} lead={landing.flow.lead} />
            <ol className="mt-6 max-w-[40rem] border-t border-[#d9d1c3]">
              {landing.flow.steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-3 border-b border-[#d9d1c3] py-4">
                  <span className="text-xl text-[#1b3d2f]">{index + 1}</span>
                  <div>
                    <h3 className="text-xl">{step.title}</h3>
                    <p className="mt-1">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="staff-home" className="scroll-mt-24 border-b border-[#d9d1c3] bg-[#fbf8f2] py-10 sm:py-14">
          <div className="ps-container">
            <SectionIntro eyebrow={landing.staff.eyebrow} title={landing.staff.title} lead={landing.staff.lead} />
            <ul className="mt-6 divide-y divide-[#d9d1c3] border-y border-[#d9d1c3]">
              {landing.staff.members.map((member) => {
                const photo = mediaById(homeMedia.staff, member.id);
                return (
                  <li key={member.id} className="grid grid-cols-[5.5rem_1fr] gap-4 py-4 sm:grid-cols-[7rem_1fr]">
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#e7e1d4]">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={member.imageAlt}
                          fill
                          sizes="112px"
                          className={`object-cover ${photo.className}`}
                        />
                      ) : null}
                    </div>
                    <div className="max-w-[40rem] py-1">
                      <p className="text-sm text-[#5c564c]">{member.role}</p>
                      <h3 className="text-xl">{member.name}</h3>
                      <p className="mt-1">{member.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link href={lp("/about/staff")} className="mt-4 inline-flex min-h-11 items-center underline decoration-[#c8962e] underline-offset-4">
              {landing.staff.moreTitle}
            </Link>
            <p className="max-w-[40rem]">{landing.staff.moreBody}</p>
          </div>
        </section>

        <PartnerServices copy={dict.about.partners} locale={locale} variant="home" />

        <section id="faq" className="scroll-mt-24 border-b border-[#d9d1c3] py-10 sm:py-14">
          <div className="ps-container">
            <SectionIntro eyebrow={dict.home.faq.eyebrow} title={dict.home.faq.title} />
            <div className="mt-6 max-w-[40rem] border-t border-[#d9d1c3]">
              {dict.home.faq.items.map((item) => (
                <details key={item.q} className="group border-b border-[#d9d1c3]">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3">
                    <h3 className="text-lg font-medium">{item.q}</h3>
                    <span className="text-2xl leading-none text-[#1b3d2f] group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pb-4">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ConsultationSection />
      </main>

      <SiteFooter />
    </div>
  );
}

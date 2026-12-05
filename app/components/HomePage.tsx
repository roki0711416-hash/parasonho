"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import Reveal from "./Reveal";
import HomeHero from "./home/HomeHero";
import PartnerServices from "./PartnerServices";
import ConsultationSection from "./ConsultationSection";
import PricingNote from "./PricingNote";
import { LINE_URL } from "../lib/contact";
import { homeMedia } from "../lib/home-media";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

function mediaById<T extends Record<string, { src: string; className: string }>>(map: T, id: string) {
  return (map as Record<string, { src: string; className: string } | undefined>)[id];
}

function SectionIntro({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold tracking-[0.22em] text-[#7A5A10]">{eyebrow}</p>
      <h2 className="mt-2 text-[clamp(1.7rem,4.4vw,2.55rem)] font-extrabold leading-[1.15] tracking-tight text-[#0A3D2C]">
        {title}
      </h2>
      {lead ? <p className="mt-3 text-base leading-7 text-[#1C2B24]">{lead}</p> : null}
    </div>
  );
}

export default function HomePage() {
  const { locale, dict } = useI18n();
  const lp = (path = "") => localePath(locale, path);
  const landing = dict.home.landing;
  const contactHref = `${lp()}#contact`;

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />

      <main id="top">
        <HomeHero
          hero={landing.hero}
          lineUrl={LINE_URL}
          lineLabel={dict.common.cta.lineFree}
          formHref={contactHref}
        />

        <section id="worries" className="scroll-mt-24 bg-white py-10 sm:py-14 lg:py-16">
          <div className="ps-container">
            <Reveal>
              <SectionIntro eyebrow={landing.worries.eyebrow} title={landing.worries.title} lead={landing.worries.lead} />
            </Reveal>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {landing.worries.items.map((item, index) => (
                <Reveal key={item.q} delay={index * 40}>
                  <article className="h-full rounded-2xl border border-[rgba(10,61,44,0.1)] bg-[#F4F6F5] p-4">
                    <h3 className="text-base font-extrabold leading-snug text-[#0A3D2C]">{item.q}</h3>
                    <p className="mt-2 text-base leading-6 text-[#1C2B24]">{item.a}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <Link
                href={contactHref}
                className="mt-6 inline-flex min-h-11 items-center text-base font-bold text-[#0A3D2C] underline-offset-4 hover:text-[#7A5A10] hover:underline"
              >
                {dict.common.cta.formInquiry}
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 bg-[#F4F6F5] py-10 sm:py-14 lg:py-16">
          <div className="ps-container grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-[0_18px_40px_-28px_rgba(10,61,44,0.7)] lg:aspect-[5/4]">
                <Image
                  src={homeMedia.about.src}
                  alt={landing.about.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover ${homeMedia.about.className}`}
                />
              </div>
            </Reveal>
            <Reveal delay={60}>
              <SectionIntro eyebrow={landing.about.eyebrow} title={landing.about.title} lead={landing.about.lead} />
              <div className="mt-6 space-y-5">
                {landing.about.points.map((point) => (
                  <div key={point.title} className="border-l-2 border-[#D4A017] pl-4">
                    <h3 className="text-base font-extrabold text-[#0A3D2C]">{point.title}</h3>
                    <p className="mt-1 text-base leading-7 text-[#1C2B24]">{point.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="strengths" className="scroll-mt-24 bg-white py-10 sm:py-14 lg:py-16">
          <div className="ps-container">
            <Reveal>
              <SectionIntro
                eyebrow={landing.strengths.eyebrow}
                title={landing.strengths.title}
                lead={landing.strengths.lead}
              />
            </Reveal>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {landing.strengths.items.map((item, index) => {
                const photo = mediaById(homeMedia.strengths, item.id);
                return (
                  <Reveal key={item.id} delay={index * 40}>
                    <article className="relative flex min-h-[188px] flex-col justify-end overflow-hidden rounded-2xl sm:min-h-[220px] lg:min-h-[280px]">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          className={`object-cover ${photo.className}`}
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061910]/92 via-[#061910]/55 to-[#061910]/15" />
                      <div className="relative p-4 sm:p-5">
                        <h3 className="text-base font-extrabold leading-snug text-white sm:text-lg">{item.title}</h3>
                        <p className="mt-1.5 text-base leading-6 text-white/92">{item.body}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="clubs-home" className="scroll-mt-24 bg-[#F4F6F5] py-10 sm:py-14 lg:py-16">
          <div className="ps-container">
            <Reveal>
              <SectionIntro eyebrow={landing.clubs.eyebrow} title={landing.clubs.title} lead={landing.clubs.lead} />
            </Reveal>
            <p className="mt-3 text-sm font-semibold text-[#1C2B24]/70 lg:hidden">{landing.clubs.scrollHint}</p>
            <div className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 lg:grid lg:grid-cols-2 lg:overflow-visible">
              {landing.clubs.items.map((club, index) => {
                const photo = mediaById(homeMedia.clubs, club.slug);
                return (
                  <Reveal key={club.slug} delay={index * 50} className="w-[88%] shrink-0 snap-start lg:w-auto">
                    <article className="overflow-hidden rounded-3xl border border-[rgba(10,61,44,0.08)] bg-white shadow-[0_16px_40px_-30px_rgba(10,61,44,0.65)]">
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
                        <p className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#0A3D2C]">
                          {landing.clubs.agesLabel} {club.ages}
                        </p>
                      </div>
                      <div className="p-5 sm:p-6">
                        <p className="text-xs font-bold tracking-[0.16em] text-[#7A5A10]">{club.region}</p>
                        <h3 className="mt-1 text-xl font-extrabold text-[#0A3D2C] sm:text-2xl">{club.name}</h3>
                        <dl className="mt-3 space-y-2 text-base leading-6 text-[#1C2B24]">
                          <div>
                            <dt className="font-bold text-[#0A3D2C]">{landing.clubs.facilitiesLabel}</dt>
                            <dd>{club.facilities}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#0A3D2C]">{landing.clubs.matchesLabel}</dt>
                            <dd>{club.matches}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#0A3D2C]">{landing.clubs.rainLabel}</dt>
                            <dd>{club.rain}</dd>
                          </div>
                        </dl>
                        <Link
                          href={lp(`/clubs/${club.slug}`)}
                          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#0A3D2C] px-5 text-base font-bold text-white transition hover:bg-[#0f5a40]"
                        >
                          {landing.clubs.detail}
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
            <Reveal>
              <Link
                href={lp("/clubs")}
                className="mt-6 inline-flex min-h-11 items-center text-base font-bold text-[#0A3D2C] underline-offset-4 hover:text-[#7A5A10] hover:underline"
              >
                {landing.clubs.all}
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="programs" className="scroll-mt-24 bg-white py-10 sm:py-14 lg:py-16">
          <div id="plans" className="ps-container scroll-mt-24">
            <Reveal>
              <SectionIntro
                eyebrow={landing.programs.eyebrow}
                title={landing.programs.title}
                lead={landing.programs.lead}
              />
            </Reveal>
            <p className="mt-4 text-sm font-semibold text-[#1C2B24]/70 md:hidden">{landing.programs.scrollHint}</p>
            <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible xl:grid-cols-4">
              {landing.programs.items.map((program) => {
                const photo = mediaById(homeMedia.programs, program.id);
                return (
                  <article
                    key={program.id}
                    className="flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-[rgba(10,61,44,0.08)] bg-white shadow-[0_16px_40px_-30px_rgba(10,61,44,0.65)] md:w-auto"
                  >
                    <div className="relative aspect-[16/9]">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={program.imageAlt}
                          fill
                          sizes="(max-width: 768px) 84vw, (max-width: 1280px) 50vw, 25vw"
                          className={`object-cover ${photo.className}`}
                        />
                      ) : null}
                      <p className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#0A3D2C]">
                        {program.period}
                      </p>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-extrabold text-[#0A3D2C]">{program.title}</h3>
                      <p className="mt-2 text-base leading-7 text-[#1C2B24]">{program.description}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {program.points.map((point) => (
                          <li
                            key={point}
                            className="rounded-full bg-[#F4F6F5] px-3 py-1 text-sm font-semibold text-[#0A3D2C]"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={contactHref}
                        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-[#0A3D2C] px-4 text-base font-bold text-[#0A3D2C] transition hover:bg-[#0A3D2C] hover:text-white"
                      >
                        {landing.programs.cta}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 bg-[#F4F6F5] py-10 sm:py-14 lg:py-16">
          <div className="ps-container">
            <PricingNote />
          </div>
        </section>

        <section id="support-flow" className="scroll-mt-24 bg-white py-10 sm:py-14 lg:py-16">
          <div className="ps-container">
            <Reveal>
              <SectionIntro eyebrow={landing.flow.eyebrow} title={landing.flow.title} lead={landing.flow.lead} />
            </Reveal>
            <ol className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {landing.flow.steps.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={index * 30}>
                    <article className="flex h-full flex-col gap-2 rounded-2xl border border-[rgba(10,61,44,0.1)] bg-white p-4">
                      <span className="font-saira text-2xl font-extrabold leading-none text-[#7A5A10]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-base font-extrabold text-[#0A3D2C]">{step.title}</h3>
                        <p className="mt-1 text-base leading-6 text-[#1C2B24]">{step.body}</p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="staff-home" className="scroll-mt-24 bg-[#F4F6F5] py-10 sm:py-14 lg:py-16">
          <div className="ps-container">
            <Reveal>
              <SectionIntro eyebrow={landing.staff.eyebrow} title={landing.staff.title} lead={landing.staff.lead} />
            </Reveal>
            <div className="mt-6 grid gap-3 lg:grid-cols-3">
              {landing.staff.members.map((member) => {
                const photo = mediaById(homeMedia.staff, member.id);
                return (
                  <article
                    key={member.id}
                    className="flex gap-4 rounded-2xl border border-[rgba(10,61,44,0.08)] bg-white p-3 sm:p-4"
                  >
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-[#E7EEEA]">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={member.imageAlt}
                          fill
                          sizes="96px"
                          className={`object-cover ${photo.className}`}
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 py-1">
                      <p className="text-sm font-bold text-[#7A5A10]">{member.role}</p>
                      <h3 className="mt-1 text-base font-extrabold leading-snug text-[#0A3D2C]">{member.name}</h3>
                      <p className="mt-1 text-base leading-6 text-[#1C2B24]">{member.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <Link
              href={lp("/about/staff")}
              className="mt-4 inline-flex min-h-11 items-center text-base font-bold text-[#0A3D2C] underline-offset-4 hover:text-[#7A5A10] hover:underline"
            >
              {landing.staff.moreTitle}
            </Link>
            <p className="mt-1 text-base leading-6 text-[#1C2B24]">{landing.staff.moreBody}</p>
          </div>
        </section>

        <PartnerServices copy={dict.about.partners} locale={locale} variant="home" />

        <section id="faq" className="scroll-mt-24 bg-white py-10 sm:py-14 lg:py-16">
          <div className="ps-container max-w-3xl">
            <Reveal>
              <SectionIntro eyebrow={dict.home.faq.eyebrow} title={dict.home.faq.title} />
            </Reveal>
            <div className="mt-6 space-y-3">
              {dict.home.faq.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-[rgba(10,61,44,0.1)] bg-[#F4F6F5] open:border-[#D4A017]/50 open:bg-white"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-base font-bold text-[#0A3D2C] sm:px-5">
                    <h3 className="text-base font-bold leading-7">{item.q}</h3>
                    <span className="text-2xl font-light leading-none text-[#7A5A10] transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="px-4 pb-4 text-base leading-7 text-[#1C2B24] sm:px-5">{item.a}</p>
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

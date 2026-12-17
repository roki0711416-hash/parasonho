"use client";

import Link from "next/link";
import { Camera } from "lucide-react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import PagePhotoSection from "./PagePhotoSection";
import Reveal from "./Reveal";
import ClubFacilityGallery from "./ClubFacilityGallery";
import ClubSectionBody from "./ClubSectionBody";
import ClubYoutubeEmbed from "./ClubYoutubeEmbed";
import type { Club, ClubSectionKey } from "../lib/clubs";
import { presentClub } from "../lib/clubs-locale";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

const SECTION_ORDER: ClubSectionKey[] = [
  "overview",
  "facilities",
  "training",
  "matches",
  "life",
  "location",
];

interface ClubDetailPageContentProps {
  club: Club;
}

export default function ClubDetailPageContent({ club: source }: ClubDetailPageContentProps) {
  const { locale, dict } = useI18n();
  const club = presentClub(source, locale);
  const t = dict.clubs;
  const lp = (path = "") => localePath(locale, path);
  const hasFacilityGallery = Boolean(club.facilityGallery?.length);
  const hasLifeVideo = Boolean(club.lifeVideo);

  const gridSections = SECTION_ORDER.filter(
    (key) =>
      !(key === "facilities" && hasFacilityGallery) &&
      !(hasLifeVideo && (key === "life" || key === "location")),
  );

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />

      <main>
        <PagePhotoSection variant="hero" src={club.coverImage} alt={club.name} priority className="py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="ps-eyebrow">{t.detailEyebrow}</p>
            <h1 className="ps-heading mt-3">{club.name}</h1>
            <p className="mt-4">
              {t.labels.location}
              {locale === "ja" ? "：" : ": "}
              {club.location}
            </p>
            <p>
              {t.labels.ages}
              {locale === "ja" ? "：" : ": "}
              {club.ages}
            </p>
            {club.instagram && (
              <p className="mt-3">
                <a
                  href={`https://www.instagram.com/${club.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
                >
                  <Camera className="h-4 w-4" />
                  @{club.instagram}
                </a>
              </p>
            )}
          </div>
        </PagePhotoSection>

        <section className="ps-section ps-container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={lp("/clubs")}
              className="text-sm font-semibold text-[#0B4F9C]/60 transition hover:text-[#D9A525]"
            >
              {t.backToList}
            </Link>
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-[rgba(20,33,61,0.08)] bg-[#F8F9FB]">
              {club.logoImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={club.logoImage} alt={`${club.name} logo`} className="h-12 w-12 object-contain" />
              ) : (
                <span className="text-[10px] font-extrabold tracking-wide text-[#0B4F9C]/45">LOGO</span>
              )}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {gridSections
              .filter((key) => key === "overview")
              .map((key) => (
                <Reveal key={key}>
                  <article className="ps-card h-full p-6 sm:p-7 lg:col-span-2">
                    <h2 className="text-lg font-extrabold text-[#0B4F9C]">{t.sectionTitles[key]}</h2>
                    <ClubSectionBody content={club.sections[key]} mapLabel={dict.common.map} />
                  </article>
                </Reveal>
              ))}
          </div>

          {hasFacilityGallery && (
            <Reveal>
              <article className="ps-card mt-6 p-6 sm:p-8">
                <h2 className="text-lg font-extrabold text-[#0B4F9C]">{t.sectionTitles.facilities}</h2>
                <ClubSectionBody content={club.sections.facilities} className="max-w-3xl" mapLabel={dict.common.map} />
                <ClubFacilityGallery photos={club.facilityGallery!} />
                {club.facilityVideo && (
                  <ClubYoutubeEmbed video={club.facilityVideo} className="mt-8" />
                )}
              </article>
            </Reveal>
          )}

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {gridSections
              .filter((key) => key !== "overview")
              .map((key, index) => (
                <Reveal key={key} delay={index * 40}>
                  <article className="ps-card h-full p-6 sm:p-7">
                    <h2 className="text-lg font-extrabold text-[#0B4F9C]">{t.sectionTitles[key]}</h2>
                    <ClubSectionBody content={club.sections[key]} mapLabel={dict.common.map} />
                  </article>
                </Reveal>
              ))}
          </div>

          {hasLifeVideo && club.lifeVideo && (
            <>
              <Reveal>
                <article className="ps-card mt-6 p-6 sm:p-8">
                  <h2 className="text-lg font-extrabold text-[#0B4F9C]">{t.sectionTitles.life}</h2>
                  <ClubSectionBody content={club.sections.life} className="max-w-3xl" mapLabel={dict.common.map} />
                  <ClubYoutubeEmbed video={club.lifeVideo} className="mt-8" />
                </article>
              </Reveal>
              <Reveal>
                <article className="ps-card mt-6 p-6 sm:p-7">
                  <h2 className="text-lg font-extrabold text-[#0B4F9C]">{t.sectionTitles.location}</h2>
                  <ClubSectionBody content={club.sections.location} mapLabel={dict.common.map} />
                </article>
              </Reveal>
            </>
          )}
        </section>

        <section className="ps-container py-10 sm:py-14">
          <h2 className="text-2xl">{t.supportTitle}</h2>
          <p className="mt-3 max-w-[36rem]">{t.supportLead}</p>
          <div className="mt-6 max-w-[40rem] border-t border-[#d5e6dc]">
            {t.supports.map((item) => (
              <div key={item.title} className="border-b border-[#d5e6dc] py-4">
                <h3 className="text-lg">{item.title}</h3>
                <p className="mt-1">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <Link href={lp("/contact")} className="underline decoration-[#009C3B] underline-offset-4">
              {t.labels.contact}
            </Link>
            <Link href={lp("/clubs")} className="underline decoration-[#009C3B] underline-offset-4">
              {t.backToList}
            </Link>
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

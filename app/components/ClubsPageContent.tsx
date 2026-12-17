"use client";

import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import Photo from "./Photo";
import { clubs } from "../lib/clubs";
import { presentClub } from "../lib/clubs-locale";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function ClubsPageContent() {
  const { locale, dict } = useI18n();
  const t = dict.clubs;
  const lp = (path = "") => localePath(locale, path);

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />
      <main className="ps-container py-10 sm:py-16">
        <p className="text-sm text-[#5c6560]">
          <Link href={lp()} className="underline decoration-[#009C3B] underline-offset-4">
            {dict.common.home}
          </Link>
        </p>
        <h1 className="mt-6 max-w-[14em] text-[clamp(1.85rem,4vw,2.6rem)]">{t.heroTitle}</h1>
        <p className="mt-4 max-w-[36rem]">{t.heroLead}</p>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          {clubs.map((source) => {
            const club = presentClub(source, locale);
            return (
            <article key={club.slug}>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#009C3B]">
                <Photo src={club.coverImage} alt={club.name} sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full" />
              </div>
              <h2 className="mt-4 text-2xl">{club.name}</h2>
              <p className="mt-2">
                {t.labels.location} {club.location}
                <br />
                {t.labels.ages} {club.ages}
              </p>
              {club.instagram ? (
                <p className="mt-1">
                  <a
                    href={`https://www.instagram.com/${club.instagram}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#009C3B] underline-offset-4"
                  >
                    @{club.instagram}
                  </a>
                </p>
              ) : null}
              <ul className="mt-3 max-w-[36rem] list-disc pl-5">
                {club.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <p className="mt-4">
                <Link href={lp(`/clubs/${club.slug}`)} className="underline decoration-[#009C3B] underline-offset-4">
                  {t.labels.viewDetail}
                </Link>
              </p>
            </article>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

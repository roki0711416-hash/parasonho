"use client";

import Link from "next/link";
import { CLUBS_PUBLISHED } from "../lib/clubs";
import { LINE_URL } from "../lib/contact";
import { partnerIds, partnerLinks } from "../lib/partners";
import { GUIDE_PDF_PATH, LINE_QR_PATH } from "../lib/site";
import LineIcon from "./LineIcon";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

const INSTAGRAM_URL = "https://www.instagram.com/para_sonho/";
const X_URL = "https://x.com/Para_Sonho";
const TIKTOK_URL = "https://www.tiktok.com/@para.sonho";
const YOUTUBE_URL = "https://www.youtube.com/channel/UCE_sb8Gl_vGjHHjiN3wNK-Q";

export default function SiteFooter() {
  const { locale, dict } = useI18n();
  const t = dict.common;
  const partners = dict.about.partners;
  const lp = (path = "") => localePath(locale, path);
  const isJapanese = locale === "ja";

  const siteLinks = [
    { href: lp("/service"), label: t.nav.service },
    { href: `${lp()}#support-flow`, label: isJapanese ? "相談からの流れ" : t.nav.plans },
    { href: lp("/about/staff"), label: t.nav.staff },
    { href: `${lp()}#pricing`, label: isJapanese ? "費用" : "Fees" },
    { href: `${lp()}#faq`, label: t.nav.faq },
    ...(CLUBS_PUBLISHED ? [{ href: lp("/clubs"), label: t.nav.clubs }] : []),
    { href: `${lp()}#contact`, label: t.nav.contact },
  ];

  const aboutLinks = [
    { href: lp("/about/company"), label: t.nav.company },
    { href: lp("/about/support"), label: t.nav.support },
    { href: lp("/plans/pro-test"), label: t.nav.proTest },
    { href: lp("/plans/team"), label: t.nav.team },
  ];

  return (
    <footer className="border-t border-[#d9d1c3] bg-[#fbf8f2]">
      <div className="ps-container py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-xl text-[#1c1915]">{t.brand}</p>
            <p className="mt-3 max-w-sm">{t.footer.description}</p>
            <p className="mt-4">
              {t.operator.operatorLabel}: {t.operator.operatorValue}
              <br />
              {t.operator.representativeLabel}: {t.operator.representativeValue}
              <br />
              {t.operator.locationLabel}: {t.operator.locationValue}
            </p>
            <div className="mt-5 flex items-start gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LINE_QR_PATH}
                alt={isJapanese ? "公式LINEのQRコード" : "Official LINE QR code"}
                width={112}
                height={112}
                className="h-28 w-28 border border-[#d9d1c3] bg-white p-1"
              />
              <div className="flex flex-col gap-2">
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="ps-action ps-action-line">
                  <LineIcon className="h-5 w-5" />
                  {t.cta.lineFree}
                </a>
                <p className="text-sm">{t.cta.lineId}</p>
                <a href={GUIDE_PDF_PATH} className="text-base underline decoration-[#c8962e] underline-offset-4">
                  {t.cta.materials}
                </a>
              </div>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
              {[
                { href: INSTAGRAM_URL, label: "Instagram" },
                { href: X_URL, label: "X" },
                { href: TIKTOK_URL, label: "TikTok" },
                { href: YOUTUBE_URL, label: "YouTube" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav>
            <p className="text-sm text-[#5c564c]">{isJapanese ? "案内" : t.contents}</p>
            <ul className="mt-2">
              {siteLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <p className="text-sm text-[#5c564c]">{isJapanese ? "運営" : t.about}</p>
            <ul className="mt-2">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <nav aria-label={partners.title} className="mt-8 border-t border-[#d9d1c3] pt-6">
          <p className="text-sm text-[#5c564c]">{partners.title}</p>
          <ul className="mt-2 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
            {partnerIds.map((id) => (
              <li key={id}>
                <a href={partnerLinks[id].href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5">
                  {partners[id].shortName}
                  <span className="sr-only">（{partners.newTab}）</span>
                </a>
              </li>
            ))}
          </ul>
          {locale !== "ja" ? <p className="mt-1 text-sm text-[#5c564c]">{partners.japaneseSiteNote}</p> : null}
        </nav>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#d9d1c3] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#5c564c]">{t.globalTagline}</p>
          <p className="text-sm text-[#5c564c]" suppressHydrationWarning>
            © {new Date().getFullYear()} {t.operator.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { CLUBS_PUBLISHED } from "../lib/clubs";
import { LINE_URL } from "../lib/contact";
import { partnerIds, partnerLinks } from "../lib/partners";
import { GUIDE_PDF_PATH, LINE_QR_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function SiteFooter() {
  const { locale, dict } = useI18n();
  const t = dict.common;
  const partners = dict.about.partners;
  const lp = (path = "") => localePath(locale, path);
  const isJapanese = locale === "ja";

  const links = [
    { href: lp("/service"), label: isJapanese ? "サービス内容" : t.nav.service },
    { href: lp("/flow"), label: isJapanese ? "流れ" : t.nav.plans },
    { href: lp("/about/staff"), label: t.nav.staff },
    { href: lp("/pricing"), label: isJapanese ? "費用について" : "Fees" },
    { href: lp("/faq"), label: t.nav.faq },
    ...(CLUBS_PUBLISHED ? [{ href: lp("/clubs"), label: t.nav.clubs }] : []),
    { href: lp("/about/company"), label: isJapanese ? "運営者" : t.nav.company },
    { href: lp("/contact"), label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-[#d9d1c3] bg-[#fbf8f2]">
      <div className="ps-container py-10 sm:py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p>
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
                width={96}
                height={96}
                className="h-24 w-24 border border-[#d9d1c3] bg-white p-1"
              />
              <div>
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-[#c8962e] underline-offset-4">
                  {t.cta.lineFree}
                </a>
                <p className="mt-1 text-sm text-[#5c564c]">{t.cta.lineId}</p>
                <a href={GUIDE_PDF_PATH} className="mt-3 inline-flex underline decoration-[#c8962e] underline-offset-4">
                  {t.cta.materials}
                </a>
              </div>
            </div>
          </div>
          <ul className="sm:text-right">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-8 flex flex-col border-t border-[#d9d1c3] pt-4 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {partnerIds.map((id) => (
            <li key={id}>
              <a href={partnerLinks[id].href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
                {partners[id].shortName}
                <span className="sr-only">（{partners.newTab}）</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-[#5c564c]" suppressHydrationWarning>
          © {new Date().getFullYear()} {t.operator.copyright}
        </p>
      </div>
    </footer>
  );
}

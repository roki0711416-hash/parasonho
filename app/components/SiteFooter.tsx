"use client";

import Link from "next/link";
import { CLUBS_PUBLISHED } from "../lib/clubs";
import { LINE_URL } from "../lib/contact";
import { partnerIds, partnerLinks } from "../lib/partners";
import { GUIDE_PDF_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function SiteFooter() {
  const { locale, dict } = useI18n();
  const t = dict.common;
  const partners = dict.about.partners;
  const lp = (path = "") => localePath(locale, path);
  const ja = locale === "ja";

  const links = [
    { href: lp("/service"), label: ja ? "サービス内容" : t.nav.service },
    { href: lp("/flow"), label: ja ? "流れ" : t.nav.plans },
    { href: lp("/about/staff"), label: t.nav.staff },
    { href: lp("/pricing"), label: ja ? "費用について" : "Fees" },
    { href: lp("/faq"), label: t.nav.faq },
    ...(CLUBS_PUBLISHED ? [{ href: lp("/clubs"), label: t.nav.clubs }] : []),
    { href: lp("/about/company"), label: ja ? "運営者" : t.nav.company },
    { href: lp("/contact"), label: t.nav.contact },
    { href: lp("/privacy"), label: ja ? "プライバシー" : "Privacy" },
  ];

  return (
    <footer className="bg-[#2F3A34] text-white">
      <div className="ps-container py-10">
        <p className="text-sm leading-7 text-white/90">
          {t.operator.operatorLabel}: {t.operator.operatorValue}
          <br />
          {t.operator.representativeLabel}: {t.operator.representativeValue}
          <br />
          {t.operator.locationLabel}: {t.operator.locationValue}
        </p>
        <ul className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-white">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={GUIDE_PDF_PATH} className="inline-flex min-h-11 items-center text-sm text-white">
              {t.cta.materials}
            </a>
          </li>
          <li>
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-white">
              {t.cta.lineFree}
            </a>
          </li>
        </ul>
        <ul className="mt-4 flex flex-col border-t border-white/15 pt-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {partnerIds.map((id) => (
            <li key={id}>
              <a href={partnerLinks[id].href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-white/80">
                {partners[id].shortName}
                <span className="sr-only">（{partners.newTab}）</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-white/70" suppressHydrationWarning>
          © {new Date().getFullYear()} {t.operator.copyright}
        </p>
      </div>
    </footer>
  );
}

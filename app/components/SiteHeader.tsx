"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { CLUBS_PUBLISHED } from "../lib/clubs";
import { LINE_URL } from "../lib/contact";
import { GUIDE_PDF_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function SiteHeader() {
  const { locale, dict } = useI18n();
  const t = dict.common;
  const lp = (path = "") => localePath(locale, path);
  const isJapanese = locale === "ja";
  const [openMobile, setOpenMobile] = useState(false);

  const primary = [
    { href: lp("/service"), label: isJapanese ? "サービス" : t.nav.service },
    { href: lp("/flow"), label: isJapanese ? "流れ" : t.nav.plans },
    { href: lp("/about/staff"), label: isJapanese ? "スタッフ" : t.nav.staff },
    { href: lp("/pricing"), label: isJapanese ? "費用" : "Fees" },
    { href: lp("/faq"), label: isJapanese ? "質問" : t.nav.faq },
    ...(CLUBS_PUBLISHED ? [{ href: lp("/clubs"), label: isJapanese ? "クラブ" : t.nav.clubs }] : []),
  ];

  const secondary = [
    { href: lp("/about/company"), label: isJapanese ? "運営者" : t.nav.company },
    { href: lp("/contact"), label: t.nav.contact },
    { href: lp("/plans/pro-test"), label: t.nav.proTest },
    { href: lp("/plans/team"), label: t.nav.team },
  ];

  useEffect(() => {
    document.body.dataset.nav = openMobile ? "open" : "";
    return () => {
      delete document.body.dataset.nav;
    };
  }, [openMobile]);

  function close() {
    setOpenMobile(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#d9d1c3] bg-[#fbf8f2]">
      <div className="h-1 bg-[#1b3d2f]" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href={lp()} aria-label={t.logoAlt} className="inline-flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/parasonho-logo.png?v=2"
            alt={t.logoAlt}
            width={1851}
            height={452}
            fetchPriority="high"
            decoding="async"
            className="block h-auto w-[138px] sm:w-[168px]"
          />
        </Link>

        <nav aria-label={isJapanese ? "主な案内" : t.contents} className="hidden items-center gap-4 text-[15px] xl:flex">
          {primary.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-[#1c1915]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <div className="md:hidden">
            <LanguageSwitcher compact />
          </div>
          <button
            type="button"
            aria-label={t.openMenu}
            aria-expanded={openMobile}
            onClick={() => setOpenMobile((v) => !v)}
            className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap border border-[#1c1915] px-3 text-sm font-bold text-[#1c1915] xl:hidden"
          >
            {openMobile ? (isJapanese ? "閉じる" : "Close") : isJapanese ? "メニュー" : "Menu"}
          </button>
        </div>
      </div>

      {openMobile ? (
        <nav aria-label={isJapanese ? "メニュー" : t.openMenu} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[#d9d1c3] bg-[#fbf8f2] xl:hidden">
          <ul className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            {primary.concat(secondary).map((item) => (
              <li key={item.href} className="border-b border-[#d9d1c3]">
                <Link href={item.href} onClick={close} className="flex min-h-12 items-center text-lg">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-[#d9d1c3]">
              <a href={GUIDE_PDF_PATH} onClick={close} className="flex min-h-12 items-center text-lg">
                {t.cta.materials}
              </a>
            </li>
            <li>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" onClick={close} className="flex min-h-12 items-center text-lg">
                {t.cta.lineFree}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

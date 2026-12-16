"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import FloatingLineButton from "./FloatingLineButton";
import { CLUBS_PUBLISHED } from "../lib/clubs";
import { LINE_URL } from "../lib/contact";
import { GUIDE_PDF_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

const INSTAGRAM_URL = "https://www.instagram.com/para_sonho/";
const X_URL = "https://x.com/Para_Sonho";
const TIKTOK_URL = "https://www.tiktok.com/@para.sonho";
const YOUTUBE_URL = "https://www.youtube.com/channel/UCE_sb8Gl_vGjHHjiN3wNK-Q";

export default function SiteHeader() {
  const { locale, dict } = useI18n();
  const t = dict.common;
  const lp = (path = "") => localePath(locale, path);
  const isJapanese = locale === "ja";
  const [openMobile, setOpenMobile] = useState(false);

  const primary = [
    { href: lp("/service"), label: isJapanese ? "サービス" : t.nav.service },
    { href: `${lp()}#support-flow`, label: isJapanese ? "流れ" : t.nav.plans },
    { href: lp("/about/staff"), label: isJapanese ? "スタッフ" : t.nav.staff },
    { href: `${lp()}#pricing`, label: isJapanese ? "費用" : "Fees" },
    { href: `${lp()}#faq`, label: isJapanese ? "質問" : t.nav.faq },
    ...(CLUBS_PUBLISHED ? [{ href: lp("/clubs"), label: isJapanese ? "クラブ" : t.nav.clubs }] : []),
  ];

  const secondary = [
    { href: lp("/about/company"), label: t.nav.company },
    { href: lp("/about/support"), label: t.nav.support },
    { href: lp("/plans/pro-test"), label: t.nav.proTest },
    { href: lp("/plans/team"), label: t.nav.team },
  ];

  const socialLinks = [
    { href: INSTAGRAM_URL, label: "Instagram" },
    { href: X_URL, label: "X" },
    { href: TIKTOK_URL, label: "TikTok" },
    { href: YOUTUBE_URL, label: "YouTube" },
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
    <>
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
              <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-[#1c1915] hover:text-[#1b3d2f]">
                {item.label}
              </Link>
            ))}
            <a href={GUIDE_PDF_PATH} className="inline-flex min-h-11 items-center text-[#1c1915] underline decoration-[#c8962e] underline-offset-4">
              {t.cta.materialsShort}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <div className="md:hidden">
              <LanguageSwitcher compact />
            </div>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ps-action ps-action-line hidden px-3 text-sm md:inline-flex"
            >
              {t.cta.floatingFree}
            </a>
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
            <div className="mx-auto flex w-full max-w-6xl flex-col px-4 py-3 sm:px-6">
              <a href={GUIDE_PDF_PATH} onClick={close} className="ps-action ps-action-ink mb-2">
                {t.cta.materials}
              </a>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" onClick={close} className="ps-action ps-action-line mb-4">
                {t.cta.lineFree}
              </a>
              <ul className="border-y border-[#d9d1c3]">
                {primary.map((item) => (
                  <li key={item.href} className="border-b border-[#d9d1c3] last:border-b-0">
                    <Link href={item.href} onClick={close} className="flex min-h-12 items-center text-lg text-[#1c1915]">
                      {item.label}
                    </Link>
                  </li>
                ))}
                {secondary.map((item) => (
                  <li key={item.href} className="border-b border-[#d9d1c3] last:border-b-0">
                    <Link href={item.href} onClick={close} className="flex min-h-12 items-center text-lg text-[#1c1915]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 pb-8 text-base">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        ) : null}
      </header>
      <FloatingLineButton />
    </>
  );
}

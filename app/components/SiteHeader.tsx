"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { CLUBS_PUBLISHED } from "../lib/clubs";
import { LINE_URL } from "../lib/contact";
import { hearingNavLabel } from "../lib/hearing";
import { GUIDE_PDF_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function SiteHeader() {
  const { locale, dict } = useI18n();
  const t = dict.common;
  const lp = (path = "") => localePath(locale, path);
  const ja = locale === "ja";
  const [open, setOpen] = useState(false);

  const links = [
    { href: lp("/service"), label: ja ? "サービス内容" : t.nav.service },
    { href: lp("/flow"), label: ja ? "流れ" : t.nav.plans },
    { href: lp("/hearing"), label: hearingNavLabel(locale) },
    { href: lp("/about/staff"), label: ja ? "スタッフ" : t.nav.staff },
    { href: lp("/pricing"), label: t.fees },
    { href: lp("/faq"), label: ja ? "よくある質問" : t.nav.faq },
    ...(CLUBS_PUBLISHED ? [{ href: lp("/clubs"), label: ja ? "提携クラブ" : t.nav.clubs }] : []),
    { href: lp("/about/company"), label: ja ? "運営者" : t.nav.company },
    { href: lp("/contact"), label: ja ? "相談" : t.nav.contact },
    { href: lp("/plans/pro-test"), label: t.nav.proTest },
    { href: lp("/plans/team"), label: t.nav.team },
  ];

  useEffect(() => {
    document.body.dataset.nav = open ? "open" : "";
    return () => {
      delete document.body.dataset.nav;
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#d5e6dc] bg-white">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4">
        <Link href={lp()} aria-label={t.logoAlt} className="inline-flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/parasonho-logo.png?v=2" alt={t.logoAlt} width={1851} height={452} className="block h-auto w-[124px]" />
        </Link>
        <div className="flex items-center gap-2">
          <a href={GUIDE_PDF_PATH} className="hidden text-sm font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4 sm:inline">
            {t.cta.materialsShort}
          </a>
          <LanguageSwitcher compact />
          <button
            type="button"
            aria-label={open ? t.close : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 items-center justify-center rounded-full border border-[#009C3B] px-3 text-sm font-bold text-[#007A33]"
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label={t.menu} className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-[#d5e6dc] bg-white">
          <ul className="mx-auto w-full max-w-6xl px-4 pb-4">
            {links.map((item) => (
              <li key={item.href} className="border-b border-[#e7f3ec]">
                <Link href={item.href} onClick={close} className="flex min-h-12 items-center text-base font-bold text-[#2B2B2B]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-[#e7f3ec]">
              <a href={GUIDE_PDF_PATH} onClick={close} className="flex min-h-12 items-center font-bold text-[#007A33]">
                {t.cta.materials}
              </a>
            </li>
            <li>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" onClick={close} className="flex min-h-12 items-center font-bold text-[#007A33]">
                {t.cta.lineFree}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

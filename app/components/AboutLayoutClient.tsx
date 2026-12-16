"use client";

import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { GUIDE_PDF_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function AboutLayoutClient({ children }: { children: React.ReactNode }) {
  const { locale, dict } = useI18n();
  const c = dict.common;
  const a = dict.about;
  const isJapanese = locale === "ja";
  const lp = (path = "") => localePath(locale, path);

  const items: Array<{ href: string; label: string; external?: boolean }> = [
    { href: lp("/about/company"), label: c.nav.company },
    { href: lp("/about/support"), label: c.nav.support },
    { href: lp("/about/staff"), label: c.nav.staff },
    { href: lp("/service"), label: c.nav.service },
    { href: `${lp()}#pricing`, label: isJapanese ? "費用" : "Fees" },
    { href: `${lp()}#faq`, label: c.nav.faq },
    { href: GUIDE_PDF_PATH, label: c.cta.materials, external: true },
  ];

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />
      <main className="ps-container py-8 sm:py-12">
        <nav className="text-sm text-[#5c564c]">
          <Link href={lp()} className="underline underline-offset-4">
            {c.home}
          </Link>
          <span className="mx-2">/</span>
          <span>{a.breadcrumb}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
          <aside className="order-2 lg:order-1">
            <ul className="border-y border-[#d9d1c3]">
              {items.map((item) => (
                <li key={item.href} className="border-b border-[#d9d1c3] last:border-b-0">
                  {item.external ? (
                    <a href={item.href} className="flex min-h-12 items-center">
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="flex min-h-12 items-center">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </aside>
          <article className="order-1 min-w-0 max-w-3xl lg:order-2">{children}</article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

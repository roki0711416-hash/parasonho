"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function AboutLayoutClient({ children }: { children: React.ReactNode }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const staffPage = /\/about\/staff\/?$/.test(pathname);

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />
      <main className={staffPage ? "mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-16" : "ps-container py-10 sm:py-16"}>
        <p className="text-sm text-[#5c6560]">
          <Link href={localePath(locale, "")} className="underline decoration-[#009C3B] underline-offset-4">
            {dict.common.home}
          </Link>
        </p>
        <div className={staffPage ? "mt-6" : "mt-6 max-w-[40rem]"}>{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

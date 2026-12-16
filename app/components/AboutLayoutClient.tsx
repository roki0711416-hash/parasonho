"use client";

import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function AboutLayoutClient({ children }: { children: React.ReactNode }) {
  const { locale, dict } = useI18n();

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />
      <main className="ps-container py-10 sm:py-16">
        <p className="text-sm text-[#5c564c]">
          <Link href={localePath(locale, "")} className="underline decoration-[#c8962e] underline-offset-4">
            {dict.common.home}
          </Link>
        </p>
        <div className="mt-6 max-w-[40rem]">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

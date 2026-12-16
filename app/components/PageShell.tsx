"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function PageShell({
  title,
  lead,
  children,
  wide = false,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
  wide?: boolean;
}) {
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
        <h1 className="mt-6 max-w-[14em] text-[clamp(1.85rem,4vw,2.6rem)]">{title}</h1>
        {lead ? <p className="mt-4 max-w-[36rem]">{lead}</p> : null}
        <div className={`mt-10 ${wide ? "max-w-5xl" : "max-w-[40rem]"}`}>{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

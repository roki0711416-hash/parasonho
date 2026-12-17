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
    <div className="min-h-screen bg-white text-[#333333]">
      <SiteHeader />
      <main className="ps-container py-10 sm:py-14">
        <p className="text-sm font-bold text-[#007A33]">
          <Link href={localePath(locale, "")} className="underline decoration-[#FFDF00] underline-offset-4">
            {dict.common.home}
          </Link>
        </p>
        <h1 className="mt-4 max-w-[16em] text-[clamp(1.7rem,4vw,2.4rem)] text-[#2B2B2B]">{title}</h1>
        {lead ? <p className="mt-4 max-w-[38rem] text-[#333333]">{lead}</p> : null}
        <div className={`mt-8 ${wide ? "max-w-5xl" : "max-w-[40rem]"}`}>{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

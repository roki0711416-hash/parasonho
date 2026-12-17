"use client";

import Link from "next/link";
import PageShell from "./PageShell";
import { hearingNavLabel } from "../lib/hearing";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function ServicePageContent() {
  const { locale, dict } = useI18n();
  const s = dict.service;
  const lp = (path = "") => localePath(locale, path);
  const sep = locale === "ja" || locale === "zh" ? "、" : ", ";

  return (
    <PageShell title={locale === "ja" ? "サービス内容" : s.metaTitle} lead={s.heroLead}>
      <div className="border-t border-[#d5e6dc]">
        {s.services.map((service) => (
          <section key={service.title} className="border-b border-[#d5e6dc] py-6">
            <h2 className="text-xl">{service.title}</h2>
            <p className="mt-2">{service.description}</p>
            <p className="mt-2 text-[#5c6560]">{service.points.join(sep)}</p>
          </section>
        ))}
      </div>
      <section className="mt-10">
        <h2 className="text-xl">{s.parentsTitle}</h2>
        <p className="mt-2">{s.parentsLead}</p>
        <p className="mt-2 text-[#5c6560]">{s.parentSupports.join(sep)}</p>
      </section>
      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        <Link href={lp("/flow")} className="underline decoration-[#009C3B] underline-offset-4">
          {locale === "ja" ? "流れ" : dict.common.nav.plans}
        </Link>
        <Link href={lp("/hearing")} className="underline decoration-[#009C3B] underline-offset-4">
          {hearingNavLabel(locale)}
        </Link>
        <Link href={lp("/pricing")} className="underline decoration-[#009C3B] underline-offset-4">
          {dict.common.fees}
        </Link>
        <Link href={lp("/contact")} className="underline decoration-[#009C3B] underline-offset-4">
          {dict.common.nav.contact}
        </Link>
      </p>
    </PageShell>
  );
}

"use client";

import Link from "next/link";
import PageShell from "./PageShell";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function FlowPageContent() {
  const { locale, dict } = useI18n();
  const flow = dict.home.landing.flow;

  return (
    <PageShell title={locale === "ja" ? "相談から帰国までの流れ" : flow.title} lead={flow.lead}>
      <ol className="border-t border-[#d5e6dc]">
        {flow.steps.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#d5e6dc] py-5">
            <span className="text-xl text-[#009C3B]">{index + 1}</span>
            <div>
              <h2 className="text-xl">{step.title}</h2>
              <p className="mt-1">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8">
        <Link href={localePath(locale, "/contact")} className="underline decoration-[#009C3B] underline-offset-4">
          {dict.common.nav.contact}
        </Link>
      </p>
    </PageShell>
  );
}

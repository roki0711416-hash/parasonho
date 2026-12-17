"use client";

import PageShell from "./PageShell";
import { useI18n } from "../lib/i18n/I18nProvider";

export default function FaqPageContent() {
  const { locale, dict } = useI18n();
  const faq = dict.home.faq;

  return (
    <PageShell title={locale === "ja" ? "よくある質問" : faq.title}>
      <div className="border-t border-[#d5e6dc]">
        {faq.items.map((item) => (
          <details key={item.q} className="group border-b border-[#d5e6dc] py-4">
            <summary className="relative cursor-pointer pr-8 text-lg">
              {item.q}
              <span aria-hidden="true" className="absolute right-0 top-0 text-[#5c6560] group-open:hidden">
                ＋
              </span>
              <span aria-hidden="true" className="absolute right-0 top-0 hidden text-[#5c6560] group-open:inline">
                −
              </span>
            </summary>
            <p className="mt-3 max-w-[36rem]">{item.a}</p>
          </details>
        ))}
      </div>
    </PageShell>
  );
}

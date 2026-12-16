"use client";

import PageShell from "./PageShell";
import PricingNote from "./PricingNote";
import { useI18n } from "../lib/i18n/I18nProvider";

export default function PricingPageContent() {
  const { locale, dict } = useI18n();
  const pricing = dict.common.pricing;

  return (
    <PageShell title={locale === "ja" ? "費用について" : pricing.title} lead={pricing.lead}>
      <PricingNote hideIntro />
    </PageShell>
  );
}

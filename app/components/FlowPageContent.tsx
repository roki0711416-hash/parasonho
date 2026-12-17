"use client";

import InquiryFlow from "./InquiryFlow";
import PageShell from "./PageShell";
import { useI18n } from "../lib/i18n/I18nProvider";

export default function FlowPageContent() {
  const { dict } = useI18n();
  const flow = dict.home.landing.flow;

  return (
    <PageShell title={flow.title} lead={flow.lead}>
      <InquiryFlow
        embedded
        steps={flow.steps}
        hearingCta={flow.hearingCta}
        hearingBadge={flow.hearingBadge}
        quoteNote={flow.quoteNote}
      />
    </PageShell>
  );
}

import FlowPageContent from "../../components/FlowPageContent";
import { isLocale } from "../../lib/i18n/config";
import { getDictionary } from "../../lib/i18n/get-dictionary";
import { pageMetadata } from "../../lib/i18n/metadata";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const flow = dict.home.landing.flow;
  return pageMetadata(locale, "/flow", flow.title, flow.lead);
}

export default function FlowPage() {
  return <FlowPageContent />;
}

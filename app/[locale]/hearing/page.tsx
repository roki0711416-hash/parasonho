import HearingSheet from "../../components/HearingSheet";
import { hearingCopy } from "../../lib/hearing";
import { isLocale } from "../../lib/i18n/config";
import { pageMetadata } from "../../lib/i18n/metadata";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = hearingCopy(locale);
  return pageMetadata(locale, "/hearing", copy.metaTitle, copy.metaDescription);
}

export default function HearingPage() {
  return <HearingSheet />;
}

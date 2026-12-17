import StaffShowcase from "../../../components/StaffShowcase";
import { isLocale } from "../../../lib/i18n/config";
import { pageMetadata } from "../../../lib/i18n/metadata";
import { staffCopy } from "../../../lib/staff-copy";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = staffCopy(locale);
  return pageMetadata(locale, "/about/staff", copy.pageTitle, copy.metaDescription);
}

export default function StaffPage() {
  return <StaffShowcase variant="page" />;
}

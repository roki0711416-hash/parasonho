import HomePage from "../components/HomePage";
import { getDictionary } from "../lib/i18n/get-dictionary";
import { homeMetadata } from "../lib/i18n/metadata";
import { isLocale } from "../lib/i18n/config";
import { localePath } from "../lib/i18n/locale-path";
import { CONTACT_EMAIL, SITE_URL } from "../lib/site";
import type { Metadata } from "next";
const INSTAGRAM_URL = "https://www.instagram.com/para_sonho/";
const X_URL = "https://x.com/Para_Sonho";
const TIKTOK_URL = "https://www.tiktok.com/@para.sonho";
const YOUTUBE_URL = "https://www.youtube.com/channel/UCE_sb8Gl_vGjHHjiN3wNK-Q";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return homeMetadata(locale);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return null;

  const dict = await getDictionary(localeParam);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: dict.common.brand,
      url: SITE_URL,
      logo: `${SITE_URL}/parasonho-logo.png`,
      email: CONTACT_EMAIL,
      description: dict.meta.siteDescription,
      founder: {
        "@type": "Person",
        name: dict.common.operator.representativeValue,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: dict.common.operator.addressLocality,
        addressRegion: dict.common.operator.addressRegion,
        addressCountry: "JP",
      },
      sameAs: [INSTAGRAM_URL, X_URL, TIKTOK_URL, YOUTUBE_URL],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: dict.common.brand,
      url: `${SITE_URL}${localePath(localeParam, "")}`,
      inLanguage: localeParam,
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage />
    </>
  );
}

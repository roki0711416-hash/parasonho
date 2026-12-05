import type { Metadata } from "next";
import { defaultLocale, locales, ogLocales, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";
import { localePath } from "./locale-path";
import { OG_IMAGE } from "../site";

function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = localePath(locale, path);
  }
  languages["x-default"] = localePath(defaultLocale, path);
  return languages;
}

function socialMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  brand: string,
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const canonical = localePath(locale, path);
  return {
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      siteName: brand,
      title,
      description,
      url: canonical,
      locale: ogLocales[locale],
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: OG_IMAGE.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: "@Para_Sonho",
      creator: "@Para_Sonho",
      images: [OG_IMAGE.url],
    },
  };
}

export async function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Promise<Metadata> {
  const dict = await getDictionary(locale);
  return {
    title,
    description,
    ...socialMetadata(locale, path, `${title}｜${dict.common.brand}`, description, dict.common.brand),
  };
}

export async function homeMetadata(locale: Locale): Promise<Metadata> {
  const dict = await getDictionary(locale);
  return {
    title: { absolute: dict.meta.siteTitle },
    description: dict.meta.siteDescription,
    ...socialMetadata(locale, "", dict.meta.siteTitle, dict.meta.siteDescription, dict.common.brand),
  };
}

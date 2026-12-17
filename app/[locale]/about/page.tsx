import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "../../lib/i18n/config";
import { getDictionary } from "../../lib/i18n/get-dictionary";
import { localePath } from "../../lib/i18n/locale-path";
import { pageMetadata } from "../../lib/i18n/metadata";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(
    locale,
    "/about",
    "Para Sonhoについて",
    "Para Sonho（パラソーニョ）は、本場ブラジルを舞台にしたサッカー留学・海外サッカー挑戦サポートブランドです。運営者情報・サポート内容・スタッフをご紹介します。",
  );
}

export default async function AboutIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const sections = [
    { href: localePath(locale, "/about/company"), label: dict.common.nav.company },
    { href: localePath(locale, "/about/staff"), label: dict.common.nav.staff },
    { href: localePath(locale, "/about/support"), label: dict.common.nav.support },
    { href: localePath(locale, "/service"), label: dict.common.nav.service },
  ];

  return (
    <>
      <h1 className="text-[clamp(1.85rem,4vw,2.6rem)]">Para Sonho</h1>
      <p className="mt-4">
        ブラジルの提携クラブでサッカーを続ける選手と、その家族のための窓口です。運営は静岡県磐田市の個人事業、代表は松永ケビンです。
      </p>
      <ul className="mt-8 border-t border-[#d5e6dc]">
        {sections.map((s) => (
          <li key={s.href} className="border-b border-[#d5e6dc]">
            <Link href={s.href} className="flex min-h-14 items-center text-lg">
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

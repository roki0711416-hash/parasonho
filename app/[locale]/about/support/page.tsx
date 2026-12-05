import { notFound } from "next/navigation";
import PartnerServices from "../../../components/PartnerServices";
import { isLocale } from "../../../lib/i18n/config";
import { getDictionary } from "../../../lib/i18n/get-dictionary";
import { pageMetadata } from "../../../lib/i18n/metadata";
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
    "/about/support",
    "サポート内容",
    "Para Sonho（パラソーニョ）のサッカー留学サポート内容。現地生活・練習参加・通訳・緊急時対応まで、選手と保護者が安心できる体制をご紹介します。",
  );
}

export default async function SupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  const items = [
    { t: "渡航前サポート", d: "ビザ・航空券・持ち物・生活オリエンテーション。" },
    { t: "現地生活サポート", d: "到着後の生活立ち上げや現地での困りごとに対応。" },
    { t: "練習環境マッチング", d: "目的・年齢・レベルに応じた現地クラブの調整。" },
    { t: "生活サポート", d: "現地スタッフによる買い物・通院・通訳サポート。" },
    { t: "保護者連絡", d: "定期的な状況報告と相談窓口。" },
    { t: "帰国後フォロー", d: "進路相談、再渡航サポート。" },
  ];

  return (
    <>
      <h1 className="ps-heading text-2xl sm:text-3xl">サポート内容</h1>
      <p className="ps-lead mt-3 text-sm sm:text-base">
        渡航前から帰国後まで、選手とご家族に伴走する体制を整えています。
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.t} className="ps-card p-5">
            <p className="font-bold text-[#14213D]">{i.t}</p>
            <p className="mt-2 text-sm text-[#111111]/65">{i.d}</p>
          </div>
        ))}
      </div>

      <PartnerServices copy={dict.about.partners} locale={locale} variant="embedded" />
    </>
  );
}

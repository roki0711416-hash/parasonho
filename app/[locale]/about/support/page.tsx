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
      <h1 className="ps-heading">サポート内容</h1>
      <p className="ps-lead mt-3">
        渡航の前から、現地にいるあいだ、帰国したあとまで。選手とご家族の連絡先になります。
      </p>

      <div className="mt-8 border-t border-[#d9d1c3]">
        {items.map((i) => (
          <div key={i.t} className="border-b border-[#d9d1c3] py-4">
            <h2 className="text-lg">{i.t}</h2>
            <p className="mt-1">{i.d}</p>
          </div>
        ))}
      </div>

      <PartnerServices copy={dict.about.partners} locale={locale} variant="embedded" />
    </>
  );
}

import Link from "next/link";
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
  return pageMetadata(
    locale,
    "/about",
    "Para Sonhoについて",
    "Para Sonho（パラソーニョ）は、本場ブラジルを舞台にしたサッカー留学・海外サッカー挑戦サポートブランドです。運営者情報・サポート内容・スタッフをご紹介します。",
  );
}

export default function AboutIndex() {
  const sections = [
    { href: "/about/company", label: "会社概要", desc: "事業者情報と所在地。" },
    { href: "/about/support", label: "サポート内容", desc: "渡航前から現地までの伴走体制。" },
    { href: "/about/staff", label: "スタッフ紹介", desc: "日本・現地のチーム紹介。" },
  ];

  return (
    <>
      <h1 className="ps-heading">Para Sonhoについて</h1>
      <p className="ps-lead mt-3">
        ブラジルの提携クラブでサッカーを続ける選手と、その家族のための窓口です。運営は静岡県磐田市の個人事業、代表は松永ケビンです。
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="ps-card block p-4 transition hover:border-[rgba(245,176,65,0.35)]"
          >
            <p className="text-lg">{s.label}</p>
            <p className="mt-1 text-[#3d3832]">{s.desc}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

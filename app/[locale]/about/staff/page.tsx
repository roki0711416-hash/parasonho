import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { isLocale } from "../../../lib/i18n/config";
import { partnerLinks } from "../../../lib/partners";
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
    "/about/staff",
    "スタッフ紹介",
    "Para Sonho（パラソーニョ）のスタッフ紹介。ブラジル現地・日本の両拠点でサッカー留学をサポートするメンバーをご紹介します。",
  );
}

type Staff = {
  name: string;
  furigana: string;
  nameEn?: string;
  role: string;
  roleEn?: string;
  image?: string;
  imageAlt?: string;
  /** next/image の object-position など */
  imageClassName?: string;
  yearsPlayed?: number;
  yearsLabel?: string;
  /** 年数バッジの代わりに表示するラベル（例: 元プロ選手・指導者） */
  badge?: string;
  career?: string[];
  bio?: string;
  bioParagraphs?: string[];
  external?: { href: string; label: string };
};

const staff: Staff[] = [
  {
    name: "松永 ケビン",
    furigana: "マツナガ ケビン",
    role: "代表",
    image: "/images/staff/kevin-matsunaga.jpg",
    yearsPlayed: 15,
    yearsLabel: "サッカー・フットサル歴",
    career: [
      "マリオフットサル",
      "Santos Academy JAPAN",
      "全日本ユース(U-18)フットサル大会出場",
      "Atibaia",
    ],
    bio: "日本語とポルトガル語で、現地の生活と手続きを担当します。サッカー・フットサルで培った経験を、選手の側から使います。",
  },
  {
    name: "清水 裕基",
    furigana: "シミズ ヒロキ",
    role: "留学コーディネーター / サッカーサポート",
    image: "/images/staff/hiroki-shimizu.jpg",
    yearsPlayed: 13,
    career: [
      "神奈川県トレセン",
      "U-18ソサイチ日本選抜選出",
      "SantosFC U-17練習生",
      "Lajeadense",
      "C.E.União",
    ],
    bio: "日本での競技経験とブラジル現地クラブでのプレー経験を活かし、選手一人ひとりに合った留学プランをコーディネートします。",
    external: {
      href: partnerLinks.shimizu.href,
      label: "パーソナルトレーニングのサイトを見る",
    },
  },
  {
    name: "ウェリントン・モンテイロ",
    furigana: "ウェリントン・モンテイロ",
    nameEn: "Wellington Monteiro",
    role: "スペシャルアドバイザー",
    roleEn: "Special Advisor",
    image: "/images/staff/wellington-monteiro.jpg",
    imageAlt: "ウェリントン・モンテイロ（インテルナシオナル在籍時）",
    // 右側のウェリントンが切れないよう、やや右寄り＋上寄りに配置
    imageClassName: "object-cover object-[68%_18%]",
    badge: "元プロ選手・指導者",
    career: [
      "CRヴァスコ・ダ・ガマ",
      "SCインテルナシオナル",
      "フルミネンセFC",
      "2006年 コパ・リベルタドーレス優勝",
      "2006年 FIFAクラブワールドカップ優勝",
      "指導者ライセンス CBF Academy Licença B",
    ],
    bioParagraphs: [
      "元ブラジル人プロサッカー選手・指導者。ヴァスコ・ダ・ガマ、インテルナシオナル、フルミネンセなどでプレーし、2006年にはインテルナシオナルの一員としてコパ・リベルタドーレスとFIFAクラブワールドカップを制覇しました。",
      "Para Sonhoの清水裕基とは、選手時代に同じチームでプレーした経験があり、現在まで長年にわたって交流を続ける信頼できるパートナーです。",
      "世界の舞台で培った経験とブラジルサッカー界のネットワークを生かし、留学生のプレーに関する助言だけでなく、今後の進路やクラブ選択など、選手一人ひとりのキャリア形成についても相談・サポートを行います。",
    ],
  },
];

export default function StaffPage() {
  return (
    <>
      <h1 className="ps-heading">スタッフ</h1>
      <p className="ps-lead mt-3">
        代表は松永ケビンです。清水裕基は留学コーディネーター / サッカーサポート、ウェリントン・モンテイロはスペシャルアドバイザーです。
      </p>

      <div className="mt-8 border-t border-[#d5e6dc]">
        {staff.map((s) => (
          <article key={s.name} className="grid gap-4 border-b border-[#d5e6dc] py-8 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
            <div className="relative h-28 w-28 overflow-hidden bg-[#e7f3ec]">
              {s.image ? (
                <Image
                  src={s.image}
                  alt={s.imageAlt ?? `${s.name}（${s.furigana}）`}
                  fill
                  sizes="112px"
                  className={s.imageClassName ?? "object-cover object-center"}
                />
              ) : null}
            </div>
            <div>
              <p className="text-sm text-[#5c6560]">{s.furigana}</p>
              <h2 className="mt-1 text-2xl">{s.name}</h2>
              {s.nameEn ? <p className="text-sm text-[#5c6560]">{s.nameEn}</p> : null}
              <p className="mt-1">{s.role}</p>
              {s.roleEn ? <p className="text-sm text-[#5c6560]">{s.roleEn}</p> : null}
              {s.badge || typeof s.yearsPlayed === "number" ? (
                <p className="mt-3 text-[#5c6560]">{s.badge ?? `${s.yearsLabel ?? "サッカー歴"} ${s.yearsPlayed}年`}</p>
              ) : null}
              {s.career && s.career.length > 0 ? <p className="mt-2">{s.career.join("、")}</p> : null}
              {s.bioParagraphs && s.bioParagraphs.length > 0 ? (
                <div className="mt-3 space-y-3">
                  {s.bioParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : s.bio ? (
                <p className="mt-3">{s.bio}</p>
              ) : null}
              {s.external ? (
                <p className="mt-3">
                  <a
                    href={s.external.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 underline decoration-[#009C3B] underline-offset-4"
                  >
                    {s.external.label}
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="sr-only">（新しいタブで開きます）</span>
                  </a>
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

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

      <div className="mt-8 grid items-start gap-8 sm:grid-cols-2">
        {staff.map((s) => (
          <article key={s.name} className="ps-card flex h-full flex-col overflow-hidden p-0">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F8F9FB]">
              {s.image ? (
                <Image
                  src={s.image}
                  alt={s.imageAlt ?? `${s.name}（${s.furigana}）`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={s.imageClassName ?? "object-cover object-center"}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-3xl font-extrabold text-[#14213D]/20">
                  {s.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
              <div>
                {!s.nameEn && (
                  <p className="text-sm text-[#5c564c]">
                    {s.furigana}
                  </p>
                )}
                <h2 className={`text-2xl ${s.nameEn ? "" : "mt-1"}`}>
                  {s.name}
                </h2>
                {s.nameEn && (
                  <p className="mt-1 text-sm font-semibold tracking-wide text-[#111111]/50">{s.nameEn}</p>
                )}
                <p className="mt-2 text-base text-[#5c564c]">{s.role}</p>
                {s.roleEn && (
                  <p className="mt-0.5 text-xs font-medium text-[#F5B041]/80">{s.roleEn}</p>
                )}
              </div>

              {(s.badge || typeof s.yearsPlayed === "number") && (
                <p className="text-sm text-[#5c564c]">
                  {s.badge ?? `${s.yearsLabel ?? "サッカー歴"} ${s.yearsPlayed}年`}
                </p>
              )}

              {s.career && s.career.length > 0 && (
                <div>
                  <p className="text-sm text-[#5c564c]">経歴</p>
                  <ul className="mt-1 list-disc pl-5">
                    {s.career.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}

              {s.bioParagraphs && s.bioParagraphs.length > 0 ? (
                <div className="mt-2 space-y-3">
                  {s.bioParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                s.bio && <p className="mt-1">{s.bio}</p>
              )}

              {s.external ? (
                <a
                  href={s.external.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#0A3D2C] underline-offset-4 hover:text-[#7A5A10] hover:underline"
                >
                  {s.external.label}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">（新しいタブで開きます）</span>
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

import type { Locale } from "./i18n/config";
import { partnerLinks } from "./partners";

export type StaffProfile = {
  name: string;
  furigana: string;
  nameEn?: string;
  role: string;
  roleEn?: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  yearsLine?: string;
  badge?: string;
  career?: string[];
  bio?: string;
  bioParagraphs?: string[];
  external?: { href: string; label: string };
};

export type StaffPageCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  newTab: string;
  listSep: string;
  staff: StaffProfile[];
};

const images = {
  kevin: "/images/staff/kevin-matsunaga.jpg",
  hiroki: "/images/staff/hiroki-shimizu.jpg",
  wellington: "/images/staff/wellington-monteiro.jpg",
};

const ja: StaffPageCopy = {
  metaTitle: "スタッフ紹介",
  metaDescription:
    "Para Sonho（パラソーニョ）のスタッフ紹介。ブラジル現地・日本の両拠点でサッカー留学をサポートするメンバーをご紹介します。",
  title: "スタッフ",
  lead: "代表は松永ケビンです。清水裕基は留学コーディネーター / サッカーサポート、ウェリントン・モンテイロはスペシャルアドバイザーです。",
  newTab: "新しいタブで開きます",
  listSep: "、",
  staff: [
    {
      name: "松永 ケビン",
      furigana: "マツナガ ケビン",
      role: "代表",
      image: images.kevin,
      yearsLine: "サッカー・フットサル歴 15年",
      career: ["マリオフットサル", "Santos Academy JAPAN", "全日本ユース(U-18)フットサル大会出場", "Atibaia"],
      bio: "日本語とポルトガル語で、現地の生活と手続きを担当します。サッカー・フットサルで培った経験を、選手の側から使います。",
    },
    {
      name: "清水 裕基",
      furigana: "シミズ ヒロキ",
      role: "留学コーディネーター / サッカーサポート",
      image: images.hiroki,
      yearsLine: "サッカー歴 13年",
      career: ["神奈川県トレセン", "U-18ソサイチ日本選抜選出", "SantosFC U-17練習生", "Lajeadense", "C.E.União"],
      bio: "日本での競技経験とブラジル現地クラブでのプレー経験を活かし、選手一人ひとりに合った留学プランをコーディネートします。",
      external: { href: partnerLinks.shimizu.href, label: "パーソナルトレーニングのサイトを見る" },
    },
    {
      name: "ウェリントン・モンテイロ",
      furigana: "ウェリントン・モンテイロ",
      nameEn: "Wellington Monteiro",
      role: "スペシャルアドバイザー",
      roleEn: "Special Advisor",
      image: images.wellington,
      imageAlt: "ウェリントン・モンテイロ（インテルナシオナル在籍時）",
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
  ],
};

const en: StaffPageCopy = {
  metaTitle: "Staff",
  metaDescription: "The Para Sonho staff who support football stays in Brazil and in Japan.",
  title: "Staff",
  lead: "Kevin Matsunaga is the representative. Hiroki Shimizu is the study coordinator and football support. Wellington Monteiro is the special advisor.",
  newTab: "Opens in a new tab",
  listSep: ", ",
  staff: [
    {
      name: "Kevin Matsunaga",
      furigana: "Kevin Matsunaga",
      role: "Representative",
      image: images.kevin,
      yearsLine: "Football and futsal: 15 years",
      career: ["Mario Futsal", "Santos Academy JAPAN", "All-Japan Youth (U-18) futsal", "Atibaia"],
      bio: "He handles daily life and paperwork in Brazil, in Japanese and Portuguese, using what he learned in football and futsal.",
    },
    {
      name: "Hiroki Shimizu",
      furigana: "Hiroki Shimizu",
      role: "Study coordinator / football support",
      image: images.hiroki,
      yearsLine: "Football: 13 years",
      career: ["Kanagawa training center", "U-18 soca Japan squad", "Santos FC U-17 trainee", "Lajeadense", "C.E. União"],
      bio: "He uses his playing experience in Japan and at clubs in Brazil to build a stay that fits each player.",
      external: { href: partnerLinks.shimizu.href, label: "Personal training site" },
    },
    {
      name: "Wellington Monteiro",
      furigana: "Wellington Monteiro",
      nameEn: "Wellington Monteiro",
      role: "Special advisor",
      image: images.wellington,
      imageAlt: "Wellington Monteiro, during his time at Internacional",
      imageClassName: "object-cover object-[68%_18%]",
      badge: "Former pro and coach",
      career: [
        "CR Vasco da Gama",
        "SC Internacional",
        "Fluminense FC",
        "2006 Copa Libertadores winner",
        "2006 FIFA Club World Cup winner",
        "CBF Academy Licence B",
      ],
      bioParagraphs: [
        "A former Brazilian professional and coach. He played for Vasco da Gama, Internacional, and Fluminense, and in 2006 won the Copa Libertadores and the FIFA Club World Cup with Internacional.",
        "He played on the same team as Para Sonho’s Hiroki Shimizu and has stayed in touch since.",
        "He uses that experience, and his network in Brazilian football, for advice on playing, the next step, and choosing a club.",
      ],
    },
  ],
};

const pt: StaffPageCopy = {
  metaTitle: "Equipe",
  metaDescription: "A equipe do Para Sonho que acompanha o intercâmbio de futebol no Brasil e no Japão.",
  title: "Equipe",
  lead: "O representante é Kevin Matsunaga. Hiroki Shimizu é coordenador de intercâmbio e apoio no futebol. Wellington Monteiro é o assessor especial.",
  newTab: "Abre em uma nova aba",
  listSep: ", ",
  staff: [
    {
      name: "Kevin Matsunaga",
      furigana: "Kevin Matsunaga",
      role: "Representante",
      image: images.kevin,
      yearsLine: "Futebol e futsal: 15 anos",
      career: ["Mario Futsal", "Santos Academy JAPAN", "Seleção japonesa de futsal sub-18", "Atibaia"],
      bio: "Cuida da vida e dos trâmites no local, em japonês e em português, com a experiência de quem jogou futebol e futsal.",
    },
    {
      name: "Hiroki Shimizu",
      furigana: "Hiroki Shimizu",
      role: "Coordenador de intercâmbio / apoio no futebol",
      image: images.hiroki,
      yearsLine: "Futebol: 13 anos",
      career: ["Centro de treinamento de Kanagawa", "Seleção japonesa de soca sub-18", "Trainee do Santos FC sub-17", "Lajeadense", "C.E. União"],
      bio: "Usa a experiência de jogo no Japão e em clubes no Brasil para montar um intercâmbio que caiba em cada jogador.",
      external: { href: partnerLinks.shimizu.href, label: "Site de treino personalizado" },
    },
    {
      name: "Wellington Monteiro",
      furigana: "Wellington Monteiro",
      nameEn: "Wellington Monteiro",
      role: "Assessor especial",
      image: images.wellington,
      imageAlt: "Wellington Monteiro, na época do Internacional",
      imageClassName: "object-cover object-[68%_18%]",
      badge: "Ex-jogador profissional e treinador",
      career: [
        "CR Vasco da Gama",
        "SC Internacional",
        "Fluminense FC",
        "Campeão da Copa Libertadores de 2006",
        "Campeão do Mundial de Clubes da FIFA de 2006",
        "Licença B da CBF Academy",
      ],
      bioParagraphs: [
        "Ex-jogador profissional e treinador. Jogou no Vasco da Gama, no Internacional e no Fluminense e, em 2006, foi campeão da Libertadores e do Mundial de Clubes pelo Internacional.",
        "Jogou no mesmo time que Hiroki Shimizu, do Para Sonho, e os dois seguem em contato desde então.",
        "Usa essa experiência e a rede no futebol brasileiro para orientar o jogo, o próximo passo e a escolha do clube.",
      ],
    },
  ],
};

export function staffCopy(locale: Locale): StaffPageCopy {
  if (locale === "ja") return ja;
  if (locale === "pt") return pt;
  return en;
}

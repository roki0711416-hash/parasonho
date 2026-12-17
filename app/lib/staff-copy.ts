import type { Locale } from "./i18n/config";
import { partnerLinks } from "./partners";

export type StaffMemberCopy = {
  id: "kevin" | "hiroki" | "wellington";
  name: string;
  reading: string;
  role: string;
  /** カードに常時出す、1〜2行の紹介 */
  catch: string;
  highlights: string[];
  career: string[];
  /** 開いたときに出す本文。既存の紹介文のみ */
  profile: string[];
  imageAlt: string;
  externalLabel?: string;
};

export type StaffCopy = {
  eyebrow: string;
  title: string;
  pageTitle: string;
  lead: string;
  viewProfile: string;
  closeProfile: string;
  careerLabel: string;
  homeLink: string;
  newTab: string;
  metaDescription: string;
  members: StaffMemberCopy[];
};

const ja: StaffCopy = {
  eyebrow: "STAFF",
  title: "スタッフ",
  pageTitle: "スタッフ紹介",
  lead: "代表、留学コーディネーター、現地のアドバイザーです。",
  viewProfile: "プロフィールを見る",
  closeProfile: "閉じる",
  careerLabel: "経歴",
  homeLink: "スタッフ紹介を見る",
  newTab: "新しいタブで開きます",
  metaDescription:
    "Para Sonhoのスタッフ。代表の松永ケビン、留学コーディネーターの清水裕基、スペシャルアドバイザーのウェリントン・モンテイロ。",
  members: [
    {
      id: "kevin",
      name: "松永 ケビン",
      reading: "マツナガ ケビン",
      role: "代表",
      catch: "現地の生活と手続きを、日本語とポルトガル語で担当します。",
      highlights: ["日本語・ポルトガル語", "サッカー・フットサル 15年", "Atibaia", "Santos Academy"],
      career: ["マリオフットサル", "Santos Academy JAPAN", "全日本ユース(U-18)フットサル大会出場", "Atibaia"],
      profile: ["サッカー・フットサルで培った経験を、選手の側から使います。"],
      imageAlt: "代表の松永ケビン",
    },
    {
      id: "hiroki",
      name: "清水 裕基",
      reading: "シミズ ヒロキ",
      role: "留学コーディネーター / サッカーサポート",
      catch: "現地クラブでのプレー経験を、留学のプランに活かします。",
      highlights: ["サッカー歴 13年", "Santos FC U-17", "Lajeadense", "C.E. União"],
      career: ["神奈川県トレセン", "U-18ソサイチ日本選抜選出", "SantosFC U-17練習生", "Lajeadense", "C.E.União"],
      profile: [
        "日本での競技経験とブラジル現地クラブでのプレー経験を活かし、選手一人ひとりに合った留学プランをコーディネートします。",
      ],
      imageAlt: "留学コーディネーターの清水裕基",
      externalLabel: "パーソナルトレーニングのサイトを見る",
    },
    {
      id: "wellington",
      name: "ウェリントン・モンテイロ",
      reading: "Wellington Monteiro",
      role: "スペシャルアドバイザー",
      catch: "元プロ選手・指導者。プレー、進路、クラブ選びを相談できます。",
      highlights: ["元プロ選手・指導者", "インテルナシオナル", "リベルタドーレス優勝", "CBF Licença B"],
      career: [
        "CRヴァスコ・ダ・ガマ",
        "SCインテルナシオナル",
        "フルミネンセFC",
        "2006年 コパ・リベルタドーレス優勝",
        "2006年 FIFAクラブワールドカップ優勝",
        "指導者ライセンス CBF Academy Licença B",
      ],
      profile: [
        "元ブラジル人プロサッカー選手・指導者。ヴァスコ・ダ・ガマ、インテルナシオナル、フルミネンセなどでプレーし、2006年にはインテルナシオナルの一員としてコパ・リベルタドーレスとFIFAクラブワールドカップを制覇しました。",
        "Para Sonhoの清水裕基とは、選手時代に同じチームでプレーした経験があり、現在まで長年にわたって交流を続ける信頼できるパートナーです。",
        "世界の舞台で培った経験とブラジルサッカー界のネットワークを生かし、留学生のプレーに関する助言だけでなく、今後の進路やクラブ選択など、選手一人ひとりのキャリア形成についても相談・サポートを行います。",
      ],
      imageAlt: "ウェリントン・モンテイロ（インテルナシオナル在籍時）",
    },
  ],
};

const en: StaffCopy = {
  eyebrow: "STAFF",
  title: "Staff",
  pageTitle: "Staff",
  lead: "The representative, the study-abroad coordinator, and a local advisor.",
  viewProfile: "View profile",
  closeProfile: "Close",
  careerLabel: "Career",
  homeLink: "Staff page",
  newTab: "Opens in a new tab",
  metaDescription:
    "Para Sonho staff: representative Kevin Matsunaga, study-abroad coordinator Hiroki Shimizu, and special advisor Wellington Monteiro.",
  members: [
    {
      id: "kevin",
      name: "Kevin Matsunaga",
      reading: "松永 ケビン",
      role: "Representative",
      catch: "Daily life and paperwork in Brazil, in Japanese and Portuguese.",
      highlights: ["Japanese & Portuguese", "Football & futsal, 15 years", "Atibaia", "Santos Academy"],
      career: ["Mario Futsal", "Santos Academy JAPAN", "All-Japan Youth (U-18) futsal tournament", "Atibaia"],
      profile: ["He uses what he learned in football and futsal from the player's side."],
      imageAlt: "Kevin Matsunaga, representative",
    },
    {
      id: "hiroki",
      name: "Hiroki Shimizu",
      reading: "清水 裕基",
      role: "Study-abroad coordinator / football support",
      catch: "Playing experience at clubs in Brazil, shaped into each player's plan.",
      highlights: ["Football, 13 years", "Santos FC U-17", "Lajeadense", "C.E. União"],
      career: [
        "Kanagawa prefectural training center",
        "Selected for the Japan U-18 society squad",
        "Santos FC U-17 trainee",
        "Lajeadense",
        "C.E. União",
      ],
      profile: [
        "He uses his playing experience in Japan and at clubs in Brazil to coordinate a study-abroad plan for each player.",
      ],
      imageAlt: "Hiroki Shimizu, study-abroad coordinator",
      externalLabel: "Personal training site",
    },
    {
      id: "wellington",
      name: "Wellington Monteiro",
      reading: "ウェリントン・モンテイロ",
      role: "Special advisor",
      catch: "Former professional and coach. Advice on play, next steps, and club choice.",
      highlights: ["Former pro and coach", "Internacional", "Libertadores winner", "CBF Licença B"],
      career: [
        "CR Vasco da Gama",
        "SC Internacional",
        "Fluminense FC",
        "2006 Copa Libertadores winner",
        "2006 FIFA Club World Cup winner",
        "Coaching licence, CBF Academy Licença B",
      ],
      profile: [
        "A former Brazilian professional and coach. He played for Vasco da Gama, Internacional, and Fluminense, and in 2006 won the Copa Libertadores and the FIFA Club World Cup with Internacional.",
        "He played on the same team as Para Sonho's Hiroki Shimizu and has stayed in touch since.",
        "He uses that experience, and his network in Brazilian football, for advice on playing, the next step, and choosing a club.",
      ],
      imageAlt: "Wellington Monteiro, during his time at Internacional",
    },
  ],
};

const pt: StaffCopy = {
  eyebrow: "STAFF",
  title: "Equipe",
  pageTitle: "Equipe",
  lead: "O representante, o coordenador de intercâmbio e um assessor local.",
  viewProfile: "Ver perfil",
  closeProfile: "Fechar",
  careerLabel: "Trajetória",
  homeLink: "Página da equipe",
  newTab: "Abre em uma nova aba",
  metaDescription:
    "Equipe do Para Sonho: representante Kevin Matsunaga, coordenador de intercâmbio Hiroki Shimizu e assessor especial Wellington Monteiro.",
  members: [
    {
      id: "kevin",
      name: "Kevin Matsunaga",
      reading: "松永 ケビン",
      role: "Representante",
      catch: "Vida local e trâmites no Brasil, em japonês e português.",
      highlights: ["Japonês e português", "Futebol e futsal, 15 anos", "Atibaia", "Santos Academy"],
      career: ["Mario Futsal", "Santos Academy JAPAN", "Campeonato Japonês de Futsal sub-18", "Atibaia"],
      profile: ["Usa o que aprendeu no futebol e no futsal, do lado de quem joga."],
      imageAlt: "Kevin Matsunaga, representante",
    },
    {
      id: "hiroki",
      name: "Hiroki Shimizu",
      reading: "清水 裕基",
      role: "Coordenador de intercâmbio / apoio no futebol",
      catch: "A experiência de jogo em clubes no Brasil entra no plano de cada jogador.",
      highlights: ["Futebol, 13 anos", "Santos FC sub-17", "Lajeadense", "C.E. União"],
      career: [
        "Centro de treinamento de Kanagawa",
        "Convocado para a seleção japonesa de futebol society sub-18",
        "Praticante do Santos FC sub-17",
        "Lajeadense",
        "C.E. União",
      ],
      profile: [
        "Usa a experiência de jogo no Japão e em clubes no Brasil para coordenar um intercâmbio que caiba em cada jogador.",
      ],
      imageAlt: "Hiroki Shimizu, coordenador de intercâmbio",
      externalLabel: "Site de treino personalizado",
    },
    {
      id: "wellington",
      name: "Wellington Monteiro",
      reading: "ウェリントン・モンテイロ",
      role: "Assessor especial",
      catch: "Ex-jogador profissional e treinador. Conversa sobre o jogo, o caminho e o clube.",
      highlights: ["Ex-profissional e treinador", "Internacional", "Libertadores 2006", "CBF Licença B"],
      career: [
        "CR Vasco da Gama",
        "SC Internacional",
        "Fluminense FC",
        "Campeão da Copa Libertadores de 2006",
        "Campeão do Mundial de Clubes da FIFA de 2006",
        "Licença de treinador, CBF Academy Licença B",
      ],
      profile: [
        "Ex-jogador profissional brasileiro e treinador. Atuou no Vasco da Gama, no Internacional e no Fluminense e, em 2006, pelo Internacional, conquistou a Copa Libertadores e o Mundial de Clubes da FIFA.",
        "Jogou no mesmo time que Hiroki Shimizu, do Para Sonho, e os dois seguem em contato desde então.",
        "Usa essa experiência e a rede no futebol brasileiro para orientar o jogo, o próximo passo e a escolha do clube.",
      ],
      imageAlt: "Wellington Monteiro, na época do Internacional",
    },
  ],
};

export function staffCopy(locale: Locale | string): StaffCopy {
  if (locale === "ja") return ja;
  if (locale === "pt") return pt;
  return en;
}

export const staffExternalHref = partnerLinks.shimizu.href;

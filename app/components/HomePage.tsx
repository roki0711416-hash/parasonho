"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import LineIcon from "./LineIcon";
import { LINE_URL } from "../lib/contact";
import { homeMedia } from "../lib/home-media";
import { GUIDE_PDF_PATH } from "../lib/site";
import { CLUBS_PUBLISHED } from "../lib/clubs";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

export default function HomePage() {
  const { locale, dict } = useI18n();
  const lp = (path = "") => localePath(locale, path);
  const ja = locale === "ja";
  const hero = dict.home.landing.hero;

  const steps = ja
    ? [
        { title: "相談", body: "LINEかフォーム。無料です。" },
        { title: "提案", body: "期間とクラブを、一人ずつ出します。" },
        { title: "現地", body: "練習と生活を、現地で支えます。" },
        { title: "帰国", body: "戻ったあとも、相談できます。" },
      ]
    : [
        { title: "Talk", body: "LINE or the form. It is free." },
        { title: "Plan", body: "We suggest a length of stay and a club." },
        { title: "In Brazil", body: "Training and daily life, with local staff." },
        { title: "Home", body: "You can still ask us after you return." },
      ];

  const links = [
    { href: lp("/service"), label: ja ? "サービス内容" : dict.common.nav.service, note: ja ? "練習、生活、通訳" : "Training, daily life, interpreting" },
    { href: lp("/flow"), label: ja ? "流れ" : dict.common.nav.plans, note: ja ? "相談から帰国まで" : "From the first talk to coming home" },
    { href: lp("/about/staff"), label: ja ? "スタッフ" : dict.common.nav.staff, note: ja ? "代表の松永ケビンと、現地の人" : "Kevin Matsunaga and the local staff" },
    { href: lp("/pricing"), label: ja ? "費用について" : "Fees", note: ja ? "金額は個別のお見積もり" : "A quote for each player" },
    { href: lp("/faq"), label: ja ? "よくある質問" : dict.common.nav.faq, note: ja ? "未成年、言葉、費用の決まり方" : "Age, language, how fees are set" },
    ...(CLUBS_PUBLISHED
      ? [{ href: lp("/clubs"), label: ja ? "提携クラブ" : dict.common.nav.clubs, note: ja ? "APAFUT と Academia Paulo Miranda" : "APAFUT and Academia Paulo Miranda" }]
      : []),
    { href: lp("/about/company"), label: ja ? "運営者" : dict.common.nav.company, note: ja ? "個人事業、静岡県磐田市" : "Sole proprietorship in Iwata, Shizuoka" },
  ];

  return (
    <div className="ps-page min-h-screen">
      <SiteHeader />
      <main id="top">
        <section>
          <div className="relative aspect-[16/9] max-h-72 w-full overflow-hidden bg-[#1b3d2f] sm:max-h-96">
            <Image
              src={homeMedia.hero.src}
              alt={hero.imageAlt}
              fill
              priority
              sizes="100vw"
              className={`object-cover ${homeMedia.hero.className}`}
            />
          </div>
          <div className="ps-container py-8 sm:py-12">
            <p className="text-sm text-[#5c564c]">{ja ? "ブラジルでのサッカー留学" : "Football in Brazil"}</p>
            <h1 className="mt-3 text-[1.7rem] leading-[1.45] sm:text-[2.5rem]">
              {ja ? (
                <>
                  ブラジルでサッカーを
                  <br />
                  続ける人の窓口です。
                </>
              ) : (
                "A local contact for playing football in Brazil."
              )}
            </h1>
            <p className="mt-4 max-w-[34rem]">{ja ? "選手本人と、送り出すご家族へ。" : "For players, and for the families sending them."}</p>
            <p className="mt-2 max-w-[34rem]">
              {ja
                ? "提携クラブでの練習、暮らしの立ち上げ、日本語とポルトガル語の通訳を手配します。運営は静岡県磐田市の個人事業、代表は松永ケビンです。"
                : "We arrange club training, help settling in, and Japanese–Portuguese interpreting. Para Sonho is a sole proprietorship in Iwata, Shizuoka. Kevin Matsunaga is the representative."}
            </p>
            <div className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <a href={GUIDE_PDF_PATH} className="ps-action ps-action-ink">
                {dict.common.cta.materials}
              </a>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="ps-action ps-action-line">
                <LineIcon className="h-5 w-5" />
                {dict.common.cta.lineFree}
              </a>
            </div>
            <p className="mt-4">
              <Link href={lp("/contact")} className="underline decoration-[#c8962e] underline-offset-4">
                {ja ? "フォームで相談する" : dict.common.cta.formInquiry}
              </Link>
            </p>
          </div>
        </section>

        <section className="border-t border-[#d9d1c3]">
          <div className="ps-container py-8 sm:py-12">
            <h2 className="text-[1.5rem] sm:text-[1.85rem]">{ja ? "進み方は、この四つです。" : "Four steps."}</h2>
            <ol className="mt-5 max-w-[34rem] border-t border-[#d9d1c3]">
              {steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-[#d9d1c3] py-3">
                  <span className="text-[#1b3d2f]">{index + 1}</span>
                  <p>
                    <span className="font-bold">{step.title}</span>
                    <span className="text-[#3d3832]"> — {step.body}</span>
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-4">
              <Link href={lp("/flow")} className="underline decoration-[#c8962e] underline-offset-4">
                {ja ? "流れの詳細" : "The full sequence"}
              </Link>
            </p>
          </div>
        </section>

        <section className="border-t border-[#d9d1c3]">
          <div className="ps-container py-8 sm:py-12">
            <h2 className="text-[1.5rem] sm:text-[1.85rem]">{ja ? "くわしくは、各ページで。" : "More on each page."}</h2>
            <ul className="mt-4 max-w-[34rem] border-t border-[#d9d1c3]">
              {links.map((item) => (
                <li key={item.href} className="border-b border-[#d9d1c3]">
                  <Link href={item.href} className="flex min-h-14 items-baseline justify-between gap-4 py-3">
                    <span className="text-lg">{item.label}</span>
                    <span className="text-right text-sm text-[#5c564c]">{item.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

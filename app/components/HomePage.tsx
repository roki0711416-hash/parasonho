"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import LineIcon from "./LineIcon";
import { LINE_URL } from "../lib/contact";
import { clubs } from "../lib/clubs";
import { homeMedia } from "../lib/home-media";
import { GUIDE_PDF_PATH, LINE_QR_PATH } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

const REASONS = [
  {
    n: "01",
    color: "#009C3B",
    image: homeMedia.staff.kevin.src,
    imageClass: homeMedia.staff.kevin.className,
  },
  {
    n: "02",
    color: "#0B4F9C",
    image: homeMedia.strengths.matches.src,
    imageClass: homeMedia.strengths.matches.className,
  },
  {
    n: "03",
    color: "#22A86B",
    image: homeMedia.staff.hiroki.src,
    imageClass: homeMedia.staff.hiroki.className,
  },
] as const;

export default function HomePage() {
  const { locale, dict } = useI18n();
  const ja = locale === "ja";
  const lp = (path = "") => localePath(locale, path);
  const [openReason, setOpenReason] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const fv = document.getElementById("fv");
      const contact = document.getElementById("contact");
      const fvH = fv?.offsetHeight ?? 720;
      const past = window.scrollY > fvH * 0.8;
      let contactVisible = false;
      if (contact) {
        const rect = contact.getBoundingClientRect();
        contactVisible = rect.top < window.innerHeight * 0.85 && rect.bottom > 80;
      }
      setShowSticky(past && !contactVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const t = ja
    ? {
        catch1: "ブラジルで、",
        catch2: "本気のサッカー留学を。",
        catchLead: "提携クラブでの練習と、現地の生活を支えます。",
        badges: ["日本語と\nポルトガル語", "短期〜長期\nまで個別", "保護者へ\n状況共有"],
        band: "期間もクラブも、決まっていなくて大丈夫です。",
        ctaKicker: "＼ LINEで気軽に！ ／",
        ctaRest: "で相談する",
        reassure: "無理な勧誘は一切いたしませんので、ご安心ください。",
        bubble: "あなたに合うブラジル留学プランを",
        consultTitle: "無料相談でわかること",
        boxes: [
          { title: "期間・目的に合うプラン", body: "短期から長期まで、目標を聞いて一人ずつ提案します。" },
          { title: "クラブと滞在のイメージ", body: "提携クラブと、現地での生活の立ち上げを案内します。" },
          { title: "費用の決まり方", body: "金額の掲載はありません。内訳は個別見積もりです。" },
        ],
        aboutKicker: "新しい留学のかたち",
        aboutTitle: "Para Sonhoとは？",
        aboutLead: "渡航前から帰国後まで、練習・生活・通訳の窓口になります。",
        solo: "個人での手配",
        ours: "Para Sonho",
        phases: [
          {
            phase: "渡航前",
            solo: "クラブ、住まい、手続きを自分で探す。",
            ours: "練習先の調整と、ビザ・航空券・持ち物の手続きを手伝います。",
          },
          {
            phase: "現地",
            solo: "言葉と生活を、自分で回す。",
            ours: "生活の立ち上げ、通訳、空港からの移動、滞在中の相談を現地で支えます。",
          },
          {
            phase: "帰国後",
            solo: "現地との連絡は、自分で続ける。",
            ours: "帰国後のプレーや、次の渡航についても相談できます。",
          },
        ],
        whyLead: "選ばれる理由は、この3つです。",
        whyTitle: "3つの理由",
        reasons: [
          {
            title: "日本語とポルトガル語",
            heading: "代表の松永ケビンが、現地で対応します。",
            body: "生活と手続きを、日本語とポルトガル語で担当します。サッカー・フットサル歴は15年です。",
          },
          {
            title: "一人ずつプランを提案",
            heading: "決まりきったコースはありません。",
            body: "目標と期間を聞いて、クラブの候補を含めて提案します。費用は個別見積もりで、金額はサイトに載せていません。",
          },
          {
            title: "保護者の方にも連絡",
            heading: "日本にいるご家族にも、様子が届きます。",
            body: "到着の連絡、滞在中の様子、急なときの連絡を共有します。清水裕基は留学コーディネーター / サッカーサポートです。代表ではありません。",
          },
        ],
        stepsTitle: "渡航までの4ステップ",
        steps: [
          { title: "相談", body: "LINEかフォーム。無料です。" },
          { title: "提案", body: "期間とクラブを、一人ずつ出します。" },
          { title: "現地", body: "練習と生活を、現地で支えます。" },
          { title: "帰国", body: "戻ったあとも、相談できます。" },
        ],
        staffTitle: "スタッフ",
        staffLead: "代表は松永ケビンです。清水裕基は留学コーディネーター / サッカーサポートです。",
        staff: [
          { name: "松永 ケビン", role: "代表", note: "日本語・ポルトガル語。サッカー・フットサル歴15年。", image: homeMedia.staff.kevin.src },
          { name: "清水 裕基", role: "留学コーディネーター / サッカーサポート", note: "サッカー歴13年。留学の調整を担当します。", image: homeMedia.staff.hiroki.src },
        ],
        clubsTitle: "提携クラブ",
        more: "詳しく見る",
        contactTitle: "まずは、無料で話を聞かせてください。",
        contactLead: "LINE、資料PDF、フォームのどれからでも大丈夫です。",
        formLink: "フォームで相談する",
        faqTitle: "よくある質問",
        closeTitle: "ブラジルでサッカーを続ける人の窓口です。",
        closeLead: "運営は静岡県磐田市の個人事業、代表は松永ケビンです。",
      }
    : {
        catch1: "Football in Brazil,",
        catch2: "with people on the ground.",
        catchLead: "Club training, daily life, and interpreting.",
        badges: ["Japanese &\nPortuguese", "Short to\nlong stays", "Updates\nfor parents"],
        band: "You do not need a club or dates yet.",
        ctaKicker: "Start on LINE",
        ctaRest: " consultation",
        reassure: "There is no hard sell.",
        bubble: "A plan that fits this player",
        consultTitle: "What a free talk covers",
        boxes: [
          { title: "Length and purpose", body: "We suggest a plan for that player, from a short stay to a long one." },
          { title: "Club and daily life", body: "Partner clubs, and help settling in." },
          { title: "How fees are set", body: "No prices on the site. Each quote is individual." },
        ],
        aboutKicker: "What we do",
        aboutTitle: "What is Para Sonho?",
        aboutLead: "A contact for training, daily life, and interpreting, from before the trip until after the return.",
        solo: "Arranging it yourself",
        ours: "Para Sonho",
        phases: [
          {
            phase: "Before",
            solo: "You find the club, housing, and paperwork yourself.",
            ours: "We help arrange training and the visa, flights, and packing.",
          },
          {
            phase: "In Brazil",
            solo: "Language and daily life are on you.",
            ours: "Settling in, interpreting, the airport transfer, and someone to ask while you stay.",
          },
          {
            phase: "After",
            solo: "You keep in touch with Brazil yourself.",
            ours: "You can still ask us about playing at home, or the next trip.",
          },
        ],
        whyLead: "Three reasons families write to us.",
        whyTitle: "3 reasons",
        reasons: [
          {
            title: "Japanese and Portuguese",
            heading: "Kevin Matsunaga, the representative, handles Brazil in both languages.",
            body: "Daily life and paperwork. 15 years in football and futsal.",
          },
          {
            title: "A plan for each player",
            heading: "There is no single package.",
            body: "We ask about the goal and the length of stay, then suggest a club. Fees are quoted individually. No amounts are listed here.",
          },
          {
            title: "Parents stay in the loop",
            heading: "Families in Japan hear how it is going.",
            body: "Arrival, updates during the stay, and a contact if something urgent happens. Hiroki Shimizu is the study coordinator and football support. He is not the representative.",
          },
        ],
        stepsTitle: "Four steps",
        steps: [
          { title: "Talk", body: "LINE or the form. It is free." },
          { title: "Plan", body: "A length of stay and a club, for that player." },
          { title: "In Brazil", body: "Training and daily life, with local staff." },
          { title: "Home", body: "You can still ask us after you return." },
        ],
        staffTitle: "Staff",
        staffLead: "Kevin Matsunaga is the representative. Hiroki Shimizu is the study coordinator and football support.",
        staff: [
          { name: "Kevin Matsunaga", role: "Representative", note: "Japanese and Portuguese. 15 years in football and futsal.", image: homeMedia.staff.kevin.src },
          { name: "Hiroki Shimizu", role: "Study coordinator / football support", note: "13 years in football. He coordinates the stay.", image: homeMedia.staff.hiroki.src },
        ],
        clubsTitle: "Partner clubs",
        more: "Read more",
        contactTitle: "Start with a free conversation.",
        contactLead: "LINE, the PDF, or the form.",
        formLink: "Use the form",
        faqTitle: "Questions",
        closeTitle: "A local contact for playing football in Brazil.",
        closeLead: "A sole proprietorship in Iwata, Shizuoka. Kevin Matsunaga is the representative.",
      };

  return (
    <div className="min-h-screen bg-white text-[#333333]">
      <SiteHeader />
      <main>
        <section id="fv">
          <div className="relative h-[300px] overflow-hidden bg-[#007A33] sm:h-[380px]">
            <Image
              src={homeMedia.hero.src}
              alt={dict.home.landing.hero.imageAlt}
              fill
              priority
              sizes="100vw"
              className={`object-cover ${homeMedia.hero.className}`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/30" />
            <div className="absolute inset-x-4 top-5 sm:inset-x-0 sm:top-10">
              <div className="mx-auto max-w-lg rounded-[28px] bg-white/95 px-5 py-5 text-center shadow-[0_10px_30px_rgba(0,60,30,0.12)] sm:px-8 sm:py-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/parasonho-logo.png?v=2" alt="" className="mx-auto h-auto w-[140px]" />
                <h1 className="mt-3 text-[1.55rem] font-extrabold leading-snug text-[#2B2B2B] sm:text-[2rem]">
                  {t.catch1}
                  <br />
                  {t.catch2}
                </h1>
                <p className="mt-2 text-sm font-medium text-[#333333] sm:text-base">{t.catchLead}</p>
              </div>
            </div>
          </div>

          <ul className="relative z-10 mx-auto -mt-9 flex max-w-3xl justify-center gap-2 px-3 sm:gap-4">
            {t.badges.map((badge) => (
              <li
                key={badge}
                className="flex h-[108px] w-[108px] flex-col items-center justify-center overflow-hidden rounded-full border-[3px] border-[#D9A525] bg-white px-2 text-center text-[11px] font-extrabold leading-[1.25] tracking-normal text-[#2B2B2B] shadow-sm sm:h-[124px] sm:w-[124px] sm:text-[13px]"
              >
                {badge.split("\n").map((line) => (
                  <span key={line} className="block tracking-normal">
                    {line}
                  </span>
                ))}
              </li>
            ))}
          </ul>

          <div className="mt-4 bg-[#009C3B] px-4 py-4 text-center text-white sm:py-5">
            <p className="text-sm font-bold sm:text-base">{t.band}</p>
            <a
              href="#contact"
              className="mx-auto mt-3 flex w-full max-w-md flex-col items-center justify-center rounded-full border-2 border-white bg-[#FF9430] px-6 py-3 text-white shadow-sm"
            >
              <span className="text-xs font-bold">{t.ctaKicker}</span>
              <span className="text-lg font-extrabold leading-tight">
                {ja ? "まずは" : "A "}
                <span className="text-[#FFDF00]">{ja ? "無料" : "free"}</span>
                {t.ctaRest}
                <span aria-hidden="true"> ›</span>
              </span>
            </a>
            <p className="mt-2 text-xs text-white/95">{t.reassure}</p>
          </div>
        </section>

        <section className="bg-[#F2FBF5] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="relative mx-auto max-w-xl rounded-full bg-[#22A86B] px-6 py-4 text-center text-lg font-extrabold text-white sm:text-xl">
              {t.bubble}
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-x-[10px] border-t-[12px] border-x-transparent border-t-[#22A86B]" />
            </div>
            <div className="mt-8 rounded-[28px] border border-[#d5e6dc] bg-white px-5 py-7 shadow-sm sm:px-8">
              <h2 className="text-center text-2xl text-[#2B2B2B]">{t.consultTitle}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {t.boxes.map((box) => (
                  <li key={box.title} className="rounded-2xl border-2 border-[#009C3B] px-4 py-4">
                    <p className="font-extrabold text-[#007A33]">{box.title}</p>
                    <p className="mt-2 text-sm">{box.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center">
                <a href={GUIDE_PDF_PATH} className="ps-action ps-action-ink">
                  {dict.common.cta.materials}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white pt-4">
          <div className="mx-auto max-w-4xl px-4">
            <div className="rounded-t-[2.5rem] bg-[#009C3B] px-6 py-8 text-center text-white">
              <p className="text-sm font-bold tracking-wide">{t.aboutKicker}</p>
              <h2 className="mt-2 text-3xl text-white">{t.aboutTitle}</h2>
            </div>
            <div className="border border-t-0 border-[#d5e6dc] px-4 py-6 sm:px-8">
              <p className="text-center">{t.aboutLead}</p>
              <div className="mt-6 grid gap-4">
                {t.phases.map((row) => (
                  <article key={row.phase} className="overflow-hidden rounded-2xl border border-[#d5e6dc]">
                    <h3 className="bg-[#F2FBF5] px-4 py-2 text-sm font-extrabold text-[#007A33]">{row.phase}</h3>
                    <div className="grid sm:grid-cols-2">
                      <div className="border-b border-[#d5e6dc] p-4 sm:border-b-0 sm:border-r">
                        <p className="text-xs font-bold text-[#5c6560]">{t.solo}</p>
                        <p className="mt-1">{row.solo}</p>
                      </div>
                      <div className="bg-[#F2FBF5] p-4">
                        <p className="text-xs font-extrabold text-[#009C3B]">{t.ours}</p>
                        <p className="mt-1">{row.ours}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-6 text-center">
                <Link href={lp("/service")} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
                  {t.more}
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-14">
          <div className="mx-auto max-w-3xl">
            <div className="border-2 border-[#0B4F9C] px-4 py-6 text-center outline outline-2 outline-offset-4 outline-[#0B4F9C]">
              <p className="text-lg font-extrabold">
                <span className="ps-marker">{t.whyLead}</span>
              </p>
              <h2 className="mt-3 text-4xl text-[#2B2B2B] sm:text-5xl">{t.whyTitle}</h2>
            </div>
            <ul className="mt-8 space-y-3">
              {t.reasons.map((reason, index) => {
                const meta = REASONS[index];
                const open = openReason === index;
                return (
                  <li key={reason.title}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenReason(open ? null : index)}
                      className="flex w-full items-center gap-3 rounded-2xl px-4 py-4 text-left text-white"
                      style={{ background: meta.color }}
                    >
                      <span className="ps-num w-12 shrink-0 text-3xl font-extrabold leading-none">{meta.n}</span>
                      <span className="flex-1 text-base font-extrabold sm:text-lg">{reason.title}</span>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/25 text-xl" aria-hidden="true">
                        {open ? "−" : "+"}
                      </span>
                    </button>
                    {open ? (
                      <div className="mt-2 grid gap-4 rounded-2xl border border-[#d5e6dc] bg-white p-4 sm:grid-cols-[9rem_1fr]">
                        <div className="relative h-36 overflow-hidden rounded-xl bg-[#F2FBF5]">
                          <Image src={meta.image} alt="" fill sizes="160px" className={`object-cover ${meta.imageClass}`} />
                        </div>
                        <div>
                          <h3 className="text-lg">
                            <span className="ps-marker">{reason.heading}</span>
                          </h3>
                          <p className="mt-2">{reason.body}</p>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="bg-[#F2FBF5] px-4 py-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-2xl">{t.stepsTitle}</h2>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.map((step, index) => (
                <li key={step.title} className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="ps-num text-3xl font-extrabold text-[#009C3B]">{index + 1}</p>
                  <h3 className="mt-1 text-lg">{step.title}</h3>
                  <p className="mt-1 text-sm">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-center">
              <Link href={lp("/flow")} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
                {t.more}
              </Link>
            </p>

            <h2 className="mt-12 text-center text-2xl">{t.staffTitle}</h2>
            <p className="mx-auto mt-2 max-w-xl text-center">{t.staffLead}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.staff.map((person) => (
                <li key={person.name} className="grid grid-cols-[5.5rem_1fr] gap-4 rounded-2xl bg-white p-4">
                  <div className="relative h-24 overflow-hidden rounded-xl bg-[#e7f3ec]">
                    <Image src={person.image} alt="" fill sizes="96px" className="object-cover object-[center_18%]" />
                  </div>
                  <div>
                    <h3 className="text-lg">{person.name}</h3>
                    <p className="text-sm font-bold text-[#007A33]">{person.role}</p>
                    <p className="mt-1 text-sm">{person.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-center">
              <Link href={lp("/about/staff")} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
                {t.more}
              </Link>
            </p>

            <h2 className="mt-12 text-center text-2xl">{t.clubsTitle}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {clubs.map((club) => (
                <li key={club.slug} className="overflow-hidden rounded-2xl bg-white">
                  <div className="relative h-40">
                    <Image src={club.coverImage} alt={club.name} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg">{club.name}</h3>
                    <p className="mt-1 text-sm">{club.location}</p>
                    <p className="text-sm">{club.ages}</p>
                    <Link href={lp(`/clubs/${club.slug}`)} className="mt-2 inline-flex font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
                      {t.more}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-center text-sm">
              <Link href={lp("/pricing")} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
                {ja ? "費用について" : "How fees are set"}
              </Link>
            </p>
          </div>
        </section>

        <section id="contact" className="scroll-mt-16 bg-white px-4 py-14">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl">{t.contactTitle}</h2>
            <p className="mt-2">{t.contactLead}</p>
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="ps-action ps-action-line mt-6 w-full text-lg">
              <LineIcon className="h-6 w-6" />
              {dict.common.cta.lineFree}
            </a>
            <p className="mt-2 text-sm text-[#5c6560]">{dict.common.cta.lineId}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LINE_QR_PATH}
              alt={ja ? "公式LINEのQRコード" : "Official LINE QR code"}
              width={160}
              height={160}
              className="mx-auto mt-4 h-40 w-40 border border-[#d5e6dc] bg-white p-1"
            />
            <div className="mt-6 flex flex-col gap-3">
              <a href={GUIDE_PDF_PATH} className="ps-action ps-action-ink">
                {dict.common.cta.materials}
              </a>
              <Link href={lp("/contact")} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
                {t.formLink}
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#FFF9E6] px-4 py-14 pb-28">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl text-[#2B2B2B]">{t.faqTitle}</h2>
            <ul className="mt-6 space-y-3">
              {dict.home.faq.items.map((item, index) => {
                const open = openFaq === index;
                return (
                  <li key={item.q}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : index)}
                      className="flex w-full items-center gap-3 rounded-xl bg-[#009C3B] px-4 py-4 text-left text-white"
                    >
                      <span className="ps-num grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white/20 text-lg font-extrabold">Q</span>
                      <span className="flex-1 font-bold">{item.q}</span>
                      <span aria-hidden="true" className="text-xl">
                        {open ? "−" : "+"}
                      </span>
                    </button>
                    {open ? <p className="mt-2 rounded-xl bg-white px-4 py-4 text-[#333333]">{item.a}</p> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#007A33] text-white">
          <Image src={homeMedia.final.src} alt="" fill sizes="100vw" className={`object-cover opacity-35 ${homeMedia.final.className}`} />
          <div className="relative px-4 py-14 text-center">
            <h2 className="mx-auto max-w-xl text-2xl text-white sm:text-3xl">{t.closeTitle}</h2>
            <p className="mx-auto mt-3 max-w-lg text-white">{t.closeLead}</p>
            <a href="#contact" className="ps-action ps-action-ink mt-6">
              {ja ? "まずは" : "A "}
              <span className="text-[#FFDF00]">{ja ? "無料" : "free"}</span>
              {t.ctaRest}
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />

      <a
        href="#contact"
        className={`fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-md flex-col items-center rounded-full border-2 border-white bg-[#FF9430] px-5 py-2.5 text-white shadow-lg transition-transform duration-300 sm:inset-x-auto sm:right-4 sm:mx-0 ${
          showSticky ? "translate-y-0" : "pointer-events-none translate-y-[140%]"
        }`}
      >
        <span className="text-[11px] font-bold">{t.ctaKicker}</span>
        <span className="text-base font-extrabold">
          {ja ? "まずは" : "A "}
          <span className="text-[#FFDF00]">{ja ? "無料" : "free"}</span>
          {t.ctaRest} ›
        </span>
      </a>
    </div>
  );
}

import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import { isLocale, type Locale } from "../../lib/i18n/config";
import { pageMetadata } from "../../lib/i18n/metadata";
import { CONTACT_EMAIL } from "../../lib/site";

type PrivacyCopy = {
  title: string;
  description: string;
  lead: string;
  collected: string;
  operator: string;
};

const ja: PrivacyCopy = {
  title: "プライバシー",
  description: "相談フォームで受け取る内容と、その使いみちです。運営は静岡県磐田市の個人事業、代表は松永ケビンです。",
  lead: "相談フォームで受け取る内容と、その使いみちだけを書いています。",
  collected: "相談フォームでは、お名前、メールアドレス、希望期間、相談内容を受け取ります。受け取った内容は、相談への返信だけに使います。",
  operator: "運営は個人事業、代表は松永ケビン、所在地は静岡県磐田市です。",
};

const en: PrivacyCopy = {
  title: "Privacy",
  description: "What the consultation form collects, and that it is used only to reply.",
  lead: "What the consultation form collects, and how it is used.",
  collected:
    "The form asks for a name, email address, preferred length of stay, and a message. We use that only to reply.",
  operator: "Para Sonho is a sole proprietorship in Iwata, Shizuoka. Kevin Matsunaga is the representative.",
};

const pt: PrivacyCopy = {
  title: "Privacidade",
  description: "O que o formulário de consulta recebe, e que isso serve só para responder.",
  lead: "O que o formulário de consulta recebe e como isso é usado.",
  collected:
    "O formulário pede nome, e-mail, período desejado e a mensagem. Usamos isso só para responder à consulta.",
  operator: "O Para Sonho é um negócio individual em Iwata, Shizuoka. O representante é Kevin Matsunaga.",
};

function privacyCopy(locale: Locale): PrivacyCopy {
  if (locale === "ja") return ja;
  if (locale === "pt") return pt;
  return en;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = privacyCopy(locale);
  return pageMetadata(locale, "/privacy", copy.title, copy.description);
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const copy = privacyCopy(isLocale(locale) ? locale : "ja");

  return (
    <PageShell title={copy.title} lead={copy.lead}>
      <div className="space-y-4 border-t border-[#d5e6dc] pt-6">
        <p>{copy.collected}</p>
        <p>{copy.operator}</p>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </PageShell>
  );
}

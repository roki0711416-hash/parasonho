import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import { isLocale } from "../../lib/i18n/config";
import { pageMetadata } from "../../lib/i18n/metadata";
import { CONTACT_EMAIL } from "../../lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ja = locale === "ja";
  return pageMetadata(
    locale,
    "/privacy",
    ja ? "プライバシー" : "Privacy",
    ja
      ? "相談フォームで受け取る内容と、その使いみちです。運営は静岡県磐田市の個人事業、代表は松永ケビンです。"
      : "What the consultation form collects, and that it is used only to reply.",
  );
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const ja = !isLocale(locale) || locale === "ja";

  return (
    <PageShell
      title={ja ? "プライバシー" : "Privacy"}
      lead={
        ja
          ? "相談フォームで受け取る内容と、その使いみちだけを書いています。"
          : "What the consultation form collects, and how it is used."
      }
    >
      <div className="space-y-4 border-t border-[#d5e6dc] pt-6">
        <p>
          {ja
            ? "相談フォームでは、お名前、メールアドレス、希望期間、相談内容を受け取ります。受け取った内容は、相談への返信だけに使います。"
            : "The form asks for a name, email address, preferred length of stay, and a message. We use that only to reply."}
        </p>
        <p>
          {ja
            ? "運営は個人事業、代表は松永ケビン、所在地は静岡県磐田市です。"
            : "Para Sonho is a sole proprietorship in Iwata, Shizuoka. Kevin Matsunaga is the representative."}
        </p>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </PageShell>
  );
}

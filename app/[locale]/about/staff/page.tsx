import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { isLocale } from "../../../lib/i18n/config";
import { pageMetadata } from "../../../lib/i18n/metadata";
import { staffCopy } from "../../../lib/staff-copy";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = staffCopy(locale);
  return pageMetadata(locale, "/about/staff", copy.metaTitle, copy.metaDescription);
}

export default async function StaffPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const copy = staffCopy(isLocale(locale) ? locale : "ja");

  return (
    <>
      <h1 className="ps-heading">{copy.title}</h1>
      <p className="ps-lead mt-3">{copy.lead}</p>

      <div className="mt-8 border-t border-[#d5e6dc]">
        {copy.staff.map((s) => (
          <article key={s.name} className="grid gap-4 border-b border-[#d5e6dc] py-8 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
            <div className="relative h-28 w-28 overflow-hidden bg-[#e7f3ec]">
              {s.image ? (
                <Image
                  src={s.image}
                  alt={s.imageAlt ?? s.name}
                  fill
                  sizes="112px"
                  className={s.imageClassName ?? "object-cover object-center"}
                />
              ) : null}
            </div>
            <div>
              <p className="text-sm text-[#5c6560]">{s.furigana}</p>
              <h2 className="mt-1 text-2xl">{s.name}</h2>
              {s.nameEn && s.nameEn !== s.name ? <p className="text-sm text-[#5c6560]">{s.nameEn}</p> : null}
              <p className="mt-1">{s.role}</p>
              {s.roleEn ? <p className="text-sm text-[#5c6560]">{s.roleEn}</p> : null}
              {s.badge || s.yearsLine ? <p className="mt-3 text-[#5c6560]">{s.badge ?? s.yearsLine}</p> : null}
              {s.career && s.career.length > 0 ? <p className="mt-2">{s.career.join(copy.listSep)}</p> : null}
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
                    <span className="sr-only">（{copy.newTab}）</span>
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

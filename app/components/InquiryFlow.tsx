"use client";

import Link from "next/link";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

const accents = ["#009C3B", "#0B4F9C", "#FFDF00", "#009C3B", "#0B4F9C"];

export default function InquiryFlow({
  eyebrow,
  title,
  lead,
  steps,
  hearingCta,
  hearingBadge,
  quoteNote,
  moreHref,
  moreLabel,
  embedded = false,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  steps: { title: string; body: string }[];
  hearingCta: string;
  hearingBadge: string;
  quoteNote: string;
  moreHref?: string;
  moreLabel?: string;
  embedded?: boolean;
}) {
  const { locale } = useI18n();
  const hearingHref = localePath(locale, "/hearing");
  const TitleTag = embedded ? "h2" : "h3";

  return (
    <div>
      {embedded ? null : (
        <div className="text-center">
          <p className="flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-8 rounded-full bg-[#009C3B]" />
            <span className="h-1.5 w-8 rounded-full bg-[#FFDF00]" />
            <span className="h-1.5 w-8 rounded-full bg-[#0B4F9C]" />
          </p>
          {eyebrow ? <p className="mt-3 text-sm font-extrabold tracking-wide text-[#0B4F9C]">{eyebrow}</p> : null}
          {title ? <h2 className="mt-2 text-2xl sm:text-3xl">{title}</h2> : null}
          {lead ? <p className="mx-auto mt-3 max-w-xl">{lead}</p> : null}
        </div>
      )}

      <ol className={`mx-auto max-w-3xl ${embedded ? "" : "mt-8"}`}>
        {steps.map((step, index) => {
          const number = String(index + 1).padStart(2, "0");
          const accent = accents[index] ?? "#009C3B";
          const onYellow = accent === "#FFDF00";
          const isHearing = index === 1;
          return (
            <li key={step.title} className="relative pb-4 last:pb-0">
              {index < steps.length - 1 ? (
                <span aria-hidden="true" className="absolute bottom-0 left-5 top-14 w-1 rounded-full bg-[#FFDF00] sm:left-[26px] sm:top-16" />
              ) : null}
              <div
                aria-hidden="true"
                className="ps-num absolute left-0 top-3 z-10 grid h-11 w-11 place-items-center rounded-2xl text-sm font-extrabold shadow-sm sm:h-14 sm:w-14 sm:text-lg"
                style={{ background: accent, color: onYellow ? "#2B2B2B" : "#ffffff" }}
              >
                {number}
              </div>
              <article className="ml-14 rounded-[24px] border border-[#d5e6dc] bg-white p-4 shadow-[0_10px_28px_rgba(0,122,51,0.06)] sm:ml-[4.5rem] sm:p-5">
                <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#007A33]">STEP {number}</p>
                {isHearing ? (
                  <p className="mt-2 inline-flex rounded-full bg-[#FFDF00] px-2.5 py-0.5 text-xs font-extrabold text-[#2B2B2B]">{hearingBadge}</p>
                ) : null}
                <TitleTag className="mt-1 text-base leading-snug sm:text-xl">{step.title}</TitleTag>
                <p className="mt-1 text-sm leading-relaxed sm:text-base">{step.body}</p>
                {isHearing ? (
                  <Link
                    href={hearingHref}
                    className="mt-3 inline-flex min-h-12 items-center justify-center rounded-full bg-[#009C3B] px-4 text-sm font-extrabold text-white"
                  >
                    {hearingCta}
                  </Link>
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>

      <div className="mx-auto mt-6 max-w-3xl rounded-[24px] border border-[#FFDF00] bg-[#FFF9E6] px-4 py-5 text-center sm:px-6">
        <p className="text-sm font-bold leading-relaxed text-[#2B2B2B] sm:text-base">{quoteNote}</p>
        <Link
          href={hearingHref}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0B4F9C] px-5 text-sm font-extrabold text-white sm:w-auto"
        >
          {hearingCta}
        </Link>
        {moreHref && moreLabel ? (
          <p className="mt-3">
            <Link href={moreHref} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
              {moreLabel}
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}

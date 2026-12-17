"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { staffCopy, staffExternalHref, type StaffMemberCopy } from "../lib/staff-copy";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

const media: Record<
  StaffMemberCopy["id"],
  { src: string; className: string; accent: string }
> = {
  kevin: {
    src: "/images/staff/kevin-matsunaga.jpg",
    className: "object-[center_12%]",
    accent: "#009C3B",
  },
  hiroki: {
    src: "/images/staff/hiroki-shimizu.jpg",
    className: "object-[center_22%]",
    accent: "#0B4F9C",
  },
  wellington: {
    src: "/images/staff/wellington-monteiro.jpg",
    className: "object-[62%_8%]",
    accent: "#009C3B",
  },
};

function StaffCard({
  member,
  index,
  nameTag: NameTag,
}: {
  member: StaffMemberCopy;
  index: number;
  nameTag: "h2" | "h3";
}) {
  const { locale } = useI18n();
  const copy = staffCopy(locale);
  const [open, setOpen] = useState(false);
  const panelId = `${useId()}-${member.id}`;

  useEffect(() => {
    if (!open) return;
    document.getElementById(panelId)?.scrollIntoView({ block: "nearest" });
  }, [open, panelId]);
  const photo = media[member.id];
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_44px_rgba(0,40,20,0.1)] ring-1 ring-[#d5e6dc]">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 z-10 w-1.5" style={{ background: photo.accent }} />
      <div className="relative aspect-[5/4] overflow-hidden bg-[#12382A] sm:aspect-[4/5]">
        <Image
          src={photo.src}
          alt={member.imageAlt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
          className={`object-cover ${photo.className}`}
        />
        <span
          aria-hidden="true"
          className="absolute -left-8 top-5 h-2 w-24 -rotate-[28deg]"
          style={{ background: index === 1 ? "#FFDF00" : photo.accent }}
        />
        <div className="absolute inset-x-0 bottom-0">
          <div className="bg-gradient-to-t from-black/70 to-transparent px-4 pb-6 pt-10">
            <p className="ps-num text-[2.4rem] font-extrabold leading-none text-white">{number}</p>
          </div>
          <svg viewBox="0 0 400 22" className="-mt-px block h-5 w-full text-white" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="0,22 400,5 400,22" fill="currentColor" />
          </svg>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
        <div className="flex-1">
          <p className="w-fit max-w-full rounded-full bg-[#FFDF00] px-3 py-1 text-left text-[12px] font-extrabold leading-snug text-[#1c1c1c]">
            {member.role}
          </p>
          {member.reading !== member.name ? (
            <p className="mt-3 text-[11px] font-bold tracking-[0.14em] text-[#5c6560]">{member.reading}</p>
          ) : null}
          <NameTag className="mt-1 text-[1.45rem] leading-tight text-[#1c1c1c]">{member.name}</NameTag>
          <p className="mt-2 text-sm leading-relaxed text-[#333333]">{member.catch}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {member.highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#009C3B]/25 bg-[#F2FBF5] px-2.5 py-1 text-[11px] font-bold leading-snug text-[#007A33] sm:text-xs"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-extrabold text-[#007A33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F9C]"
        >
          <span className="underline decoration-[#FFDF00] decoration-2 underline-offset-4">
            {open ? copy.closeProfile : copy.viewProfile}
          </span>
          <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>

        {open ? (
          <div id={panelId} className="mt-3 scroll-mb-28 border-t border-[#d5e6dc] pt-3">
            <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#0B4F9C]">{copy.careerLabel}</p>
            <ul className="mt-2 space-y-1.5">
              {member.career.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-snug text-[#333333]">
                  <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFDF00]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 space-y-2">
              {member.profile.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-[#333333]">
                  {paragraph}
                </p>
              ))}
            </div>
            {member.externalLabel ? (
              <p className="mt-3">
                <a
                  href={staffExternalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#007A33] underline decoration-[#FFDF00] decoration-2 underline-offset-4"
                >
                  {member.externalLabel}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only">（{copy.newTab}）</span>
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function StaffShowcase({ variant = "home" }: { variant?: "home" | "page" }) {
  const { locale } = useI18n();
  const copy = staffCopy(locale);
  const Title = variant === "page" ? "h1" : "h2";
  const title = variant === "page" ? copy.pageTitle : copy.title;
  const NameTag = variant === "page" ? "h2" : "h3";

  const body = (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="ps-num text-xs font-extrabold tracking-[0.22em] text-[#0B4F9C]">{copy.eyebrow}</p>
          <Title className="mt-2 text-[1.7rem] leading-tight text-[#1c1c1c] sm:text-4xl">
            <span className="ps-marker">{title}</span>
          </Title>
          <p className="mt-3 text-sm leading-relaxed text-[#333333] sm:text-base">{copy.lead}</p>
        </div>
        <p aria-hidden="true" className="ps-num hidden text-6xl font-extrabold leading-none text-[#009C3B]/20 sm:block">
          {String(copy.members.length).padStart(2, "0")}
        </p>
      </div>
      <div aria-hidden="true" className="mt-4 flex items-center gap-2">
        <span className="h-1 w-14 -skew-x-12 bg-[#FFDF00]" />
        <span className="h-1 w-8 -skew-x-12 bg-[#009C3B]" />
        <span className="h-1 w-4 -skew-x-12 bg-[#0B4F9C]" />
      </div>

      <ul className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {copy.members.map((member, index) => (
          <li key={member.id} className="min-w-0">
            <StaffCard member={member} index={index} nameTag={NameTag} />
          </li>
        ))}
      </ul>

      {variant === "home" ? (
        <p className="mt-6 text-center">
          <Link
            href={localePath(locale, "/about/staff")}
            className="inline-flex min-h-11 items-center font-extrabold text-[#007A33] underline decoration-[#FFDF00] decoration-2 underline-offset-4"
          >
            {copy.homeLink}
          </Link>
        </p>
      ) : null}
    </div>
  );

  if (variant === "page") return body;

  return (
    <section id="staff" className="relative scroll-mt-20 overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16">
      <div className="relative">{body}</div>
    </section>
  );
}

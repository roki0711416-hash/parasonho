"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, ChevronLeft } from "lucide-react";
import LineIcon from "./LineIcon";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import { LINE_URL } from "../lib/contact";
import {
  emptyHearingAnswers,
  formatHearingMessage,
  hearingCopy,
  type HearingAnswers,
  type HearingChoice,
} from "../lib/hearing";
import { useI18n } from "../lib/i18n/I18nProvider";
import { localePath } from "../lib/i18n/locale-path";

const STEPS = ["who", "name", "age", "soccer", "duration", "timing", "parent", "slot", "note"] as const;
type StepId = (typeof STEPS)[number];

const inputClass =
  "min-h-14 w-full rounded-2xl border-2 border-[#d5e6dc] bg-white px-4 text-base text-[#2B2B2B] outline-none placeholder:text-[#8a938e] focus:border-[#0B4F9C]";

function ChoiceButton({
  selected,
  children,
  onClick,
}: {
  selected: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 text-left text-base font-bold touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F9C] ${
        selected ? "border-[#009C3B] bg-[#009C3B] text-white" : "border-[#d5e6dc] bg-white text-[#2B2B2B]"
      }`}
    >
      <span>{children}</span>
      <span aria-hidden="true" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm ${selected ? "bg-white text-[#009C3B]" : "border border-[#d5e6dc]"}`}>
        {selected ? "✓" : ""}
      </span>
    </button>
  );
}

function ChoiceList({
  options,
  value,
  onChange,
}: {
  options: HearingChoice[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="grid gap-2.5">
      {options.map((option) => (
        <ChoiceButton key={option.id} selected={value === option.id} onClick={() => onChange(option.id)}>
          {option.label}
        </ChoiceButton>
      ))}
    </div>
  );
}

async function copyText(text: string, textarea: HTMLTextAreaElement | null): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to a selection the player can copy by hand.
  }
  if (!textarea) return false;
  textarea.focus();
  textarea.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  }
}

export default function HearingSheet() {
  const { locale, dict } = useI18n();
  const copy = hearingCopy(locale);
  const formId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previewRef = useRef<HTMLTextAreaElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const firstPaint = useRef(true);
  const [stepIndex, setStepIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<HearingAnswers>(emptyHearingAnswers);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const [delivered, setDelivered] = useState(false);

  const step = STEPS[stepIndex];
  const total = STEPS.length;
  const message = formatHearingMessage(locale, copy, answers);

  useEffect(() => {
    if (firstPaint.current) {
      firstPaint.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    const card = cardRef.current;
    if (!card) return;
    const top = card.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, top) });
  }, [stepIndex, done]);

  function patch(partial: Partial<HearingAnswers>) {
    setAnswers((prev) => ({ ...prev, ...partial }));
    setError(null);
  }

  function toggleSlot(id: string) {
    setAnswers((prev) => {
      const selected = prev.slots.includes(id);
      if (id === "anytime") return { ...prev, slots: selected ? [] : ["anytime"] };
      const rest = prev.slots.filter((item) => item !== "anytime" && item !== id);
      return { ...prev, slots: selected ? rest : [...rest, id] };
    });
    setError(null);
  }

  function currentError(): string | null {
    if (step === "who") return answers.respondent ? null : copy.chooseError;
    if (step === "name") return answers.name.trim() ? null : copy.nameError;
    if (step === "age") {
      if (!answers.stage) return copy.chooseError;
      const age = Number(answers.age);
      if (!/^\d{1,2}$/.test(answers.age) || !Number.isInteger(age) || age < 5 || age > 70) return copy.ageError;
      return null;
    }
    if (step === "duration") return answers.duration ? null : copy.chooseError;
    if (step === "timing") return answers.timing ? null : copy.chooseError;
    if (step === "parent") return answers.parent ? null : copy.chooseError;
    if (step === "slot") return answers.slots.length > 0 ? null : copy.chooseError;
    return null;
  }

  function notifyStaff(text: string) {
    void fetch("/api/hearing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locale,
        name: answers.name.trim(),
        text,
        website,
      }),
    })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { delivered?: boolean };
        if (data.delivered) setDelivered(true);
      })
      .catch(() => {
        // LINE paste is the path that always finishes the inquiry.
      });
  }

  function goNext() {
    const problem = currentError();
    if (problem) {
      setError(problem);
      return;
    }
    if (stepIndex === total - 1) {
      const text = formatHearingMessage(locale, copy, answers);
      setDone(true);
      setCopied("idle");
      notifyStaff(text);
      return;
    }
    setStepIndex((value) => value + 1);
  }

  function goBack() {
    setError(null);
    if (done) {
      setDone(false);
      return;
    }
    setStepIndex((value) => Math.max(0, value - 1));
  }

  function restart() {
    setAnswers(emptyHearingAnswers);
    setStepIndex(0);
    setDone(false);
    setError(null);
    setCopied("idle");
    setDelivered(false);
    setWebsite("");
  }

  async function onCopy() {
    const ok = await copyText(message, previewRef.current);
    setCopied(ok ? "ok" : "fail");
  }

  const optional = step === "soccer" || step === "note";
  const question = questionTitle(step, copy);

  return (
    <div className="min-h-screen bg-[#F2FBF5] text-[#333333]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-lg flex-col px-4 py-5 sm:py-8">
        <p className="text-sm font-bold text-[#007A33]">
          <Link href={localePath(locale, "")} className="underline decoration-[#FFDF00] underline-offset-4">
            {dict.common.home}
          </Link>
        </p>
        <p className="mt-4 inline-flex w-fit items-center rounded-full bg-[#FFDF00] px-3 py-1 text-xs font-extrabold text-[#2B2B2B]">
          {copy.eyebrow}
        </p>
        <h1 className="mt-3 text-[1.7rem] text-[#2B2B2B]">{copy.title}</h1>
        {done ? null : <p className="mt-2 text-sm leading-relaxed">{copy.lead}</p>}
        <p className="mt-3 text-sm font-bold leading-relaxed text-[#0B4F9C]">{copy.quoteNote}</p>

        <div ref={cardRef} className="mt-5 scroll-mt-20 rounded-[28px] border border-[#d5e6dc] bg-white shadow-[0_16px_40px_rgba(11,79,156,0.08)]">
          <div className="flex h-1.5 overflow-hidden rounded-t-[28px]" aria-hidden="true">
            <span className="flex-1 bg-[#009C3B]" />
            <span className="flex-1 bg-[#FFDF00]" />
            <span className="flex-1 bg-[#0B4F9C]" />
          </div>
          <form
            className="px-4 py-5 sm:px-6"
            onSubmit={(event) => {
              event.preventDefault();
              if (!done) goNext();
            }}
          >
            <div className="sr-only" aria-hidden="true">
              <label htmlFor={`${formId}-website`}>Website</label>
              <input
                id={`${formId}-website`}
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            {done ? (
              <div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#009C3B] text-white">
                  <Check aria-hidden="true" className="h-6 w-6" />
                </div>
                <h2 ref={headingRef} tabIndex={-1} className="mt-3 text-xl outline-none">
                  {copy.result.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed">{copy.result.lead}</p>
                <label htmlFor={`${formId}-preview`} className="mt-4 block text-sm font-bold text-[#007A33]">
                  {copy.result.previewLabel}
                </label>
                <textarea
                  ref={previewRef}
                  id={`${formId}-preview`}
                  readOnly
                  value={message}
                  rows={12}
                  className="mt-2 w-full resize-y rounded-2xl border-2 border-[#d5e6dc] bg-[#F2FBF5] px-3 py-3 text-sm leading-relaxed text-[#2B2B2B]"
                />
                {copied === "fail" ? <p className="mt-3 text-sm font-bold text-[#0B4F9C]">{copy.result.copyFailed}</p> : null}
                {delivered ? <p className="mt-3 text-sm leading-relaxed text-[#007A33]">{copy.result.delivered}</p> : null}
                <div className="sticky bottom-0 z-20 -mx-4 mt-4 grid gap-3 rounded-b-[28px] border-t border-[#e7f3ec] bg-white/95 px-4 py-3 sm:-mx-6 sm:px-6" aria-live="polite">
                  <button
                    type="button"
                    onClick={() => void onCopy()}
                    className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#FFDF00] px-4 text-base font-extrabold text-[#2B2B2B] touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F9C]"
                  >
                    {copied === "ok" ? copy.result.copied : copy.result.copy}
                  </button>
                  <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="ps-action ps-action-line min-h-14 w-full text-base">
                    <LineIcon className="h-6 w-6" />
                    {copy.result.openLine}
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  <button type="button" onClick={goBack} className="min-h-11 text-sm font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
                    {copy.result.edit}
                  </button>
                  <button type="button" onClick={restart} className="min-h-11 text-sm font-bold text-[#5c6560] underline underline-offset-4">
                    {copy.result.again}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-xs font-extrabold tracking-[0.14em] text-[#0B4F9C]">{copy.progress(stepIndex + 1, total)}</p>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-[#e7f3ec]"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={total}
                  aria-valuenow={stepIndex + 1}
                  aria-valuetext={copy.progress(stepIndex + 1, total)}
                >
                  <div className="h-full rounded-full bg-[#009C3B]" style={{ width: `${((stepIndex + 1) / total) * 100}%` }} />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <h2 ref={headingRef} tabIndex={-1} className="text-xl outline-none">
                    {question}
                  </h2>
                </div>
                <p className="mt-1 text-xs font-bold text-[#007A33]">{optional ? copy.optionalMark : copy.requiredMark}</p>
                <div className="mt-4">{renderStep(step, copy, answers, formId, patch, toggleSlot)}</div>
                {error ? (
                  <p role="alert" className="mt-3 text-sm font-bold text-[#0B4F9C]">
                    {error}
                  </p>
                ) : null}
                <div className="sticky bottom-0 z-20 -mx-4 mt-6 grid grid-cols-[auto_1fr] gap-3 rounded-b-[28px] border-t border-[#e7f3ec] bg-white/95 px-4 py-3 sm:-mx-6 sm:px-6">
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={stepIndex === 0}
                    className="inline-flex min-h-14 items-center justify-center gap-1 rounded-full border-2 border-[#d5e6dc] px-4 text-sm font-bold text-[#007A33] touch-manipulation disabled:opacity-40"
                  >
                    <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                    {copy.back}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#009C3B] px-4 text-base font-extrabold text-white touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F9C]"
                  >
                    {stepIndex === total - 1 ? copy.finish : copy.next}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#5c6560]">
          {copy.privacy}{" "}
          <Link href={localePath(locale, "/privacy")} className="font-bold text-[#007A33] underline decoration-[#FFDF00] underline-offset-4">
            {dict.common.privacy}
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}

function questionTitle(step: StepId, copy: ReturnType<typeof hearingCopy>): string {
  if (step === "who") return copy.who.title;
  if (step === "name") return copy.name.title;
  if (step === "age") return copy.age.title;
  if (step === "soccer") return copy.soccer.title;
  if (step === "duration") return copy.duration.title;
  if (step === "timing") return copy.timing.title;
  if (step === "parent") return copy.parent.title;
  if (step === "slot") return copy.slot.title;
  return copy.note.title;
}

function renderStep(
  step: StepId,
  copy: ReturnType<typeof hearingCopy>,
  answers: HearingAnswers,
  formId: string,
  patch: (partial: Partial<HearingAnswers>) => void,
  toggleSlot: (id: string) => void,
) {
  if (step === "who") {
    return (
      <div>
        <ChoiceList options={copy.who.options} value={answers.respondent} onChange={(respondent) => patch({ respondent })} />
        {answers.respondent === "other" ? (
          <label className="mt-4 block text-sm font-bold text-[#007A33]" htmlFor={`${formId}-other`}>
            {copy.who.otherLabel}
            <input
              id={`${formId}-other`}
              value={answers.respondentOther}
              maxLength={40}
              placeholder={copy.who.otherPlaceholder}
              onChange={(event) => patch({ respondentOther: event.target.value })}
              className={`${inputClass} mt-2`}
            />
          </label>
        ) : null}
      </div>
    );
  }

  if (step === "name") {
    return (
      <div className="grid gap-4">
        <label className="block text-sm font-bold text-[#007A33]" htmlFor={`${formId}-name`}>
          {copy.name.nameLabel}
          <input
            id={`${formId}-name`}
            value={answers.name}
            maxLength={80}
            required
            autoComplete="name"
            enterKeyHint="next"
            onChange={(event) => patch({ name: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
        <label className="block text-sm font-bold text-[#007A33]" htmlFor={`${formId}-furigana`}>
          {copy.name.furiganaLabel}
          <input
            id={`${formId}-furigana`}
            value={answers.furigana}
            maxLength={80}
            autoComplete="off"
            enterKeyHint="next"
            onChange={(event) => patch({ furigana: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
      </div>
    );
  }

  if (step === "age") {
    return (
      <div>
        <label className="block text-sm font-bold text-[#007A33]" htmlFor={`${formId}-age`}>
          {copy.age.ageLabel}
          <span className="mt-2 flex items-center gap-2">
            <input
              id={`${formId}-age`}
              inputMode="numeric"
              value={answers.age}
              maxLength={2}
              enterKeyHint="next"
              onChange={(event) => patch({ age: event.target.value.replace(/\D/g, "").slice(0, 2) })}
              className={`${inputClass} max-w-[8rem] text-center text-2xl font-extrabold`}
            />
            <span className="text-base font-bold text-[#2B2B2B]">{copy.age.ageSuffix}</span>
          </span>
        </label>
        <p className="mb-2 mt-5 text-sm font-bold text-[#007A33]">{copy.age.stageLabel}</p>
        <ChoiceList options={copy.age.stages} value={answers.stage} onChange={(stage) => patch({ stage })} />
      </div>
    );
  }

  if (step === "soccer") {
    return (
      <div className="grid gap-5">
        <div>
          <p className="mb-2 text-sm font-bold text-[#007A33]">{copy.soccer.historyLabel}</p>
          <ChoiceList options={copy.soccer.histories} value={answers.history} onChange={(history) => patch({ history })} />
        </div>
        <div>
          <p className="mb-2 text-sm font-bold text-[#007A33]">{copy.soccer.positionLabel}</p>
          <div className="grid grid-cols-2 gap-2.5">
            {copy.soccer.positions.map((option) => (
              <ChoiceButton key={option.id} selected={answers.position === option.id} onClick={() => patch({ position: option.id })}>
                {option.label}
              </ChoiceButton>
            ))}
          </div>
        </div>
        <label className="block text-sm font-bold text-[#007A33]" htmlFor={`${formId}-team`}>
          {copy.soccer.teamLabel}
          <input
            id={`${formId}-team`}
            value={answers.team}
            maxLength={80}
            placeholder={copy.soccer.teamPlaceholder}
            onChange={(event) => patch({ team: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
      </div>
    );
  }

  if (step === "duration") {
    return <ChoiceList options={copy.duration.options} value={answers.duration} onChange={(duration) => patch({ duration })} />;
  }
  if (step === "timing") {
    return <ChoiceList options={copy.timing.options} value={answers.timing} onChange={(timing) => patch({ timing })} />;
  }
  if (step === "parent") {
    return <ChoiceList options={copy.parent.options} value={answers.parent} onChange={(parent) => patch({ parent })} />;
  }
  if (step === "slot") {
    return (
      <div>
        <p className="mb-3 text-sm text-[#5c6560]">{copy.slot.hint}</p>
        <div className="grid gap-2.5">
          {copy.slot.options.map((option) => (
            <ChoiceButton key={option.id} selected={answers.slots.includes(option.id)} onClick={() => toggleSlot(option.id)}>
              {option.label}
            </ChoiceButton>
          ))}
        </div>
      </div>
    );
  }

  return (
    <label className="block" htmlFor={`${formId}-note`}>
      <span className="sr-only">{copy.note.title}</span>
      <textarea
        id={`${formId}-note`}
        value={answers.note}
        maxLength={1000}
        rows={5}
        placeholder={copy.note.placeholder}
        onChange={(event) => patch({ note: event.target.value })}
        className={`${inputClass} mt-2 min-h-32 py-3`}
      />
    </label>
  );
}

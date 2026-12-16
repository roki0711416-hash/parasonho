"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "../lib/site";
import { useI18n } from "../lib/i18n/I18nProvider";

type Status = "idle" | "opened";

export default function ContactForm() {
  const { dict } = useI18n();
  const consult = dict.common.consult;
  const [status, setStatus] = useState<Status>("idle");

  const periods = [
    consult.periods.short,
    consult.periods.mid,
    consult.periods.long,
    consult.periods.pro,
    consult.periods.undecided,
  ];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const period = String(data.get("period") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `${consult.name}: ${name}`,
      `${consult.contact}: ${contact}`,
      `${consult.period}: ${period}`,
      "",
      message,
    ].join("\n");

    const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${consult.mailtoSubject}: ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setStatus("opened");
  }

  const inputClass =
    "min-h-12 w-full border border-[#d9d1c3] bg-white px-3 py-3 text-base text-[#1c1915] placeholder:text-[#5c564c] focus:border-[#1b3d2f] focus:outline-none";
  const labelClass = "mb-2 block text-sm font-semibold text-[#0A3D2C]";
  const requiredBadge = (
    <span className="ml-1 rounded bg-[#0A3D2C] px-1.5 py-0.5 align-middle text-[10px] font-bold text-white">
      {consult.required}
    </span>
  );

  return (
    <form onSubmit={handleSubmit} className="border border-[#d9d1c3] bg-[#fbf8f2] p-5 sm:p-8" noValidate>
      <h3 className="text-lg font-black text-[#0A3D2C]">{consult.formTitle}</h3>
      <div className="mt-5 grid gap-5">
        <div>
          <label className={labelClass} htmlFor="consult-name">
            {consult.name}
            {requiredBadge}
          </label>
          <input id="consult-name" name="name" type="text" required className={inputClass} autoComplete="name" />
        </div>
        <div>
          <label className={labelClass} htmlFor="consult-contact">
            {consult.contact}
            {requiredBadge}
          </label>
          <input
            id="consult-contact"
            name="contact"
            type="email"
            required
            className={inputClass}
            autoComplete="email"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="consult-period">
            {consult.period}
            {requiredBadge}
          </label>
          <select id="consult-period" name="period" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              {consult.periodPlaceholder}
            </option>
            {periods.map((period) => (
              <option key={period} value={period}>
                {period}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="consult-message">
            {consult.message}
            {requiredBadge}
          </label>
          <textarea id="consult-message" name="message" required rows={3} className={inputClass} />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-3">
        <button type="submit" className="ps-btn-line w-full sm:w-auto sm:min-w-[240px]">
          {consult.submit}
        </button>
        <p className="text-xs leading-6 text-[#111111]/55">{status === "opened" ? consult.opened : consult.note}</p>
      </div>
    </form>
  );
}

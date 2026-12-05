"use client";

import { LINE_URL } from "../lib/contact";
import LineIcon from "./LineIcon";
import { useI18n } from "../lib/i18n/I18nProvider";

/** モバイルだけの下固定バー。デスクトップはヘッダーの「無料相談」を使う。 */
export default function FloatingLineButton() {
  const { dict } = useI18n();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#0A3D2C]/10 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgba(6,25,16,0.45)] backdrop-blur md:hidden">
      <a
        href={LINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0B7A3A] px-5 text-base font-bold text-white transition hover:bg-[#096832]"
      >
        <LineIcon className="h-5 w-5" />
        {dict.common.cta.lineFree}
      </a>
    </div>
  );
}

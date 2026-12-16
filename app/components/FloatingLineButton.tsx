"use client";

import { GUIDE_PDF_PATH } from "../lib/site";
import { LINE_URL } from "../lib/contact";
import LineIcon from "./LineIcon";
import { useI18n } from "../lib/i18n/I18nProvider";

/** モバイルの下固定。資料とLINEを並べ、親指で届く位置に置く。 */
export default function FloatingLineButton() {
  const { dict } = useI18n();

  return (
    <div className="ps-mobile-bar fixed inset-x-0 bottom-0 z-40 border-t border-[#d9d1c3] bg-[#fbf8f2] md:hidden">
      <div className="grid grid-cols-2 gap-2 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <a href={GUIDE_PDF_PATH} className="ps-action ps-action-ghost text-sm">
          {dict.common.cta.materialsShort}
        </a>
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ps-action ps-action-line text-sm"
        >
          <LineIcon className="h-5 w-5" />
          {dict.common.cta.lineFree}
        </a>
      </div>
    </div>
  );
}

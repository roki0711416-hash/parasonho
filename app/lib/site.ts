/** 公開URL。Vercel は www と apex のどちらにもリダイレクトを付けていない。 */
export const SITE_URL = "https://www.parasonho.com";

export const CONTACT_EMAIL = "parasonho.info@gmail.com";

/** 公式LINEのリッチメニューからも開く案内資料。middleware は .pdf を除外している。 */
export const GUIDE_PDF_PATH = "/parasonho-guide.pdf";

export const LINE_QR_PATH = "/line-qr.svg";

export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Para Sonho / パラソーニョ",
} as const;

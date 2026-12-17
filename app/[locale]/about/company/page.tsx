import { notFound } from "next/navigation";
import { isLocale } from "../../../lib/i18n/config";
import { getDictionary } from "../../../lib/i18n/get-dictionary";
import { pageMetadata } from "../../../lib/i18n/metadata";
import { CONTACT_EMAIL } from "../../../lib/site";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return pageMetadata(locale, "/about/company", dict.about.company.metaTitle, dict.about.company.metaDescription);
}

export default async function CompanyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const company = dict.about.company;
  const operator = dict.common.operator;

  const rows: Array<[string, string, "email" | "text"]> = [
    [company.serviceNameLabel, company.serviceNameValue, "text"],
    [company.businessLabel, company.businessValue, "text"],
    [operator.operatorLabel, operator.operatorValue, "text"],
    [operator.representativeLabel, operator.representativeValue, "text"],
    [operator.locationLabel, operator.locationValue, "text"],
    [company.contactLabel, CONTACT_EMAIL, "email"],
  ];

  return (
    <>
      <h1 className="text-[clamp(1.85rem,4vw,2.6rem)]">{company.title}</h1>
      <p className="mt-4">{company.lead}</p>

      <dl className="mt-8 border-t border-[#d5e6dc]">
        {rows.map(([label, value, kind]) => (
          <div key={label} className="grid grid-cols-1 gap-1 border-b border-[#d5e6dc] py-4 sm:grid-cols-[9rem_1fr]">
            <dt className="text-[#5c6560]">{label}</dt>
            <dd>
              {kind === "email" ? (
                <a href={`mailto:${value}`} className="underline decoration-[#009C3B] underline-offset-4">
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

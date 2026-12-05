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
      <h1 className="ps-heading text-2xl sm:text-3xl">{company.title}</h1>
      <p className="ps-lead mt-3 text-sm sm:text-base">{company.lead}</p>

      <dl className="mt-6 divide-y divide-[rgba(20,33,61,0.08)] border-y border-[rgba(20,33,61,0.08)] text-sm">
        {rows.map(([label, value, kind]) => (
          <div key={label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[160px_1fr]">
            <dt className="font-semibold text-[#14213D]">{label}</dt>
            <dd className="text-[#111111]/80">
              {kind === "email" ? (
                <a href={`mailto:${value}`} className="underline-offset-4 hover:text-[#0A3D2C] hover:underline">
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

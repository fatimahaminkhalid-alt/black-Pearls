import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata() {
  return legalMetadata("intellectual-property", await getLocale());
}

export default async function Page() {
  return <LegalPage slug="intellectual-property" locale={await getLocale()} />;
}
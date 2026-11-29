import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata() {
  return legalMetadata("privacy", await getLocale());
}

export default async function Page() {
  return <LegalPage slug="privacy" locale={await getLocale()} />;
}
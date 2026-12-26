import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export const metadata = legalMetadata("intellectual-property", "en");

export default function Page() {
  return <LegalPage slug="intellectual-property" locale="en" />;
}

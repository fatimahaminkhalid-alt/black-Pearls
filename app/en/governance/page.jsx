import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata() {
  return legalMetadata("governance", "en");
}

export default function EnglishGovernancePage() {
  return <LegalPage slug="governance" locale="en" />;
}

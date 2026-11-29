import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata() {
  return legalMetadata("terms", "en");
}

export default function EnglishTermsPage() {
  return <LegalPage slug="terms" locale="en" />;
}

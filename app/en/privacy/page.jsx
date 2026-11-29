import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata() {
  return legalMetadata("privacy", "en");
}

export default function EnglishPrivacyPage() {
  return <LegalPage slug="privacy" locale="en" />;
}

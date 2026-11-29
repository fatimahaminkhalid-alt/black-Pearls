import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export function generateMetadata() {
  return legalMetadata("intellectual-property", "en");
}

export default function EnglishIntellectualPropertyPage() {
  return <LegalPage slug="intellectual-property" locale="en" />;
}

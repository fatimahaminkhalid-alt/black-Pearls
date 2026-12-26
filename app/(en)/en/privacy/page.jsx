import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export const metadata = legalMetadata("privacy", "en");

export default function Page() {
  return <LegalPage slug="privacy" locale="en" />;
}

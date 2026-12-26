import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export const metadata = legalMetadata("terms", "en");

export default function Page() {
  return <LegalPage slug="terms" locale="en" />;
}
